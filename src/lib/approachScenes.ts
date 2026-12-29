import * as THREE from 'three';
import gsap from 'gsap';
import { createHeroObject, S_PIECE_SHADES } from '@/lib/heroObject';
import { getGpuTier } from '@/lib/device';
import { clamp01, ramp } from '@/lib/focusTimeline';
import { softShadow } from '@/lib/zParts';
import { addZLights, createZMaterial, createZReflections, moveZGlints } from '@/lib/zLook';

// ---------------------------------------------------------------------------
// approachScenes
// The three cards after "Clarity, execution, momentum", a black-and-white scene
// each. The Road and the Ring run off the screen behind the words.
//   0 Road  – one long clear road, with a ripple running up it
//   1 Crane – a gantry lifts the Z's pieces into place, one at a time (this
//             one stays in the middle column, where the picture was)
//   2 Ring  – a great dial of dominoes: one push, and the fall gathers speed
// The other two play as their card reaches the middle of the screen. One WebGL context
// draws all three, copied onto each card's own 2D canvas.
// ---------------------------------------------------------------------------

/** From here up, the cards sit in three columns */
const WIDE_CARD = 1024;

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Track = <T extends { dispose: () => void }>(item: T) => T;

interface Drawing {
  scene: THREE.Scene;
  glints?: THREE.PointLight[];
  /** Aim the camera for a canvas of w × h CSS px */
  view: (lens: THREE.PerspectiveCamera, w: number, h: number) => void;
  /** `time`: seconds, always running. `elapsed`: seconds since it began */
  update: (time: number, elapsed: number) => void;
}

/** Look at the origin from `round` and `down`, `distance` off, and put the
 *  origin at (x, y) on the canvas. Shifting the view rather than the scene
 *  keeps its perspective */
function aim(
  lens: THREE.PerspectiveCamera,
  { fov, round, down, distance, w, h, x, y }:
    { fov: number; round: number; down: number; distance: number; w: number; h: number; x: number; y: number }
) {
  lens.fov = fov;
  lens.aspect = w / h;
  lens.near = 0.1;
  lens.far = 400;
  lens.position
    .set(Math.sin(round) * Math.cos(down), Math.sin(down), Math.cos(round) * Math.cos(down))
    .multiplyScalar(distance);
  lens.lookAt(0, 0, 0);
  lens.setViewOffset(w, h, w / 2 - x, h / 2 - y, w, h);
  lens.updateMatrixWorld();
}

/** Studio light for the white pieces on black */
function lightPale(scene: THREE.Scene) {
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  (
    [
      [0xffffff, 2, [-1.5, 5, 2.5]],
      [0xffffff, 0.9, [0.2, 0.5, 1]],
      [0xdfe3ea, 0.35, [1, 0.2, 0.2]],
    ] as const
  ).forEach(([color, strength, [x, y, z]]) => {
    const lamp = new THREE.DirectionalLight(color, strength);
    lamp.position.set(x, y, z);
    scene.add(lamp);
  });
}
const paleSkin = () => new THREE.MeshStandardMaterial({ color: 0xf3f4f6, roughness: 0.55, metalness: 0, toneMapped: false });

