import * as THREE from 'three';
import { ramp } from '@/lib/focusTimeline';
import { HALF_DEPTH, softShadow } from '@/lib/zParts';
import type { ZFrame, ZPose } from '@/lib/focusStates';

// ---------------------------------------------------------------------------
// zStages
// The scenes around the Z for Marketing and Advertising, drawn like the
// Architecture one: seen at an angle, on a drafting grid, with fine guide lines
// and solid black-and-white forms.
//   Push – the Z comes apart and its pieces are pushed up lanes
//   Billboards – three roadside billboards; the Z steps out of the big one
// (360° Branding has no scene here: the Z fades out for its wheel of words.)
// ---------------------------------------------------------------------------

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const INK = 0x3a3d42;

/** A group on a drafting grid, with its own fading materials */
function createStage(
  parent: THREE.Group,
  track: <T extends { dispose: () => void }>(item: T) => T,
  floor = true
) {
  const group = new THREE.Group();
  group.visible = false;
  parent.add(group);
  const fading: { material: THREE.Material; opacity: number }[] = [];

  const fade = <T extends THREE.Material>(material: T, opacity = 1) => {
    material.transparent = true;
    fading.push({ material: track(material), opacity });
    return material;
  };
  const line = (color: number, opacity = 1) =>
    fade(new THREE.LineBasicMaterial({ color, toneMapped: false }), opacity);
  const flat = (color: number, opacity = 1) =>
    fade(new THREE.MeshBasicMaterial({ color, toneMapped: false }), opacity);
  const textured = (map: THREE.Texture) => fade(new THREE.MeshBasicMaterial({ map: track(map), toneMapped: false }));
  const lines = (points: THREE.Vector3[], material: THREE.Material, to: THREE.Object3D = group) => {
    const object = new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(points)), material);
    object.frustumCulled = false;
    to.add(object);
    return object;
  };
  const mesh = (
    geometry: THREE.BufferGeometry,
    material: THREE.Material | THREE.Material[],
    to: THREE.Object3D = group
  ) => {
    const object = new THREE.Mesh(track(geometry), material);
    to.add(object);
    return object;
  };
  const outline = line(INK, 0.75);
  const edges = (of: THREE.Mesh) => {
    of.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(of.geometry, 30)), outline));
    return of;
  };

  // The floor: the same grid the Architecture plan is drawn on
  const grid: THREE.Vector3[] = [];
  for (let i = -6; i <= 6; i++) {
    const p = i * 0.32;
    grid.push(v(p, 0, -1.92), v(p, 0, 1.92), v(-1.92, 0, p), v(1.92, 0, p));
  }
  if (floor) lines(grid, line(0x9fa3a9, 0.35));

  return {
    group,
    line,
    flat,
    textured,
    lines,
    mesh,
    edges,
    fade,
    set: (show: number) => fading.forEach(({ material, opacity }) => (material.opacity = opacity * show)),
    /** Where a point on the stage is in the Z's space */
    place: (point: THREE.Vector3) =>
      point.clone().multiplyScalar(group.scale.x).applyEuler(group.rotation).add(group.position),
  };
}

/** Move the Z from its rest pose onto a stage, `build` of the way */
function settle(pose: ZPose, at: THREE.Vector3, scale: number, rx: number, ry: number, build: number) {
  pose.x = at.x * build;
  pose.y = at.y * build;
  pose.z = at.z * build;
  pose.scale = lerp(1, scale, build);
  pose.rx = lerp(pose.rx, rx, build);
  pose.ry = lerp(pose.ry, ry, build);
  pose.edges = 0.8 * build;
}

/** The steel of the billboards: dark on a light page */
const ON_LIGHT = { steel: 0x2a2c31, trim: 0x17181b, lamp: 0x3c3f45, post: ['#151619', '#4a4d54', '#1c1d21', '#151619'] };
/** ...and light on a dark one */
export const ON_DARK = { steel: 0x8b8f96, trim: 0xc9ccd1, lamp: 0xe4e6ea, post: ['#2a2c31', '#a4a8b0', '#3c3f45', '#2a2c31'] };

