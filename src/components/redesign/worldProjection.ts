// The world map lies back like a table top, seen in perspective. Both the
// canvas and the city squares over it are placed with this.
import { grid } from '@/data/redesign/worldDots';

const TILT = 55 * Math.PI / 180;
const CAMERA = .8;
/** The flat map's height, as a share of its width */
const DEPTH = grid.rows * grid.row / (grid.cols + .5);
/** The box the tilted map is drawn into, in flat map widths */
export const view = { left: -.51, top: -.156, width: 1.02, height: .304 };

/**
 * A place on the flat map (fx, fy as fractions of its width and height),
 * raised `z` above it (in map widths), to its place in the box (also as
 * fractions). `scale` is how much nearer or further than the middle it is
 */
export function project(fx: number, fy: number, z = 0) {
  const x = fx - .5, y = (fy - .5) * DEPTH;
  const scale = CAMERA / (CAMERA - y * Math.sin(TILT) - z * Math.cos(TILT));
  return { x: (x * scale - view.left) / view.width, y: ((y * Math.cos(TILT) - z * Math.sin(TILT)) * scale - view.top) / view.height, scale };
}

/** The distance between two places on the flat map, in map widths */
export const apart = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, (a.y - b.y) * DEPTH);

/** How much the surface squashes a square's height */
export const squash = Math.cos(TILT) + .08;