// ==== Road ===================================================================
// A road of slabs running from the foot of the screen away past its top, with
// markers along it
function road(scene: THREE.Scene, track: Track): Drawing {
  const MOST = 170;
  lightPale(scene);

  const skin = track(paleSkin());
  const dark = track(new THREE.MeshBasicMaterial({ color: 0x17181b, toneMapped: false }));
  const pale = track(new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }));
  const box = track(new THREE.BoxGeometry(1, 1, 1));
  const slabs = track(new THREE.InstancedMesh(box, skin, MOST));
  const stripes = track(new THREE.InstancedMesh(box, dark, MOST)); // the middle line
  slabs.frustumCulled = stripes.frustumCulled = false;
  scene.add(slabs, stripes);

  // Where it runs, as fractions of the card: clear of the title above left and
  // the words below right
  const WIDE: [number, number][] = [[0.3, 1.16], [0.4, 0.86], [0.56, 0.66], [0.55, 0.45], [0.55, 0.28], [0.68, 0.14], [0.8, -0.08]];
  const NARROW: [number, number][] = [[-0.18, 0.69], [0.2, 0.665], [0.5, 0.6], [0.56, 0.52], [0.76, 0.455], [1.2, 0.43]];

  const markers = [0.2, 0.43, 0.63].map((at) => {
    const group = new THREE.Group();
    const post = new THREE.Mesh(track(new THREE.CylinderGeometry(0.012, 0.012, 0.75, 8)), pale);
    post.position.y = 0.4;
    const head = new THREE.Group();
    head.position.y = 0.92;
    head.add(new THREE.Mesh(track(new THREE.TorusGeometry(0.15, 0.032, 10, 40)), pale));
    head.add(new THREE.Mesh(track(new THREE.SphereGeometry(0.055, 16, 12)), pale));
    group.add(post, head);
    scene.add(group);
    return { at, group, head };
  });

  let curve = new THREE.CatmullRomCurve3([v(0, 0, 0), v(1, 0, 0)]);
  let size = 1;
  let targets: { at: THREE.Vector3; turn: THREE.Quaternion; u: number }[] = [];
  const ray = new THREE.Raycaster();
  const floor = new THREE.Plane(v(0, 1, 0), 0);
  let laid = '';
  const lay = (lens: THREE.PerspectiveCamera, w: number, h: number) => {
    const key = `${w}x${h}`;
    if (key === laid) return;
    laid = key;
    size = w >= WIDE_CARD ? 1 : 0.5;
    const points = (w >= WIDE_CARD ? WIDE : NARROW).map(([x, y]) => {
      ray.setFromCamera(new THREE.Vector2(x * 2 - 1, 1 - y * 2), lens);
      return ray.ray.intersectPlane(floor, new THREE.Vector3()) ?? new THREE.Vector3();
    });
    curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    const count = Math.min(MOST, Math.floor(curve.getLength() / (0.2 * size)));
    slabs.count = stripes.count = count;
    targets = Array.from({ length: count }, (_, i) => {
      const u = i / (count - 1);
      const along = curve.getTangentAt(u);
      return {
        at: curve.getPointAt(u).setY(0.04 * size),
        turn: new THREE.Quaternion().setFromAxisAngle(v(0, 1, 0), Math.atan2(along.x, along.z)),
        u,
      };
    });
    markers.forEach(({ at, group }) => {
      group.position.copy(curve.getPointAt(at));
    });
  };

  const dummy = new THREE.Object3D();
  return {
    scene,
    view(lens, w, h) {
      aim(lens, { fov: 32, round: 0, down: 0.72, distance: 10, w, h, x: w / 2, y: h / 2 });
      lay(lens, w, h);
    },
    update(time) {
      const head = ((time * 0.17) % 1.3) - 0.15; // a ripple that runs up the road
      targets.forEach(({ at, turn, u }, i) => {
        dummy.position.copy(at);
        dummy.position.y += Math.exp(-(((u - head) / 0.035) ** 2)) * 0.2 * size;
        dummy.quaternion.copy(turn);
        dummy.scale.set(1.05, 0.08, 0.17).multiplyScalar(size);
        dummy.updateMatrix();
        slabs.setMatrixAt(i, dummy.matrix);
        // Every other slab carries a dash of the middle line
        dummy.position.y += 0.042 * size;
        dummy.scale.set(0.05, 0.01, 0.15).multiplyScalar(i % 2 ? 0 : size);
        dummy.updateMatrix();
        stripes.setMatrixAt(i, dummy.matrix);
      });
      slabs.instanceMatrix.needsUpdate = stripes.instanceMatrix.needsUpdate = true;
      markers.forEach(({ group, head: top }, i) => {
        group.scale.setScalar(size * 1.1);
        top.position.y = 0.92 + 0.06 * Math.sin(time * 1.7 + i * 2);
      });
    },
  };
}

// On black the pieces are porcelain
const DARK = { glow: 0xffffff, glowAt: 0.075, ink: 0xc4c8ce, faint: 0x555961, edge: 0x5c6068 };

/** [top, front, side] greys for the solid structures */
type Shade = [number, number, number];

const corners = (from: THREE.Vector3, to: THREE.Vector3) =>
  [from.x, to.x].flatMap((x) => [from.y, to.y].flatMap((y) => [from.z, to.z].map((z) => v(x, y, z))));