export function createBillboards(
  root: THREE.Group,
  track: <T extends { dispose: () => void }>(item: T) => T,
  tones: typeof ON_LIGHT = ON_LIGHT
) {
  // ==== Billboards ===========================================================
  // Three roadside billboards seen from below, each on a thick post with lamps
  // over it. The big one at the back is the Z's: it steps out of the face.
  const boards = createStage(root, track, false); // no floor: seen from below
  const VIEW = { elev: -0.1, azim: 0.1 };
  const FRAME_DEPTH = 0.16;

  const steel = boards.flat(tones.steel);
  const trim = boards.flat(tones.trim);
  const lamp = boards.flat(tones.lamp);

  // Posts fade into the page instead of standing on anything
  const post = (() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const round = ctx.createLinearGradient(0, 0, 128, 0);
    tones.post.forEach((tone, i) => round.addColorStop(i / 3, tone));
    ctx.fillStyle = round;
    ctx.fillRect(0, 0, 128, 256);
    ctx.globalCompositeOperation = 'destination-in';
    const fade = ctx.createLinearGradient(0, 0, 0, 256);
    fade.addColorStop(0.45, 'rgba(0,0,0,1)');
    fade.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 128, 256);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return boards.textured(texture);
  })();

  // A thin steel tube from one point to another
  const up = v(0, 1, 0);
  const rod = (to: THREE.Object3D, from: THREE.Vector3, end: THREE.Vector3, radius: number) => {
    const along = end.clone().sub(from);
    const tube = boards.mesh(new THREE.CylinderGeometry(radius, radius, along.length(), 8), steel, to);
    tube.position.copy(from).addScaledVector(along, 0.5);
    tube.quaternion.setFromUnitVectors(up, along.normalize());
  };

  // What's painted on the faces, and on the little name plate under each
  const paint = (width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const redraw = () => {
      ctx.clearRect(0, 0, width, height);
      draw(ctx);
      texture.needsUpdate = true;
    };
    redraw();
    return { texture, redraw };
  };
  const TYPE = '"Frama", "PP Frama", sans-serif';
  const words = (text: string, aspect: number) =>
    paint(1024, Math.round(1024 / aspect), (ctx) => {
      const h = ctx.canvas.height;
      const glow = ctx.createRadialGradient(512, h * 0.2, 0, 512, h * 0.2, 720);
      glow.addColorStop(0, '#24262b');
      glow.addColorStop(1, '#0b0c0e');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 1024, h);
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let size = h * 0.46;
      ctx.font = `400 ${size}px ${TYPE}`;
      size *= Math.min(1, 860 / ctx.measureText(text).width);
      ctx.font = `400 ${size}px ${TYPE}`;
      ctx.fillText(text, 512, h * 0.52);
    });
  // The hero's face is pale, so the black Z stands out against it
  const pale = paint(512, 256, (ctx) => {
    const light = ctx.createRadialGradient(256, 40, 0, 256, 40, 360);
    light.addColorStop(0, '#ffffff');
    light.addColorStop(1, '#dcdfe4');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 512, 256);
  });
  const logo = new Image();
  const plate = paint(512, 96, (ctx) => {
    ctx.fillStyle = '#17181b';
    ctx.fillRect(0, 0, 512, 96);
    if (!logo.complete || !logo.naturalWidth) return;
    const w = 320;
    const h = (w * logo.naturalHeight) / logo.naturalWidth;
    const ink = document.createElement('canvas');
    ink.width = w;
    ink.height = Math.ceil(h);
    const c = ink.getContext('2d')!;
    c.drawImage(logo, 0, 0, w, h);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = '#ffffff';
    c.fillRect(0, 0, w, ink.height);
    ctx.drawImage(ink, (512 - w) / 2, (96 - h) / 2);
  });
  logo.onload = () => plate.redraw();
  logo.src = '/images/gems.svg';
  const plateMaterial = boards.textured(plate.texture);

  const lettered: ReturnType<typeof paint>[] = [];
  const billboard = (
    { w, h, x, y, z, yaw }: { w: number; h: number; x: number; y: number; z: number; yaw: number },
    text?: string
  ) => {
    const at = new THREE.Group();
    at.position.set(x, y, z);
    at.rotation.y = yaw;
    boards.group.add(at);

    const face = text ? words(text, w / h) : pale;
    if (text) lettered.push(face);
    const sides = [trim, trim, steel, trim, boards.textured(face.texture), trim];
    // The face is its own box, a hair proud of the frame round it
    boards.mesh(new THREE.BoxGeometry(w + 0.12, h + 0.12, FRAME_DEPTH), trim, at);
    const front = boards.mesh(new THREE.BoxGeometry(w, h, 0.02), sides, at);
    front.position.z = FRAME_DEPTH / 2;

    // Catwalk under it, and the name plate
    const walk = boards.mesh(new THREE.BoxGeometry(w + 0.2, 0.05, 0.3), steel, at);
    walk.position.set(0, -h / 2 - 0.16, 0.06);
    const name = boards.mesh(new THREE.PlaneGeometry(0.56, 0.105), plateMaterial, at);
    name.position.set(0, -h / 2 - 0.16, 0.215);
    rod(at, v(-w / 2 - 0.1, -h / 2 - 0.05, 0.2), v(w / 2 + 0.1, -h / 2 - 0.05, 0.2), 0.008);

    // Lamps reaching out over the face, on a rail
    const top = h / 2 + 0.06;
    const rail = top + 0.2;
    rod(at, v(-w * 0.46, rail, 0.42), v(w * 0.46, rail, 0.42), 0.014);
    const count = Math.max(3, Math.round(w));
    for (let i = 0; i < count; i++) {
      const px = lerp(-w * 0.42, w * 0.42, i / (count - 1));
      rod(at, v(px, top, -0.02), v(px, rail, 0.42), 0.012);
      const head = boards.mesh(new THREE.BoxGeometry(0.13, 0.05, 0.1), lamp, at);
      head.position.set(px, rail - 0.02, 0.45);
      head.rotation.x = 0.5;
    }

    // The post, behind, running down out of sight
    const length = y + 1.1;
    const trunk = boards.mesh(new THREE.CylinderGeometry(0.11, 0.11, length, 28, 1, true), post, at);
    trunk.position.set(0, -h / 2 - length / 2, -0.04);
    return at;
  };

  const hero = { w: 3.5, h: 1.9, x: 0.55, y: 3.05, z: -0.9, yaw: -0.46 };
  const list = [
    billboard(hero),
    billboard({ w: 2.8, h: 1, x: -0.95, y: 1.6, z: 0.1, yaw: 0.56 }, 'Brand Identity'),
    billboard({ w: 2.3, h: 0.78, x: 0.85, y: 0.6, z: 0.95, yaw: -0.04 }, 'Campaigns that Move'),
  ];
  const heights = list.map((board) => board.position.y);
  document.fonts?.load(`400 100px ${TYPE}`).then(() => lettered.forEach((face) => face.redraw()), () => {});

  // The Z's shadow on its board
  const cast = boards.textured(softShadow());
  const shadow = boards.mesh(new THREE.PlaneGeometry(2, 1.6), cast, list[0]);
  shadow.position.set(0.12, -0.12, FRAME_DEPTH / 2 + 0.013);

  const Z = 0.54;
  /** `drop` places each board that far below its spot, solid, in place of the
   *  homepage's fade-and-settle */
  const update = ({ w, t, time, pointer, room }: ZFrame, pose: ZPose, drop?: number[]) => {
    const build = ramp(w, 0, 0.42);
    const size = Math.min(room.width / 5, room.height / 4.3, 1.2);
    // The view swings slowly round them as you scroll
    const azim = VIEW.azim + lerp(0.14, -0.16, ramp(t, 0.1, 0.9)) + Math.max(-0.1, Math.min(0.1, pointer.x * 0.025));
    boards.group.position.set(0, -2.15 * size, 0);
    boards.group.rotation.set(VIEW.elev, azim, 0);
    boards.group.scale.setScalar(size);
    boards.set(drop ? 1 : ramp(w, 0.12, 0.55));
    // Each rises into place, the front one first
    list.forEach((board, i) => {
      const from = 0.14 + (list.length - 1 - i) * 0.14;
      board.position.y = heights[i] - (drop ? drop[i] : (1 - ramp(w, from, from + 0.45)) * 0.8);
    });

    // Then the Z steps out of the big board
    const out = ramp(t, 0.3, 0.62);
    cast.opacity *= 0.34 * out;
    const depth = HALF_DEPTH * Z + FRAME_DEPTH / 2 + 0.02 + 0.6 * out;
    const at = boards.place(
      v(
        hero.x + Math.sin(hero.yaw) * depth,
        list[0].position.y + 0.03 * Math.sin(1.3 * time) * out,
        hero.z + Math.cos(hero.yaw) * depth
      )
    );
    settle(pose, at, Z * size, VIEW.elev, azim + hero.yaw + 0.14 * out * Math.sin(0.6 * time), build);
    pose.steady = 0.4 * w;
  };

  return {
    group: boards.group,
    /** Draws the boards, and moves the Z out of the big one */
    update,
    dispose: () => {
      logo.onload = null;
    },
  };
}

