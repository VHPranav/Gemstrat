'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { getGpuTier } from '@/lib/device';
import { restPose, type ZFrame } from '@/lib/focusStates';
import { ramp } from '@/lib/focusTimeline';
import { createHeroObject, S_HEIGHT, S_PIECES } from '@/lib/heroObject';
import { getPerfMode } from '@/lib/perf';
import { prismEdges } from '@/lib/zParts';
import { createFeedWall } from '@/lib/feedScene';
import { createBillboards, ON_DARK } from '@/lib/zStages';
import { addZLights, applyZShade, createZMaterial, createZReflections, moveZGlints } from '@/lib/zLook';

// A homepage scene as a page's opening picture: the Advertising billboards, or
// Neo Marketing's wall of posts. `fallback` shows where WebGL can't run.

const FOV = 24;
const WIDE = 900; // billboards beside the headline from here; above it below
/** Where each scene is centred on a wide screen, across it */
const CENTRE = { billboards: 0.69, feed: 0.72 };
/** When the headline comes in, and when the opening is over (seconds) */
const TIMING = { billboards: { headline: 1.9, end: 2.1 }, feed: { headline: 2.6, end: 2.9 } };

/** 0 to 1 between two moments, slowing to a stop */
const arrive = (at: number, from: number, to: number) => 1 - (1 - Math.min(1, Math.max(0, (at - from) / (to - from)))) ** 3;

