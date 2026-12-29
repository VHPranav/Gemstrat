import type { ReactNode } from 'react';
import css from './iso.module.css';

// Isometric drawing in SVG, shared by the Digital Solutions drawings. Faces are
// filled from --face-top, --face-right and --face-left.

export const COS = 0.8660254;
export const SIN = 0.5;
export const ORIGIN = [310, 215];

/** A point on the floor plan (x down-right, y down-left, z up) on the page */
export const at = (x: number, y: number, z = 0): [number, number] => [
  ORIGIN[0] + COS * (x - y),
  ORIGIN[1] + SIN * (x + y) - z,
];
export const n = (value: number) => Math.round(value * 100) / 100;
export const line = (points: [number, number][], close = false) =>
  `M ${points.map(([x, y]) => `${n(x)} ${n(y)}`).join(' L ')}${close ? ' Z' : ''}`;

/** The outline of a rounded rectangle on the plan, as points with their angle */
function ring(x: number, y: number, hx: number, hy: number, r: number) {
  const corners = [
    [1, 1, 0],
    [-1, 1, 90],
    [-1, -1, 180],
    [1, -1, 270],
  ];
  return corners.flatMap(([sx, sy, from]) =>
    Array.from({ length: 7 }, (_, i) => {
      const angle = from + i * 15;
      const rad = (angle * Math.PI) / 180;
      return {
        x: x + sx * (hx - r) + r * Math.cos(rad),
        y: y + sy * (hy - r) + r * Math.sin(rad),
        angle,
      };
    })
  );
}

type Solid = { x?: number; y?: number; z?: number; hx: number; hy?: number; h: number; r?: number };

/** A rounded block: its two faces towards us, then its top */
export function Box({ x = 0, y = 0, z = 0, hx, hy = hx, h, r = 6 }: Solid) {
  const points = ring(x, y, hx, hy, r);
  // Seen from between +x and +y, so the faces run from -45° to 135°
  const face = (from: number, to: number) => {
    const seen = points
      .map((p) => ({ ...p, turn: (p.angle + 45) % 360 }))
      .filter((p) => p.turn >= from && p.turn <= to)
      .sort((a, b) => a.turn - b.turn);
    return line(
      [...seen.map((p) => at(p.x, p.y, z + h)), ...seen.reverse().map((p) => at(p.x, p.y, z))],
      true
    );
  };
  return (
    <>
      <path className={css.right} d={face(0, 90)} />
      <path className={css.left} d={face(90, 180)} />
      <path className={css.top} d={line(points.map((p) => at(p.x, p.y, z + h)), true)} />
    </>
  );
}

/** A flat rounded outline lying at height z */
export function Flat({ x = 0, y = 0, z = 0, hx, hy = hx, r = 8, className }: Omit<Solid, 'h'> & { className: string }) {
  return <path className={className} d={line(ring(x, y, hx, hy, r).map((p) => at(p.x, p.y, z)), true)} />;
}

/** Flat artwork laid on the plan: draw inside in plan units */
export function OnPlan({ x = 0, y = 0, z = 0, children }: { x?: number; y?: number; z?: number; children: ReactNode }) {
  const [e, f] = at(x, y, z);
  return <g transform={`matrix(${COS} ${SIN} ${-COS} ${SIN} ${n(e)} ${n(f)})`}>{children}</g>;
}