export function createStages(
  root: THREE.Group,
  parts: THREE.BufferGeometry[],
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  // ==== Push =================================================================
  // "A digital push": the Z comes apart into its five pieces, each a channel
  // shoved up a lane of its own – the grey diagonal out in front. They fly back into the Z at the end.
  const push = new THREE.Group();
  root.add(push);
  const lanes = createStage(push, track, false);
  lanes.group.visible = true; // `push` shows and hides it
  const loose = new THREE.Group(); // the pieces, in the Z's own space
  push.add(loose);
  const PUSH = { elev: 0.6, azim: 0.62 };
  const START = -3; // where the trails begin
  const TALL = 0.44; // how thick a piece lies

  // Which piece is on which lane, back to front: how long and wide it lies, and
  // how far along its push starts and ends
  const RUNS = [
    { name: 'Web', piece: 2, z: -1.56, length: 0.72, width: 0.5, from: -1.35, to: -0.05 },
    { name: 'Search', piece: 3, z: -0.78, length: 1.45, width: 0.46, from: -0.75, to: 1.25, lead: true },
    { name: 'Content', piece: 0, z: 0, length: 1.35, width: 0.42, from: -1.5, to: -0.3 },
    { name: 'Apps', piece: 4, z: 0.78, length: 0.72, width: 0.5, from: -0.6, to: 0.65 },
    { name: 'Social', piece: 1, z: 1.56, length: 1.35, width: 0.42, from: -1.6, to: -0.35 },
  ];
  const SLOPE = Math.atan2(9.749, 15.002); // the diagonal's

  // The pieces: shaded by face, so they read as solid without any lights
  const pieces = RUNS.map(({ piece, length, width }) => {
    const geometry = track(parts[piece].clone());
    geometry.computeBoundingBox();
    const centre = geometry.boundingBox!.getCenter(new THREE.Vector3());
    geometry.translate(-centre.x, -centre.y, -centre.z);
    const slope = piece === 3 ? SLOPE : 0;
    geometry.rotateZ(-slope); // lie the diagonal along its length
    geometry.computeBoundingBox();
    const span = geometry.boundingBox!.getSize(new THREE.Vector3());

    const top = new THREE.Color(piece === 3 ? 0xb4b6ba : 0x3d4047);
    const long = new THREE.Color(piece === 3 ? 0x83868c : 0x101113);
    const end = new THREE.Color(piece === 3 ? 0x9a9da3 : 0x222429);
    const normals = geometry.getAttribute('normal');
    const colors = new Float32Array(normals.count * 3);
    for (let i = 0; i < normals.count; i++) {
      const tone = Math.abs(normals.getZ(i)) > 0.7 ? top : Math.abs(normals.getY(i)) > 0.6 ? long : end;
      tone.toArray(colors, i * 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, toneMapped: false });
    const rim = new THREE.LineBasicMaterial({ color: 0x8d9096, transparent: true, toneMapped: false });
    const mesh = new THREE.Mesh(geometry, track(material));
    mesh.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(geometry, 30)), track(rim)));
    loose.add(mesh);
    return {
      mesh,
      material,
      rim,
      centre,
      turned: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), slope),
      lying: new THREE.Vector3(length / span.x, width / span.y, TALL / span.z),
    };
  });

  // The names, lying on top of the pieces
  const names = RUNS.map(({ name, length, lead }) => {
    const long = length - 0.08;
    const wide = 0.34;
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(long * 320);
    canvas.height = Math.round(wide * 320);
    const ctx = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const font = '"Frama", "PP Frama", sans-serif';
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = lead ? '#0c0d0f' : '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let size = canvas.height * 0.82;
      ctx.font = `500 ${size}px ${font}`;
      size *= Math.min(1, (canvas.width * 0.9) / ctx.measureText(name).width);
      ctx.font = `500 ${size}px ${font}`;
      ctx.fillText(name, canvas.width / 2, canvas.height * 0.54);
      texture.needsUpdate = true;
    };
    draw();
    document.fonts?.load(`500 100px ${font}`).then(draw, () => {});
    const geometry = new THREE.PlaneGeometry(long, wide);
    geometry.rotateX(-Math.PI / 2);
    return lanes.mesh(geometry, lanes.textured(texture));
  });

  // The trail each one has been pushed along, fading away at its start
  const trail = (() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 4;
    const ctx = canvas.getContext('2d')!;
    const fade = ctx.createLinearGradient(0, 0, 256, 0);
    fade.addColorStop(0, 'rgba(42,44,49,0)');
    fade.addColorStop(0.6, 'rgba(42,44,49,1)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 256, 4);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return lanes.textured(texture);
  })();
  const strip = new THREE.PlaneGeometry(1, 0.46);
  strip.rotateX(-Math.PI / 2);
  strip.translate(0.5, 0, 0);

  // The pushers: white shirts and dark legs
  const shirt = lanes.flat(0xf4f5f7);
  const skin = lanes.flat(0xc9ccd2);
  const legs = lanes.flat(0x6d7077);
  const joint = lanes.flat(0x2a2c31);
  const outlineSide = lanes.fade(new THREE.MeshBasicMaterial({ color: 0x17181b, side: THREE.BackSide, toneMapped: false }));
  const limbGeometry = track(new THREE.CylinderGeometry(1, 1, 1, 10));
  const ballGeometry = track(new THREE.SphereGeometry(1, 16, 12));
  const upright = v(0, 1, 0);
  // A limb, with a slightly larger shell behind it for an outline
  const part = (to: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material) => {
    const mesh = new THREE.Mesh(geometry, material);
    const shell = new THREE.Mesh(geometry, outlineSide);
    mesh.add(shell);
    to.add(mesh);
    return { mesh, shell };
  };
  const along = new THREE.Vector3();
  const stretch = (limb: ReturnType<typeof part>, from: THREE.Vector3, end: THREE.Vector3, radius: number) => {
    along.copy(end).sub(from);
    const length = along.length();
    limb.mesh.position.copy(from).addScaledVector(along, 0.5);
    limb.mesh.quaternion.setFromUnitVectors(upright, along.normalize());
    limb.mesh.scale.set(radius, length, radius);
    limb.shell.scale.set(1 + 0.014 / radius, 1.02, 1 + 0.014 / radius);
  };
  const ball = (to: THREE.Object3D, material: THREE.Material, at: THREE.Vector3, radius: number) => {
    const b = part(to, ballGeometry, material);
    b.mesh.position.copy(at);
    b.mesh.scale.setScalar(radius);
    b.shell.scale.setScalar(1 + 0.014 / radius);
  };

  const runners = RUNS.map(({ z }) => {
    const track3d = lanes.mesh(strip, trail);
    track3d.position.set(START, 0.002, z);
    const figure = new THREE.Group();
    lanes.group.add(figure);
    const hip = v(0, 0.4, 0);
    const chest = v(0.2, 0.68, 0);
    stretch(part(figure, limbGeometry, shirt), hip, chest, 0.085);
    ball(figure, shirt, hip, 0.08);
    ball(figure, shirt, chest, 0.095);
    ball(figure, skin, v(0.29, 0.83, 0), 0.078);
    for (const side of [-1, 1]) {
      const shoulder = v(0.19, 0.67, side * 0.11);
      const elbow = v(0.31, 0.5, side * 0.13);
      const hand = v(0.47, 0.42, side * 0.12);
      stretch(part(figure, limbGeometry, shirt), shoulder, elbow, 0.036);
      stretch(part(figure, limbGeometry, skin), elbow, hand, 0.03);
      ball(figure, shirt, shoulder, 0.042);
      ball(figure, shirt, elbow, 0.038);
      ball(figure, skin, hand, 0.036);
    }
    const stride = [-1, 1].map((side) => ({
      side,
      thigh: part(figure, limbGeometry, legs),
      shin: part(figure, limbGeometry, legs),
      knee: part(figure, ballGeometry, legs),
      foot: part(figure, ballGeometry, joint),
    }));
    return { track: track3d, figure, stride, hip };
  });

  const knee = new THREE.Vector3();
  const foot = new THREE.Vector3();
  const socket = new THREE.Vector3();
  const home = new THREE.Vector3();
  const spot = new THREE.Vector3();
  const rest = new THREE.Quaternion();
  const lie = new THREE.Quaternion();
  const facing = new THREE.Euler();
  const flatDown = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
  const one = new THREE.Vector3(1, 1, 1);
  const size3 = new THREE.Vector3();

  const shove = ({ w, t, time, pointer, room }: ZFrame, pose: ZPose) => {
    const size = Math.min(room.width / 5.3, room.height / 3.5, 1.15);
    const azim = PUSH.azim + Math.max(-0.1, Math.min(0.1, pointer.x * 0.025));
    lanes.group.rotation.set(PUSH.elev, azim, 0);
    lanes.group.scale.setScalar(size);
    // Turned about the middle of the lanes, not the start of them
    lanes.group.position.copy(v(-0.3, 0.3, 0).applyEuler(lanes.group.rotation).multiplyScalar(-size));
    lanes.set(ramp(w, 0.3, 0.75));

    // The whole Z hands over to its own pieces, which fly out to their lanes
    const handed = ramp(w, 0, 0.12);
    const out = ramp(w, 0.1, 0.8);
    rest.setFromEuler(facing.set(pose.rx, pose.ry, pose.rz));
    lie.setFromEuler(lanes.group.rotation).multiply(flatDown);

    RUNS.forEach(({ z, length, from, to, lead }, i) => {
      const advance = ramp(t, 0.18 + i * 0.015, 0.82);
      // Never quite still: they keep heaving even when the scroll stops
      const phase = time * (lead ? 6.4 : 5.2) + i * 1.7 + advance * 16;
      const x = lerp(from, to, advance) + 0.025 * Math.sin(phase * 2) * out;

      const { mesh, material, rim, centre, turned, lying } = pieces[i];
      home.copy(centre).applyQuaternion(rest).add(socket.set(pose.x, pose.y, pose.z));
      spot.copy(lanes.place(v(x + length / 2, TALL / 2 + 0.005, z)));
      mesh.position.lerpVectors(home, spot, out);
      mesh.position.y += Math.sin(out * Math.PI) * 0.35; // lobbed, not slid
      mesh.quaternion.copy(rest).multiply(turned).slerp(lie, out);
      mesh.scale.lerpVectors(one, size3.copy(lying).multiplyScalar(size), out);
      material.opacity = handed;
      material.color.setScalar(lerp(0.12, 1, out)); // black as the Z, until they land
      rim.opacity = 0.9 * handed * out;

      const label = names[i];
      label.position.set(x + length / 2, TALL + 0.012, z);
      (label.material as THREE.Material).opacity = ramp(w, 0.72, 0.95);

      const { track: path, figure, stride, hip } = runners[i];
      path.scale.x = x - START;
      const stand = ramp(w, 0.45 + i * 0.04, 0.85);
      figure.position.set(x - 0.48, 0.012 * Math.abs(Math.sin(phase)), z);
      figure.scale.setScalar(Math.max(0.001, stand));
      stride.forEach(({ side, thigh, shin, knee: cap, foot: shoe }) => {
        const p = phase + (side > 0 ? Math.PI : 0);
        foot.set(-0.12 + 0.17 * Math.sin(p), 0.045 + 0.1 * Math.max(0, Math.cos(p)), side * 0.07);
        socket.set(hip.x, hip.y, side * 0.065);
        knee.copy(socket).add(foot).multiplyScalar(0.5);
        knee.x += 0.1 + 0.04 * Math.max(0, Math.cos(p));
        stretch(thigh, socket, knee, 0.05);
        stretch(shin, knee, foot, 0.04);
        cap.mesh.position.copy(knee);
        cap.mesh.scale.setScalar(0.048);
        cap.shell.scale.setScalar(1.25);
        shoe.mesh.position.set(foot.x + 0.04, foot.y - 0.005, foot.z);
        shoe.mesh.scale.set(0.075, 0.04, 0.045);
        shoe.shell.scale.setScalar(1.15);
      });
    });

    pose.glass = 1 - handed;
    pose.edges = 0;
    pose.steady = 0.6 * w;
  };

  const boards = createBillboards(root, track);

  return {
    // The first is Branding's: empty, the Z stays whole while it fades
    groups: [new THREE.Group(), push, boards.group] as const,
    states: [() => {}, shove, boards.update] as const,
    dispose: boards.dispose,
  };
}