export function SceneHero({ scene: which, className, fallbackClassName, fallback }: {
  scene: 'billboards' | 'feed';
  className: string;
  fallbackClassName: string;
  fallback: ReactNode;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = host.current!;
    // The headline waits for the billboards, but never for long
    const reveal = () => el.closest('header')?.querySelector('[data-after-scene]')?.setAttribute('data-in', '');
    const latest = window.setTimeout(reveal, 7000);
    let renderer: THREE.WebGLRenderer | null = null;
    if (getGpuTier() !== 'none' && getPerfMode() !== 'lite') {
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch { /* The picture stands in */ }
    }
    if (!renderer) {
      const raf = requestAnimationFrame(() => {
        setFailed(true);
        reveal();
      });
      return () => {
        clearTimeout(latest);
        cancelAnimationFrame(raf);
      };
    }
    const gl = renderer;
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.1;
    gl.setClearColor(0, 0);
    el.appendChild(gl.domElement);

    const scene = new THREE.Scene();
    const root = new THREE.Group();
    scene.add(root);
    const owned: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T) => {
      owned.push(item);
      return item;
    };

    /** Poses and lights the scene, `elapsed` seconds into its opening */
    type Step = (elapsed: number, frame: ZFrame, perPx: number, screen: number, scrolled: number) => void;

    // The same glass Z as the homepage, with its lights and reflections
    const glassZ = () => {
      const glints = addZLights(scene);
      const reflections = track(createZReflections(scene));
      const model = new THREE.Group();
      root.add(model);
      const base = track(createZMaterial(reflections.texture));
      const edges = track(new THREE.LineBasicMaterial({ color: 0x1c1d20, transparent: true, toneMapped: false }));
      createHeroObject().parts.forEach((geometry, i) => {
        const glass = track(base.clone());
        applyZShade(glass, i);
        model.add(
          new THREE.Mesh(track(geometry), glass),
          new THREE.LineSegments(track(prismEdges(S_PIECES[i])), edges)
        );
      });
      // What the glass reflects, seen with nothing in front of it
      root.visible = false;
      reflections.update(gl);
      root.visible = true;
      return { model, edges, glints };
    };

    const billboards = (): Step => {
      const boards = createBillboards(root, track, ON_DARK);
      track(boards);
      const { model, edges, glints } = glassZ();
      boards.group.visible = true;

      return (elapsed, frame, perPx, screen, scrolled) => {
        const pose = restPose(frame.time);
        // Each board up from below the screen, solid, slowing into place
        const size = Math.min(frame.room.width / 5, frame.room.height / 4.3, 1.2);
        const drop = [0, 0.15, 0.3].map((start) => (1 - arrive(elapsed, start, start + 1.2)) * ((screen * perPx) / size));
        // The view swings on round the boards as the page scrolls away
        const t = 0.2 + 0.45 * ramp(elapsed, 1.25, 2.1) + 0.3 * scrolled;
        boards.update({ ...frame, w: 1, t }, pose, drop);

        model.rotation.set(pose.rx, pose.ry, pose.rz);
        model.position.set(pose.x, pose.y, pose.z);
        model.scale.setScalar(pose.scale);
        edges.opacity = pose.edges;
        moveZGlints(glints, frame.time);
      };
    };

    const feed = (): Step => {
      const { model, edges, glints } = glassZ();
      const wall = track(createFeedWall(root, track));
      edges.opacity = 0.8;
      return (elapsed, frame, perPx, _screen, scrolled) => {
        // Smaller where the room is
        const scale = Math.min(1, frame.room.width / (1.55 * S_HEIGHT), frame.room.height / (1.8 * S_HEIGHT));
        root.scale.setScalar(scale);
        // Wide, the front post comes to rest in the middle of the right half
        const width = el.clientWidth;
        const aside = width < WIDE ? 0 : ((0.75 - CENTRE.feed) * width * perPx) / scale;
        // Which way the cursor lies from the front post
        let look: { x: number; y: number } | null = null;
        if (cursor && !still) {
          const box = el.getBoundingClientRect();
          const clamp = (value: number) => Math.max(-1, Math.min(1, value));
          look = {
            x: clamp((cursor.clientX - box.left - width * (width < WIDE ? 0.5 : 0.75)) / (window.innerWidth / 2)),
            y: clamp((cursor.clientY - box.top - box.height / 2) / (window.innerHeight / 2)),
          };
        }
        wall.update(elapsed, scrolled, frame.time, look, aside, model, width < WIDE);
        moveZGlints(glints, frame.time);
      };
    };

    const step = which === 'feed' ? feed() : billboards();
    const { headline, end } = TIMING[which];

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    let cursor: PointerEvent | null = null;
    const onPointer = (e: PointerEvent) => {
      cursor = e;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    let width = 0;
    let height = 0;
    let elapsed = 0;
    let last = 0;
    const frame = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      if (w !== width || h !== height) {
        width = w;
        height = h;
        gl.setSize(w, h);
      }
      const now = performance.now() / 1000;
      // A slow first frame (shaders compiling) must not skip the rise
      elapsed += last ? Math.min(now - last, 1 / 15) : 0;
      last = now;
      if (still) elapsed = end;
      const time = still ? 0 : now;
      const scrolled = still ? 0 : Math.min(1, Math.max(0, -el.getBoundingClientRect().top / h));

      // Beside the headline on a wide screen, above it on a narrow one
      const wide = w >= WIDE;
      const perPx = S_HEIGHT / (0.4 * h);
      // Narrow: they take whatever height the words below leave
      const words = el.closest('header')?.querySelector('h1');
      const above = !wide && words ? words.getBoundingClientRect().top - el.getBoundingClientRect().top : h * 0.62;
      const cx = wide ? w * CENTRE[which] : w / 2;
      const cy = wide ? h * (which === 'feed' ? 0.5 : 0.43) : (70 + above) / 2;
      camera.setViewOffset(w, h, w / 2 - cx, h / 2 - cy, w, h);
      const room = { width: (wide ? 0.54 : 0.96) * w * perPx, height: (wide ? 0.72 * h : above - 70) * perPx };

      camera.position.set(0, 0, (perPx * h) / (2 * tan));
      camera.lookAt(0, 0, 0);
      step(elapsed, { w: 1, t: 0, time, pointer: { x: pointer.x * 3, y: pointer.y }, room }, perPx, h, scrolled);
      gl.render(scene, camera);
      if (elapsed >= headline) reveal();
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
      clearTimeout(latest);
      observer.disconnect();
      gsap.ticker.remove(frame);
      window.removeEventListener('pointermove', onPointer);
      gl.domElement.remove();
      owned.forEach((item) => item.dispose());
      gl.dispose();
    };
  }, [which]);

  return (
    <>
      {failed && <div className={fallbackClassName}>{fallback}</div>}
      <div ref={host} className={className} data-scene={which} aria-hidden="true" />
    </>
  );
}