/** The Crane's drawing tools */
function createKit(scene: THREE.Scene, parts: THREE.BufferGeometry[], track: Track) {
  const tone = DARK;
  const flat = (color: number, opacity = 1) =>
    track(new THREE.MeshBasicMaterial({ color, opacity, transparent: true, toneMapped: false }));
  const stroke = (color: number, opacity = 1) =>
    track(new THREE.LineBasicMaterial({ color, opacity, transparent: true, toneMapped: false }));
  const dashed = (color: number, opacity = 1) =>
    track(new THREE.LineDashedMaterial({ color, opacity, transparent: true, toneMapped: false, dashSize: 0.09, gapSize: 0.07 }));
  const ink = stroke(tone.ink);
  const faint = stroke(tone.faint);
  const edge = stroke(tone.edge, 0.75);

  const lines = (points: THREE.Vector3[], material: THREE.Material = ink, to: THREE.Object3D = scene) => {
    const object = new THREE.LineSegments(track(new THREE.BufferGeometry().setFromPoints(points)), material);
    object.computeLineDistances();
    object.frustumCulled = false;
    to.add(object);
    return object;
  };
  const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material, to: THREE.Object3D = scene) => {
    const object = new THREE.Mesh(track(geometry), material);
    to.add(object);
    return object;
  };
  const edged = (object: THREE.Mesh, material: THREE.Material = edge) => {
    object.add(new THREE.LineSegments(track(new THREE.EdgesGeometry(object.geometry, 30)), material));
    return object;
  };

  /** Colour each face by the way it looks, so a shape reads solid unlit */
  const paint = (geometry: THREE.BufferGeometry, [top, front, side]: Shade) => {
    const colors = [new THREE.Color(top), new THREE.Color(front), new THREE.Color(side)];
    const normals = geometry.getAttribute('normal');
    const attribute = new Float32Array(normals.count * 3);
    for (let n = 0; n < normals.count; n++) {
      const at = Math.abs(normals.getY(n)) > 0.7 ? 0 : Math.abs(normals.getZ(n)) > 0.7 ? 1 : 2;
      colors[at].toArray(attribute, n * 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(attribute, 3));
    return geometry;
  };
  const solid = track(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
  /** A solid block standing on `at` */
  const block = (
    size: [number, number, number],
    at: THREE.Vector3,
    shade: Shade,
    to: THREE.Object3D = scene,
    outline: THREE.Material = edge
  ) => {
    const object = edged(mesh(paint(new THREE.BoxGeometry(...size), shade), solid, to), outline);
    object.position.set(at.x, at.y + size[1] / 2, at.z);
    return object;
  };

  /** A floor grid that fades away at its edges */
  const grid = (centre: THREE.Vector3, halfX: number, halfZ: number, step: number) => {
    const color = new THREE.Color(tone.faint);
    const positions: number[] = [];
    const colors: number[] = [];
    const run = (a: THREE.Vector3, b: THREE.Vector3) => {
      for (let i = 0; i < 24; i++) {
        for (const t of [i / 24, (i + 1) / 24]) {
          const p = a.clone().lerp(b, t);
          const far = Math.hypot((p.x - centre.x) / halfX, (p.z - centre.z) / halfZ);
          positions.push(p.x, p.y, p.z);
          colors.push(color.r, color.g, color.b, 0.9 * (1 - ramp(far, 0.45, 1.08)));
        }
      }
    };
    for (let x = -Math.floor(halfX / step) * step; x <= halfX + 1e-6; x += step)
      run(centre.clone().add(v(x, 0, -halfZ)), centre.clone().add(v(x, 0, halfZ)));
    for (let z = -Math.floor(halfZ / step) * step; z <= halfZ + 1e-6; z += step)
      run(centre.clone().add(v(-halfX, 0, z)), centre.clone().add(v(halfX, 0, z)));
    const geometry = track(new THREE.BufferGeometry());
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
    const object = new THREE.LineSegments(
      geometry,
      track(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, toneMapped: false }))
    );
    scene.add(object);
  };

  // A soft pool on the floor: shadow on white, a glow on black
  const pool = track(softShadow());
  const shade = track(softShadow());
  if (tone.glow) {
    const image = shade.image as HTMLCanvasElement;
    const context = image.getContext('2d')!;
    context.globalCompositeOperation = 'source-in';
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, image.width, image.height);
  }
  const shadow = (width: number, depth: number, strength = 1) => {
    const material = track(
      new THREE.MeshBasicMaterial({
        map: tone.glow ? shade : pool,
        transparent: true,
        opacity: tone.glowAt * strength,
        depthWrite: false,
        toneMapped: false,
      })
    );
    const object = mesh(new THREE.PlaneGeometry(width, depth), material);
    object.rotation.x = -Math.PI / 2;
    object.position.y = 0.004;
    return object;
  };

  // ---- Light and the Z's pieces -------------------------------------------
  lightPale(scene);
  const material = (part: number) => {
    const skin = track(paleSkin());
    if (S_PIECE_SHADES[part] !== '#ffffff') skin.color.setHex(0x8d9097);
    return skin;
  };
  const outlineZ = stroke(0x6a6e76, 0.7);
  // `home` is where each sits in the whole Z
  const pieces = parts.map((source, part) => {
    const geometry = track(source.clone());
    geometry.computeBoundingBox();
    const home = geometry.boundingBox!.getCenter(new THREE.Vector3());
    geometry.translate(-home.x, -home.y, -home.z);
    const size = geometry.boundingBox!.getSize(new THREE.Vector3());
    const skin = material(part);
    const outline = track(new THREE.EdgesGeometry(geometry, 30));
    return {
      geometry,
      outline,
      home,
      size,
      make: (to: THREE.Object3D) => {
        const object = new THREE.Mesh(geometry, skin);
        object.add(new THREE.LineSegments(outline, outlineZ));
        to.add(object);
        return object;
      },
    };
  });
  /** The dashed outline of one piece: where it belongs */
  const ghost = (part: number, to: THREE.Object3D = scene, opacity = 1) => {
    const ghostMaterial = dashed(tone.ink, opacity);
    const object = new THREE.LineSegments(pieces[part].outline.clone(), ghostMaterial);
    track(object.geometry);
    object.computeLineDistances();
    to.add(object);
    return { object, material: ghostMaterial };
  };

  return { tone, flat, stroke, dashed, ink, faint, edge, lines, mesh, edged, block, grid, shadow, pieces, ghost };
}


