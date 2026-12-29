import * as THREE from 'three';
import { S_CENTER, S_HEIGHT } from '@/lib/heroObject';

// ---------------------------------------------------------------------------
// zParts
// Small builders the light-background Z scenes share (PanelZ, FocusZ).
// ---------------------------------------------------------------------------

export const UNIT = S_HEIGHT / 23.879; // world units per wordmark unit
export const HALF_DEPTH = 0.22; // half a piece's thickness, bevel included

/** A wordmark-unit point in the Z's object space (mirrored, y up) */
export const toZ = ([x, y]: [number, number], z = 0) =>
  new THREE.Vector3(-(x - S_CENTER.x) * UNIT, -(y - S_CENTER.y) * UNIT, z);

/** The edges of a flat shape given some thickness: front, back and corners */
export function prismEdges(points: [number, number][]) {
  const segments = points.flatMap((a, i) => {
    const b = points[(i + 1) % points.length];
    return [
      toZ(a, HALF_DEPTH), toZ(b, HALF_DEPTH),
      toZ(a, -HALF_DEPTH), toZ(b, -HALF_DEPTH),
      toZ(a, HALF_DEPTH), toZ(a, -HALF_DEPTH),
    ];
  });
  return new THREE.BufferGeometry().setFromPoints(segments);
}

/** A round soft shadow, black fading to clear */
export function softShadow() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(0,0,0,1)');
  gradient.addColorStop(0.5, 'rgba(0,0,0,0.4)');
  gradient.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}
