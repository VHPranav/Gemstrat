'use client';

import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createHeroObject, S_HEIGHT } from '@/lib/heroObject';
import { getGpuTier } from '@/lib/device';
import { createFocusStates, restPose } from '@/lib/focusStates';
import { AREA_COUNT, focusAt, ramp } from '@/lib/focusTimeline';
import { addZLights, applyZShade, createZMaterial, createZReflections, moveZGlints } from '@/lib/zLook';

// ---------------------------------------------------------------------------
// FocusZ
// The 3D Z on the "Focus areas" stage. It begins exactly as PanelZ leaves it
// (same size, sway and glass), moves aside for the text, and becomes something
// different for each area (lib/focusStates).
// ---------------------------------------------------------------------------

export interface FocusMotion {
  s: number; // viewport heights scrolled since the stage pinned
  active: boolean; // the stage is on screen
}

// The first two match PanelZ
const FILL = 0.34; // the Z's height as a share of the canvas, when centred
const FILL_WIDTH = 0.52;
const FOV = 24;
const FILL_ASIDE = 0.4; // ...and once it has moved beside the text
const PARALLAX = 0.4;
const WIDE = 1024; // text beside the Z from here; under it below

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function FocusZ({
  motion,
  className = '',
}: {
  motion: RefObject<FocusMotion>;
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
    renderer.toneMappingExposure = 1.1;
    renderer.setClearColor(0, 0);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const glints = addZLights(scene);
    const reflections = createZReflections(scene);
    // A bright room for the Automation blocks to reflect
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const roomMap = pmrem.fromScene(room, 0.04);

    const root = new THREE.Group();
    const model = new THREE.Group();
    root.add(model);
    scene.add(root);

    const parts = createHeroObject().parts;
    const base = createZMaterial(reflections.texture);
    const states = createFocusStates({ root, model, parts, envMap: roomMap.texture });
    const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x1c1d20, transparent: true, toneMapped: false });
    const glassMaterials = parts.map((_, i) => {
      const material = base.clone();
      applyZShade(material, i);
      return material;
    });
    const glassOpacity = base.opacity;
    const pieces = parts.map((geometry, i) => {
      const piece = new THREE.Group();
      const finishes = {
        glass: new THREE.Mesh(geometry, glassMaterials[i]),
        edges: new THREE.LineSegments(states.edgeGeometries[i], edgeMaterial),
      };
      piece.add(...Object.values(finishes));
      model.add(piece);
      return { piece, finishes };
    });

    root.visible = false;
    reflections.update(renderer);
    root.visible = true;

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    let width = 0;
    let height = 0;
    const pointer = { x: 0, y: 0, sx: 0, sy: 0, px: 0, py: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.px = e.clientX;
      pointer.py = e.clientY;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const frame = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      if (w !== width || h !== height) {
        width = w;
        height = h;
        renderer.setSize(w, h);
      }
      const time = performance.now() / 1000;
      const { q, side } = focusAt(motion.current.s);
      const last = AREA_COUNT - 1;
      const index = q >= 0 ? Math.min(last, Math.floor(q)) : -1;
      const t = index < 0 ? 0 : Math.min(1, q - index);
      // Into the state and back out to the whole Z before the next one. The
      // last stays as it is, to be wiped away
      const weight = index < 0 ? 0 : ramp(t, 0, 0.3) * (index === last ? 1 : 1 - ramp(t, 0.73, 1));

      // Where the Z sits: centred, or beside (wide) / above (narrow) the text
      const wide = w >= WIDE;
      const fill = lerp(FILL, wide ? FILL_ASIDE : 0.3, side);
      const full = Math.min(fill * h, (wide ? lerp(FILL_WIDTH, 0.3, side) : FILL_WIDTH) * w); // px
      const perPx = S_HEIGHT / full;
      const cx = wide ? lerp(w / 2, w * 0.72, side) : w / 2;
      const cy = wide ? h / 2 : lerp(h / 2, h * 0.33, side);
      // Shifting the view, not the Z, keeps its perspective the same anywhere
      camera.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h);

      const pose = restPose(time);
      const aim = pointer.px || pointer.py
        ? { x: (pointer.px - cx) * perPx, y: (cy - pointer.py) * perPx }
        : { x: 0, y: 0 };
      // The space a scene may fill beside (or above) the text, px
      const room = {
        width: (wide ? 0.5 : 0.94) * w * perPx,
        height: (wide ? 0.8 : 0.46) * h * perPx,
      };
      states.update(index, { w: weight, t, time, pointer: aim, room }, pose);

      pointer.sx += (pointer.x - pointer.sx) * 0.06;
      pointer.sy += (pointer.y - pointer.sy) * 0.06;
      const lean = PARALLAX * (1 - pose.steady);
      camera.position.set(pointer.sx * lean, -pointer.sy * lean * 0.6, (perPx * h) / (2 * tan));
      camera.lookAt(0, 0, 0);

      model.rotation.set(pose.rx, pose.ry, pose.rz);
      model.position.set(pose.x, pose.y, pose.z);
      model.scale.setScalar(pose.scale);
      glassMaterials.forEach((m) => (m.opacity = glassOpacity * pose.glass));
      edgeMaterial.opacity = pose.edges;
      pieces.forEach(({ piece, finishes }, i) => {
        piece.position.z = pose.lift[i];
        finishes.glass.visible = pose.glass > 0.005;
        finishes.edges.visible = pose.edges > 0.005;
      });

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
      states.dispose();
      [...parts, ...glassMaterials, base, edgeMaterial].forEach((d) => d.dispose());
      roomMap.dispose();
      pmrem.dispose();
      room.dispose();
      reflections.dispose();
      renderer.dispose();
    };
  }, [motion]);

  return <div ref={host} className={className} aria-hidden="true" />;
}