// ==== Crane ==================================================================
// A gantry lifts the pieces off the stack and sets each into its place, from
// the bottom up
function crane(scene: THREE.Scene, track: Track): Drawing {
  const parts = createHeroObject().parts;
  parts.forEach(track);
  const kit = createKit(scene, parts, track);
  const TAKES = 5.6; // seconds to build
  const BASE = 0.24; // the Z stands this high
  const MID = 1.3 + BASE; // the Z's middle
  const BEAM = 4.5;
  const CARRY = 3.75; // pieces travel above the Z at this height
  const PAD = 2.65; // where the parts wait
  const LEFT = -1.85;
  const RIGHT = 4.2;
  const METAL: Shade = [0xd3d6dc, 0xa6aab2, 0x737780];
  const SLAB: Shade = [0x4b4e55, 0x303238, 0x222327];

  kit.grid(v(1.15, 0, 0), 3.35, 1.9, 0.42);
  kit.shadow(4.6, 2.2).position.set(0, 0.006, 0);
  kit.shadow(3, 2.6, 0.8).position.set(PAD, 0.007, 0);
  kit.block([3, BASE, 0.9], v(0, 0, 0), SLAB);
  kit.block([2.3, 0.07, 2.75], v(PAD, 0, 0), SLAB);

  // Two braced posts on footings, and the beam between them
  const steel = kit.stroke(0x8b9098, 0.9);
  for (const x of [LEFT, RIGHT]) {
    kit.block([0.66, 0.1, 0.66], v(x, 0, 0), SLAB);
    for (const side of [-0.14, 0.14]) kit.block([0.055, BEAM - 0.1, 0.055], v(x + side, 0.1, 0), METAL);
    const braces: THREE.Vector3[] = [];
    const step = (BEAM - 0.1) / 7;
    for (let i = 0; i < 7; i++) {
      const y = 0.1 + i * step;
      braces.push(v(x - 0.14, y, 0), v(x + 0.14, y, 0));
      braces.push(v(x + (i % 2 ? 0.14 : -0.14), y, 0), v(x + (i % 2 ? -0.14 : 0.14), y + step, 0));
    }
    kit.lines(braces, steel);
  }
  kit.block([RIGHT - LEFT + 0.7, 0.18, 0.34], v((LEFT + RIGHT) / 2, BEAM, 0), METAL);

  const trolley = new THREE.Group();
  scene.add(trolley);
  kit.block([0.5, 0.24, 0.5], v(0, 0, 0), METAL, trolley);
  for (const side of [-0.15, 0.15]) kit.block([0.1, 0.07, 0.56], v(side, 0.22, 0), SLAB, trolley);
  const hook = new THREE.Group();
  scene.add(hook);
  kit.block([0.36, 0.11, 0.2], v(0, 0, 0), METAL, hook);
  const cables = kit.lines(Array.from({ length: 6 }, () => v(0, 0, 0)), kit.stroke(kit.tone.ink, 0.85));
  const ends = cables.geometry.getAttribute('position') as THREE.BufferAttribute;

  const ORDER = [1, 4, 3, 2, 0]; // bottom bar, its stub, diagonal, stub, top bar
  const upright = new THREE.Quaternion();
  const lie = new THREE.Quaternion().setFromAxisAngle(v(1, 0, 0), -Math.PI / 2);
  // The long pieces wait end-on, side by side
  const yawed = (angle: number) => new THREE.Quaternion().setFromAxisAngle(v(0, 1, 0), angle).multiply(lie);
  const SLOTS: { x: number; z: number; turn: THREE.Quaternion }[] = [
    { x: 2.96, z: 0, turn: yawed(Math.PI / 2) }, // top bar
    { x: 1.76, z: 0, turn: yawed(Math.PI / 2) }, // bottom bar
    { x: 3.54, z: -0.55, turn: lie },
    { x: 2.36, z: 0, turn: yawed(0.994) }, // the diagonal, its length along the pad
    { x: 3.54, z: 0.55, turn: lie },
  ];
  const pieces = kit.pieces.map((piece, i) => {
    const mark = kit.ghost(i, scene, 0.6);
    mark.object.position.set(piece.home.x, piece.home.y + MID, 0);
    return { mesh: piece.make(scene), mark, slot: SLOTS[i], ...piece };
  });
  const depth = pieces[0].size.z;

  // Seen from [round, down], with next to no perspective, filling its canvas
  const fit = corners(v(LEFT - 0.45, 0, -0.9), v(RIGHT + 0.45, BEAM + 0.4, 0.9));
  const [round, down] = [0.42, 0.34];
  const from = v(Math.sin(round) * Math.cos(down), Math.sin(down), Math.cos(round) * Math.cos(down));
  const right = v(Math.cos(round), 0, -Math.sin(round));
  const above = from.clone().cross(right).normalize();
  const xs = fit.map((point) => point.dot(right));
  const ys = fit.map((point) => point.dot(above));
  const centre = right
    .clone()
    .multiplyScalar((Math.min(...xs) + Math.max(...xs)) / 2)
    .addScaledVector(above, (Math.min(...ys) + Math.max(...ys)) / 2);
  const halfX = (Math.max(...xs) - Math.min(...xs)) / 2;
  const halfY = (Math.max(...ys) - Math.min(...ys)) / 2;

  return {
    scene,
    view(lens, w, h) {
      const half = Math.max(halfY, (halfX * h) / w) * 1.02;
      const distance = half / Math.tan(THREE.MathUtils.degToRad(2));
      lens.fov = 4;
      lens.aspect = w / h;
      lens.near = distance - 30;
      lens.far = distance + 30;
      lens.clearViewOffset();
      lens.position.copy(from).multiplyScalar(distance).add(centre);
      lens.lookAt(centre);
      lens.updateProjectionMatrix();
    },
    update(time, elapsed) {
      const p = clamp01(elapsed / TAKES);
      let held: { x: number; y: number; half: number; wide: number } | null = null;
      ORDER.forEach((index, turn) => {
        const { mesh, mark, home, size, slot } = pieces[index];
        const k = clamp01((p - turn * 0.19) / 0.23);
        const rest = 0.07 + depth / 2;
        const rise = ramp(k, 0, 0.34);
        const across = ramp(k, 0.3, 0.72);
        const lower = ramp(k, 0.68, 1);
        mesh.position.set(lerp(slot.x, home.x, across), lerp(lerp(rest, CARRY, rise), home.y + MID, lower), lerp(slot.z, 0, across));
        mesh.quaternion.copy(slot.turn).slerp(upright, ramp(k, 0.08, 0.55));
        mark.material.opacity = 0.6 * (1 - ramp(k, 0.85, 1));
        if (k > 0 && k < 1) {
          mesh.rotation.z += 0.04 * Math.sin(time * 4.5) * (1 - lower) * rise;
          held = { x: mesh.position.x, y: mesh.position.y, half: lerp(depth / 2, size.y / 2, rise), wide: Math.min(size.x, 1.6) * 0.36 };
        }
      });
      // Between lifts, and when done, the hook waits high up
      const idle = { x: p >= 1 ? 2.1 + 0.6 * Math.sin(time * 0.6) : PAD, y: CARRY, half: 0, wide: 0 };
      const at = (held as typeof idle | null) ?? idle;
      const grip = at.y + at.half;
      const block = Math.min(BEAM - 0.55, grip + 0.32);
      trolley.position.set(at.x, BEAM - 0.3, 0);
      hook.position.set(at.x, block, 0);
      [
        [v(at.x - 0.13, BEAM - 0.3, 0), v(at.x - 0.13, block + 0.11, 0)],
        [v(at.x + 0.13, BEAM - 0.3, 0), v(at.x + 0.13, block + 0.11, 0)],
        [v(at.x, block, 0), v(at.x, grip, 0)],
      ].forEach(([a, b], i) => {
        ends.setXYZ(i * 2, a.x, a.y, a.z);
        ends.setXYZ(i * 2 + 1, b.x, b.y, b.z);
      });
      ends.needsUpdate = true;
    },
  };
}

