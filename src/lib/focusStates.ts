import * as THREE from 'three';
import { S_PIECES } from '@/lib/heroObject';
import { clamp01, ramp, smooth } from '@/lib/focusTimeline';
import { HALF_DEPTH, prismEdges, toZ, UNIT } from '@/lib/zParts';
import { createStages } from '@/lib/zStages';

// ---------------------------------------------------------------------------
// focusStates
// What the Z turns into for each focus area (see FocusZ):
//   0 Blueprint  – tips back into a plan and lifts apart along guide lines
//   1 Machine    – becomes blocks that run on right-angle tracks, pulse through
//   2 (the Z fades out, see FocusAreas), 3 Push, 4 Billboards – see lib/zStages
// `w` (0-1) is how far into its state it is: at 0 it's the plain glass Z.
// ---------------------------------------------------------------------------

export interface ZFrame {
  w: number;
  t: number; // 0-1 through the area
  time: number; // seconds
  pointer: { x: number; y: number }; // world units from the Z's centre
  room: { width: number; height: number }; // space beside the text, world units
}

export interface ZPose {
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  x: number;
  y: number;
  z: number;
  lift: number[]; // each piece, out along the Z's own face
  glass: number; // opacity of each finish
  edges: number;
  steady: number; // 0-1: how still the camera holds against the pointer
}

export const restPose = (time: number): ZPose => ({
  rx: 0.12,
  ry: 0.45 * Math.sin(0.6 * time), // the same idle sway as PanelZ
  rz: 0,
  scale: 1,
  x: 0,
  y: 0,
  z: 0,
  lift: [0, 0, 0, 0, 0],
  glass: 1,
  edges: 0,
  steady: 0,
});

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const frac = (v: number) => v - Math.floor(v);
/** Is the wordmark-unit point inside this outline? */
function inside(x: number, y: number, outline: [number, number][]) {
  let hit = false;
  for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
    const [ax, ay] = outline[i];
    const [bx, by] = outline[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
  }
  return hit;
}

