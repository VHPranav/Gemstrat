'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { at, Box, Flat, line, n } from '../digital-products/iso';
import { isStill } from '../serviceMotion';
import css from './people.module.css';

// An isometric stage whose pieces walk from one arrangement to the next.

/** A place on the stage: u runs to the right of the screen, v towards us, z up */
export type Spot = { u: number; v: number; z?: number; dark?: boolean; grey?: boolean; o?: number };
export type Scene = {
  /** Where every piece is, `t` seconds into this arrangement */
  spots: (t: number) => Spot[];
  /** Which pieces are joined by a line; `id` changes when the lines are redrawn */
  links?: (t: number) => { id: number; pairs: [number, number][] };
  /** Org-chart lines turn at right angles; others run straight and carry a pulse */
  straight?: boolean;
  /** What is laid on the floor, or stood on, in this arrangement */
  props?: ReactNode | ((t: number) => ReactNode);
  /** Something solid that pieces pass behind or in front of */
  solid?: { node: ReactNode; behind: (x: number, y: number) => boolean };
  /** What moves above everyone's heads */
  over?: (t: number) => ReactNode;
  /** The moment shown when nothing moves */
  still?: number;
};

/** The time an arrangement is drawn at when nothing moves, unless it says */
const STILL = 3.6;
const ease = (k: number) => (k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Where pieces come from the first time */
const above = (spots: Spot[]) => spots.map((s) => ({ ...s, z: (s.z ?? 0) + 90, o: 0 }));

/** The point on the page for a place on the stage */
const page = (u: number, v: number, z = 0) => at(v + u, v - u, z);
const drawn = (props: Scene['props'], t: number) => (typeof props === 'function' ? props(t) : props);

type Frame = { spots: Spot[]; k: number; t: number; scene: Scene; before: Scene | null };

export function Stage({ scene, kind, viewBox }: {
  scene: Scene; kind: 'people' | 'blocks'; viewBox: string;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const [frame, setFrame] = useState<Frame>(() => ({ spots: above(scene.spots(0)), k: 0, t: 0, scene, before: null }));
  const [seen, setSeen] = useState(false);
  const last = useRef(frame);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: .15 });
    io.observe(svg.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const show = (next: Frame) => { last.current = next; setFrame(next); };
    if (isStill()) {
      const t = scene.still ?? STILL;
      raf = requestAnimationFrame(() => show({ spots: scene.spots(t), k: 1, t, scene, before: null }));
      return () => cancelAnimationFrame(raf);
    }
    const from = last.current;
    const before = from.scene === scene ? from.before : from.scene;
    const start = performance.now();
    const step = (now: number) => {
      const since = Math.max(0, (now - start) / 1000);
      const t = since;
      const spots = scene.spots(t).map((to, i) => {
        // One after another, each with a little hop on the way
        const k = ease(clamp((since - i * .03) / .8));
        const a = from.spots[i] ?? to;
        const far = Math.hypot(to.u - a.u, to.v - a.v);
        return {
          u: mix(a.u, to.u, k),
          v: mix(a.v, to.v, k),
          z: mix(a.z ?? 0, to.z ?? 0, k) + Math.sin(Math.PI * k) * Math.min(22, far / 5),
          o: mix(a.o ?? 1, to.o ?? 1, k),
          dark: k < .5 ? a.dark : to.dark,
          grey: k < .5 ? a.grey : to.grey,
        };
      });
      show({ spots, k: clamp(since / .8), t, scene, before });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [scene, seen]);

  const { spots, k, t, before } = frame;
  const links = frame.scene.links?.(t);
  const order = spots.map((s, i) => ({ ...s, i })).sort((a, b) => a.v - b.v || (a.z ?? 0) - (b.z ?? 0));

  const behind = ({ u, v }: Spot) => !!frame.scene.solid?.behind(v + u, v - u);
  const figure = ({ i, u, v, z = 0, dark, grey, o = 1 }: Spot & { i: number }) => {
    const x = v + u;
    const y = v - u;
    const size = kind === 'people' ? 8.5 : 17;
    return (
      <g key={i} opacity={n(o)} className={dark ? css.dark : grey ? css.grey : undefined}>
        <Flat x={x} y={y} z={z - 2} hx={size * 1.45} r={0} className={css.shadow} />
        {kind === 'people' ? (
          <>
            <Box x={x} y={y} z={z} hx={size} h={22} r={0} />
            {/* The head: a smaller cube, just clear of the body */}
            <Box x={x} y={y} z={z + 26} hx={5.5} h={11} r={0} />
          </>
        ) : (
          <Box x={x} y={y} z={z} hx={size} h={18} r={0} />
        )}
      </g>
    );
  };

  return (
    <svg ref={svg} className={css.figure} viewBox={viewBox} aria-hidden="true">
      {before && k < 1 && <g opacity={1 - k}>{drawn(before.props, STILL)}</g>}
      <g opacity={k}>{drawn(frame.scene.props, t)}</g>

      {links && (
        <g opacity={clamp(k * 2 - 1)}>
          {links.pairs.map(([a, b]) => {
            const p = spots[a];
            const q = spots[b];
            if (!p || !q) return null;
            const mid = (p.v + q.v) / 2;
            const path = frame.scene.straight
              ? line([page(p.u, p.v), page(q.u, q.v)])
              : line([page(p.u, p.v), page(p.u, mid), page(q.u, mid), page(q.u, q.v)]);
            return frame.scene.straight
              ? <g key={`${a}-${b}`}><path className={css.wire} d={path} /><path className={css.flow} d={path} /></g>
              : <path key={`${links.id}-${a}-${b}`} className={css.link} d={path} pathLength={1} />;
          })}
        </g>
      )}

      {order.filter((s) => behind(s)).map(figure)}
      {before?.solid && k < 1 && <g opacity={1 - k}>{before.solid.node}</g>}
      {frame.scene.solid && <g opacity={k}>{frame.scene.solid.node}</g>}
      {order.filter((s) => !behind(s)).map(figure)}
      {frame.scene.over && <g opacity={clamp(k * 2 - 1)}>{frame.scene.over(t)}</g>}
    </svg>
  );
}