// ==== Ring ===================================================================
// Dominoes set round a dial too big for the screen. One push, and the fall runs
// round them faster and faster; behind it they stand up again, so it never stops
function ring(scene: THREE.Scene, track: Track, reflections: THREE.Texture): Drawing {
  const COUNT = 68;
  const RADIUS = 3.4;
  const TALL = 0.64;
  const WIDE = 0.4;
  const THIN = 0.07;
  const FLAT = 1.27; // how far over a fallen one lies, radians
  const START = 1.3; // seconds before the push
  const TOP = 17; // dominoes a second, once under way
  const SPIN_UP = 3.2; // seconds to get there

  const glints = addZLights(scene);
  const skin = track(createZMaterial(reflections));
  Object.assign(skin, { transmission: 0, opacity: 1, transparent: false, side: THREE.FrontSide });
  const rim = track(new THREE.LineBasicMaterial({ color: 0x8d9096, transparent: true, opacity: 0.95, toneMapped: false }));
  const slab = track(new THREE.BoxGeometry(WIDE, TALL, THIN));
  const outline = track(new THREE.EdgesGeometry(slab));
  const flat = track(new THREE.PlaneGeometry(WIDE * 1.7, 0.38));
  const soft = track(softShadow());
  const shade = track(
    new THREE.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0.2, depthWrite: false, toneMapped: false })
  );
  const tiles = Array.from({ length: COUNT }, (_, i) => {
    // The first is at the near side, and the fall heads off round the left
    const angle = Math.PI / 2 + (i / COUNT) * Math.PI * 2;
    const tangent = v(-Math.sin(angle), 0, Math.cos(angle));
    const foot = v(Math.cos(angle) * RADIUS, 0, Math.sin(angle) * RADIUS);
    // It tips about its leading bottom edge
    const hinge = new THREE.Group();
    hinge.position.copy(foot).addScaledVector(tangent, THIN / 2);
    hinge.rotation.order = 'YXZ';
    hinge.rotation.y = -angle;
    scene.add(hinge);
    const tile = new THREE.Mesh(slab, skin);
    tile.add(new THREE.LineSegments(outline, rim));
    tile.position.set(0, TALL / 2, -THIN / 2);
    hinge.add(tile);
    const shadow = new THREE.Mesh(flat, shade);
    shadow.rotation.set(-Math.PI / 2, 0, -angle);
    shadow.position.set(foot.x, 0.004, foot.z);
    scene.add(shadow);
    return { hinge, shadow };
  });

  return {
    scene,
    glints,
    view(lens, w, h) {
      // Its middle sits on the right edge, so half of it is out of view
      const wide = w >= WIDE_CARD;
      const r = wide ? Math.min(w * 0.5, h * 0.72) : Math.min(w * 0.62, h * 0.3); // px
      aim(lens, {
        fov: 32,
        round: 0,
        down: 0.66,
        distance: (RADIUS * h) / (2 * Math.tan(THREE.MathUtils.degToRad(16)) * r),
        w,
        h,
        x: w,
        y: h * (wide ? 0.55 : 0.535),
      });
    },
    update(_time, elapsed) {
      // How many the fall has reached: from rest, gathering speed
      const u = Math.max(0, elapsed - START);
      const front = u < SPIN_UP ? (TOP * u * u) / (2 * SPIN_UP) : TOP * (u - SPIN_UP / 2);
      tiles.forEach(({ hinge, shadow }, i) => {
        const up = ramp(elapsed, 0.008 * i, 0.008 * i + 0.45);
        hinge.visible = shadow.visible = up > 0.001;
        hinge.scale.y = Math.max(0.001, up);
        // How long ago (in dominoes) the fall passed this one
        const since = front - i;
        const ago = since > 0 ? since % COUNT : 0;
        hinge.rotation.x = FLAT * ramp(ago, 0, 3.2) * (1 - ramp(ago, COUNT * 0.56, COUNT * 0.82));
      });
    },
  };
}