export function createFocusStates({
  root,
  model,
  parts,
  envMap,
}: {
  root: THREE.Group; // never turns
  model: THREE.Group; // turns with the Z
  parts: THREE.BufferGeometry[];
  envMap: THREE.Texture;
}) {
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };
  const lineMaterial = (color: number) =>
    track(new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0, toneMapped: false }));
  const segments = (points: THREE.Vector3[], material: THREE.LineBasicMaterial, parent: THREE.Object3D) => {
    const lines = new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(points)), material);
    parent.add(lines);
    return lines;
  };
  const group = (parent: THREE.Group) => {
    const g = new THREE.Group();
    g.visible = false;
    parent.add(g);
    return g;
  };
  const v = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);

  // ---- 0: Blueprint --------------------------------------------------------
  const plan = group(model);
  const gridMaterial = lineMaterial(0x9fa3a9);
  const grid: THREE.Vector3[] = [];
  for (let i = -6; i <= 6; i++) {
    const p = i * 0.32;
    grid.push(v(p, -1.92, -0.25), v(p, 1.92, -0.25), v(-1.92, p, -0.25), v(1.92, p, -0.25));
  }
  segments(grid, gridMaterial, plan);
  const guideMaterial = lineMaterial(0x3a3d42);
  const guides = S_PIECES.map((piece) =>
    // Unit length, stretched to each piece's lift
    segments(piece.flatMap((point) => [toZ(point, 0), toZ(point, 1)]), guideMaterial, plan)
  );
  const footprintMaterial = lineMaterial(0x6b6f76);
  S_PIECES.forEach((piece) =>
    segments(
      piece.flatMap((point, i) => [toZ(point, -HALF_DEPTH), toZ(piece[(i + 1) % piece.length], -HALF_DEPTH)]),
      footprintMaterial,
      plan
    )
  );
  const LIFT = [1.25, 0.2, 0.9, 0.55, 0.05];

  // ---- 1: Machine ----------------------------------------------------------
  const machine = group(model);
  const CELLS = 12;
  const xs = S_PIECES.flat().map(([x]) => x);
  const minX = Math.min(...xs);
  const stepX = (Math.max(...xs) - minX) / CELLS;
  const stepY = 23.879 / CELLS;
  const homes: THREE.Vector3[] = [];
  for (let row = 0; row < CELLS; row++) {
    for (let col = 0; col < CELLS; col++) {
      const x = minX + (col + 0.5) * stepX;
      const y = (row + 0.5) * stepY;
      if (S_PIECES.some((piece) => inside(x, y, piece))) homes.push(toZ([x, y]));
    }
  }
  const cell = stepY * UNIT;
  // Every fifth block runs out along x, then y, and back
  const routes = homes.map((home, i) => {
    if (i % 5 !== 0) return null;
    const dx = (home.x >= 0 ? 1 : -1) * cell * (1.5 + (i % 3));
    const dy = (i % 2 ? 1 : -1) * cell * (1 + (i % 2));
    return { dx, dy };
  });
  const trackMaterial = lineMaterial(0x8d9096);
  segments(
    routes.flatMap((route, i) => {
      if (!route) return [];
      const a = homes[i];
      const b = v(a.x + route.dx, a.y);
      return [a, b, b, v(b.x, a.y + route.dy)];
    }),
    trackMaterial,
    machine
  );
  const blockMaterial = track(
    new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.4, envMap, transparent: true })
  );
  const blocks = track(
    new THREE.InstancedMesh(track(new THREE.BoxGeometry(cell, cell, 1)), blockMaterial, homes.length)
  );
  blocks.frustumCulled = false;
  machine.add(blocks);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const DARK = new THREE.Color(0x141416);
  const LIT = new THREE.Color(0xc9cdd3);

  const stages = createStages(root, parts, track);
  disposables.push(stages);

  const groups: THREE.Group[] = [plan, machine, ...stages.groups];

  const states: ((frame: ZFrame, pose: ZPose) => void)[] = [
    // Blueprint
    ({ w, time }, pose) => {
      pose.rx = lerp(pose.rx, -0.92, w);
      pose.ry = lerp(pose.ry, 0, w);
      pose.rz = lerp(0, 0.62 + 0.08 * Math.sin(0.4 * time), w);
      pose.y = -0.3 * w;
      pose.lift = LIFT.map((lift, i) => lift * ramp(w, 0.3 + i * 0.05, 0.8 + i * 0.05));
      pose.glass = 1 - 0.1 * w;
      pose.edges = 0.8 * w;
      guides.forEach((lines, i) => (lines.scale.z = Math.max(pose.lift[i], 0.001)));
      gridMaterial.opacity = 0.35 * w;
      guideMaterial.opacity = 0.5 * w;
      footprintMaterial.opacity = 0.8 * w;
    },
    // Machine
    ({ w, time }, pose) => {
      pose.rx = lerp(pose.rx, 0.26, w);
      pose.ry = lerp(pose.ry, -0.4 + 0.12 * Math.sin(0.5 * time), w);
      const swap = ramp(w, 0, 0.3);
      pose.glass = 1 - swap;
      blockMaterial.opacity = swap;
      trackMaterial.opacity = 0.45 * ramp(w, 0.5, 1);
      const size = lerp(1.02, 0.84, ramp(w, 0.2, 0.6));
      homes.forEach((home, i) => {
        const route = routes[i];
        let p = 0;
        if (route) {
          const cycle = frac(time * 0.2 + i * 0.137);
          p = smooth(cycle / 0.3) * (1 - smooth((cycle - 0.55) / 0.3)) * ramp(w, 0.4, 1);
        }
        dummy.position.set(
          home.x + (route?.dx ?? 0) * clamp01(p * 2),
          home.y + (route?.dy ?? 0) * clamp01(p * 2 - 1),
          0
        );
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(size, size, lerp(HALF_DEPTH * 2, cell * 1.3, ramp(w, 0.2, 0.7)));
        dummy.updateMatrix();
        blocks.setMatrixAt(i, dummy.matrix);
        // The pulse runs from the top of the Z to the bottom
        const d = frac(time * 0.45 + home.y * 0.3 - home.x * 0.06) - 0.5;
        blocks.setColorAt(i, color.copy(DARK).lerp(LIT, Math.exp(-d * d * 90) * w));
      });
      blocks.instanceMatrix.needsUpdate = true;
      if (blocks.instanceColor) blocks.instanceColor.needsUpdate = true;
    },
    ...stages.states,
  ];

  return {
    edgeGeometries: S_PIECES.map((piece) => track(prismEdges(piece))),
    /** Draws area `index`'s state into the pose and its own objects */
    update(index: number, frame: ZFrame, pose: ZPose) {
      groups.forEach((g, i) => (g.visible = i === index && frame.w > 0.001));
      if (index >= 0 && frame.w > 0.001) states[index](frame, pose);
    },
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}
