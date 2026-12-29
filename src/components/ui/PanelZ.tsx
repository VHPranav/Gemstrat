'use client';

import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { createHeroObject, S_HEIGHT, S_PIECES } from '@/lib/heroObject';
import { getGpuTier } from '@/lib/device';
import type { PanelMotion } from '@/lib/panelZ';
import { addZLights, applyZShade, createZMaterial, createZReflections, moveZGlints } from '@/lib/zLook';
import { splitIntoPanels } from '@/lib/zPanels';
import { prismEdges, softShadow, UNIT } from '@/lib/zParts';

// ---------------------------------------------------------------------------
// PanelZ
// The 3D Z on a transparent canvas, for the white panel revealed behind the
// film. Same glass and lights as the hero's. The scroll pulls it apart into
// its two L's (to opposite corners) and its diagonal (which dismantles to an
// outline) for the "Focus areas" title to cross: see lib/panelZ. Renders only
// while it's on screen. It's a handful of small meshes, so it stays in lite
// mode too; only a software GPU goes without.
// ---------------------------------------------------------------------------

const FILL = 0.34; // the whole Z's height as a share of the canvas height
const FILL_WIDTH = 0.52; // ...but never wider than this share of a narrow one
const FOV = 24; // wide enough that the pieces show their sides off centre

// S_PIECES indexes making up each part
const TOP = [0, 2]; // top bar and its stub
const BOTTOM = [1, 4]; // bottom bar and its stub
const MIDDLE = 3; // the diagonal

const L_HEIGHT = 10.142 * UNIT;
const HALF_WIDTH = 11.6 * UNIT;
const L_CENTRE = S_HEIGHT / 2 - L_HEIGHT / 2; // the top L's centre, above the Z's
const FLY = 4.5; // how far the diagonal's panels travel as they go
const FACE_AREA = 0.08; // anything smaller is an edge strip, not a face
const DEEPEN = 0.4; // how much thicker the pieces grow as they pull apart
const PARALLAX = 0.4; // how far the camera follows the pointer, world units

// The outlines of the two L's and the diagonal, wordmark units
const TOP_L: [number, number][] = [[70.948, 0], [94.147, 0], [94.147, 4], [75.048, 4], [75.048, 10.142], [70.952, 10.142]];
const BOTTOM_L: [number, number][] = [[70.948, 19.878], [90.054, 19.878], [90.054, 13.736], [94.151, 13.736], [94.151, 23.879], [70.948, 23.879]];

const clamp = (t: number) => Math.min(1, Math.max(0, t));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

/** Surface area of a non-indexed geometry */
function area(geometry: THREE.BufferGeometry) {
  const position = geometry.attributes.position;
  const triangle = new THREE.Triangle();
  let total = 0;
  for (let i = 0; i < position.count; i += 3) {
    triangle.setFromAttributeAndIndices(position, i, i + 1, i + 2);
    total += triangle.getArea();
  }
  return total;
}