/** Draws the three onto the `canvas[data-approach]`s inside `root`. Returns the
 *  undo. Where WebGL isn't to be had, the pictures already there stay */
export function mountApproachScenes(root: HTMLElement): () => void {
  if (getGpuTier() === 'none') return () => {};
  const canvases = [...root.querySelectorAll<HTMLCanvasElement>('canvas[data-approach]')];
  if (!canvases.length) return () => {};
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch {
    return () => {};
  }
  renderer.setPixelRatio(1);
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const disposables: { dispose: () => void }[] = [];
  const track: Track = (item) => {
    disposables.push(item);
    return item;
  };
  // What the black glass reflects: the same dim studio as the areas'
  const studio = new THREE.Scene();
  addZLights(studio);
  const reflections = track(createZReflections(studio));
  reflections.update(renderer);

  const cards = canvases.map((canvas) => {
    const scene = new THREE.Scene();
    const index = Number(canvas.dataset.approach);
    const drawing = index === 0 ? road(scene, track) : index === 1 ? crane(scene, track) : ring(scene, track, reflections.texture);
    // A card's white fade, if it has one: up once the card is in place, which is
    // also when the background behind it has finished turning white
    const fade = canvas.parentElement?.querySelector<HTMLElement>('[data-fade]');
    return { canvas, context: canvas.getContext('2d')!, drawing, fade, started: 0 };
  });
  const pictures = canvases.map((canvas) => canvas.parentElement?.querySelector<HTMLElement>('img'));
  pictures.forEach((picture) => picture && (picture.style.opacity = '0'));

  const lens = new THREE.PerspectiveCamera(32, 1, 0.1, 400);
  let width = 0;
  let height = 0;

  const frame = () => {
    const now = performance.now() / 1000;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const hidden = root.style.opacity === '0';
    cards.forEach((card) => {
      const { canvas, context, drawing } = card;
      const rect = canvas.getBoundingClientRect();
      const off = (rect.left + rect.width / 2 - vw / 2) / vw;
      card.fade?.toggleAttribute('data-on', !hidden && rect.width > 0 && Math.abs(rect.left) < rect.width * 0.003);
      if (hidden || rect.bottom <= 0 || rect.top >= vh || Math.abs(off) >= 0.98 || !rect.width) {
        card.started = 0; // plays again next time round
        return;
      }
      if (!card.started && Math.abs(off) < 0.4) card.started = now;

      const ratio = Math.min(window.devicePixelRatio || 1, rect.width > 700 ? 1.5 : 2);
      const w = Math.round(rect.width * ratio);
      const h = Math.round(rect.height * ratio);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      // Keep one buffer as big as the biggest card, and draw into its corner
      if (w > width || h > height) {
        width = Math.max(width, w);
        height = Math.max(height, h);
        renderer.setSize(width, height, false);
      }
      renderer.setViewport(0, 0, w, h);
      drawing.view(lens, rect.width, rect.height);
      drawing.update(now, card.started ? now - card.started : 0);
      if (drawing.glints) moveZGlints(drawing.glints, now);
      renderer.render(drawing.scene, lens);
      context.clearRect(0, 0, w, h);
      context.drawImage(renderer.domElement, 0, height - h, w, h, 0, 0, w, h);
    });
  };

  const seen = new Set<Element>();
  let running = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => (entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)));
    if (seen.size > 0 === running) return;
    running = seen.size > 0;
    if (running) gsap.ticker.add(frame);
    else gsap.ticker.remove(frame);
  });
  canvases.forEach((canvas) => observer.observe(canvas));

  return () => {
    observer.disconnect();
    gsap.ticker.remove(frame);
    pictures.forEach((picture) => picture && (picture.style.opacity = ''));
    disposables.forEach((d) => d.dispose());
    renderer.dispose();
  };
}