export default function PanelZ({
  motion,
  className = '',
}: {
  motion: RefObject<PanelMotion>;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el || getGpuTier() === 'none') return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1; // same as the hero
    renderer.setClearColor(0, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const glints = addZLights(scene);
    const reflections = createZReflections(scene);
    const base = createZMaterial(reflections.texture);
    // Each part is a mount (where it is) holding a body (how it's turned)
    // holding its meshes, so it can turn about its own centre once it's free
    const makePart = () => {
      const mount = new THREE.Group();
      const body = new THREE.Group();
      const holder = new THREE.Group();
      body.add(holder);
      mount.add(body);
      scene.add(mount);
      return { mount, body, holder };
    };
    const top = makePart();
    const middle = makePart();
    const bottom = makePart();
    const disposables: { dispose: () => void }[] = [base];
    const materialFor = (part: number) => {
      const material = base.clone();
      applyZShade(material, part);
      disposables.push(material);
      return material;
    };
    const lines = (geometry: THREE.BufferGeometry, color: number, holder: THREE.Group) => {
      const material = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0, toneMapped: false });
      holder.add(new THREE.LineSegments(geometry, material));
      disposables.push(geometry, material);
      return material;
    };

    const parts = createHeroObject().parts;
    disposables.push(...parts);
    TOP.forEach((i) => top.holder.add(new THREE.Mesh(parts[i], materialFor(i))));
    BOTTOM.forEach((i) => bottom.holder.add(new THREE.Mesh(parts[i], materialFor(i))));
    // A lit rim on the L's, so their faces stay distinct on white
    const rims = [lines(prismEdges(TOP_L), 0x8d9096, top.holder), lines(prismEdges(BOTTOM_L), 0x8d9096, bottom.holder)];

    const shadowTexture = softShadow();
    const shadowGeometry = new THREE.PlaneGeometry(1, 1);
    disposables.push(shadowTexture, shadowGeometry);
    const shadows = [0, 1].map(() => {
      const material = new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      });
      const shadow = new THREE.Mesh(shadowGeometry, material);
      shadow.renderOrder = -1;
      scene.add(shadow);
      disposables.push(material);
      return shadow;
    });

    // The diagonal is built from its face panels, so its faces can fly apart.
    // The thin strips along its edges stay where they are and just fade, so
    // nothing of the frame moves
    const glass = materialFor(MIDDLE);
    const glassOpacity = glass.opacity;
    const faces = splitIntoPanels(parts[MIDDLE]).flatMap((panel) => {
      const mesh = new THREE.Mesh(panel.geometry, glass);
      middle.holder.add(mesh);
      mesh.position.copy(panel.home);
      disposables.push(panel.geometry);
      return area(panel.geometry) > FACE_AREA ? [{ mesh, home: panel.home, dir: panel.dir }] : [];
    });
    const panels = faces.map(({ mesh, home, dir }, i) => {
      // A spread of its own for each face, the same every time
      const a = i * 2.39996;
      const fly = new THREE.Vector3(Math.cos(a), Math.sin(a), 0.4 * Math.sin(a * 1.7))
        .multiplyScalar(0.6)
        .addScaledVector(dir, 0.6)
        .normalize();
      return { mesh, home, fly, delay: (i % 5) * 0.06, spin: (i % 2 ? 1 : -1) * (0.5 + (i % 3) * 0.25) };
    });

    // What stays of the diagonal: its skeleton
    const skeleton = lines(prismEdges(S_PIECES[MIDDLE]), 0x9a9ca0, middle.holder);

    const everything = [top.mount, middle.mount, bottom.mount, ...shadows];
    everything.forEach((o) => (o.visible = false));
    reflections.update(renderer);
    everything.forEach((o) => (o.visible = true));

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    let width = 0;
    let height = 0;
    // The camera leans after the pointer, so the depth shows
    const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const frame = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const full = Math.min(FILL * h, FILL_WIDTH * w); // the whole Z's height, px
      const perPx = S_HEIGHT / full; // world units per px at the Z's depth
      if (w !== width || h !== height) {
        width = w;
        height = h;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.position.z = (perPx * h) / (2 * tan);
        camera.updateProjectionMatrix();
      }

      const close = ease(motion.current.close);
      const open = ease(motion.current.open) * (1 - close);
      const gone = motion.current.dismantle * (1 - close);
      const time = performance.now() / 1000;
      const sway = 0.45 * Math.sin(0.6 * time);
      const run = motion.current.run;

      // A half turn as it opens; closing carries on round to face front again
      const angle = lerp(lerp(sway, Math.PI, ease(motion.current.open)), Math.PI * 2 + sway, close);
      const tilt = 0.12 * (1 - open);
      const depth = 1 + DEEPEN * open;

      // The top L's place: just under the logo, top left
      const left = Math.max(w * 0.09, 24);
      const upper = Math.max(h * 0.13, 88);
      const x = (left - w / 2) * perPx + HALF_WIDTH;
      const y = (h / 2 - upper) * perPx - L_HEIGHT / 2 - L_CENTRE;

      // The L's rest turned in toward the middle and keep turning as the title
      // goes by, each with a slow float of its own
      [top, bottom].forEach(({ mount, body, holder }, i) => {
        const side = i === 0 ? 1 : -1; // the bottom one mirrors the top
        const pivot = side * L_CENTRE * open;
        const float = 0.045 * Math.sin(0.8 * time + i * 2) * open;
        const px = side * x * open;
        const py = side * y * open + float;
        mount.position.set(px, pivot + py, 0);
        holder.position.y = -pivot;
        const yaw = side * (0.3 - 0.24 * run + 0.04 * Math.sin(0.5 * time + i)) * open;
        const pitch = side * (0.22 + 0.03 * Math.cos(0.4 * time + i)) * open;
        body.rotation.set(tilt + pitch, angle + yaw, 0);
        body.scale.z = depth;

        const shadow = shadows[i];
        shadow.position.set(px, side * L_CENTRE + py - L_HEIGHT / 2 - 0.62, -0.8);
        shadow.scale.set(HALF_WIDTH * 2.2, 0.32, 1);
        shadow.material.opacity = 0.13 * open;
        rims[i].opacity = 0.55 * open;
      });
      // The skeleton turns slowly, so it reads as a solid frame
      middle.body.rotation.set(tilt + 0.17 * open, angle + (0.2 * Math.sin(0.5 * time) - 0.18 + 0.36 * run) * open, 0);
      middle.body.scale.z = depth;

      pointer.sx += (pointer.x - pointer.sx) * 0.06;
      pointer.sy += (pointer.y - pointer.sy) * 0.06;
      camera.position.x = pointer.sx * PARALLAX;
      camera.position.y = -pointer.sy * PARALLAX * 0.6;
      camera.lookAt(0, 0, 0);

      panels.forEach(({ mesh, home, fly, delay, spin }) => {
        const n = clamp((gone - delay) / (1 - delay));
        mesh.position.copy(home).addScaledVector(fly, FLY * n * n);
        mesh.rotation.set(spin * n * Math.PI, spin * n * 2, 0);
      });
      glass.opacity = glassOpacity * (1 - ease(clamp((gone - 0.35) / 0.65)));
      skeleton.opacity = ease(clamp(gone * 2));

      moveZGlints(glints, time);
      renderer.render(scene, camera);
    };

    let running = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === running) return;
      running = entry.isIntersecting;
      if (running) gsap.ticker.add(frame);
      else gsap.ticker.remove(frame);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      gsap.ticker.remove(frame);
      window.removeEventListener('pointermove', onPointer);
      renderer.domElement.remove();
      disposables.forEach((d) => d.dispose());
      reflections.dispose();
      renderer.dispose();
    };
  }, [motion]);

  return <div ref={host} className={className} aria-hidden="true" />;
}
