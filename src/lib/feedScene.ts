import * as THREE from 'three';
import { S_HEIGHT } from '@/lib/heroObject';
import { softShadow } from '@/lib/zParts';

// ---------------------------------------------------------------------------
// feedScene
// Neo Marketing's opening: tilted columns of posts that keep scrolling. One
// post leaves its column, comes forward, and the Z steps out of it.
// ---------------------------------------------------------------------------

const U = S_HEIGHT; // the Z's height: everything here is sized from it
const CARD = { w: 0.64 * U, h: 0.8 * U };
const STEP = CARD.h + 0.07 * U;
const PER_COLUMN = 6;
const HERO = { w: 1.16 * U, h: 1.45 * U };
/** How fast each column runs, up or down (a second) */
const SPEEDS = [-0.11, 0.14, -0.13, 0.12].map((speed) => speed * U);
/** The column the post is lifted out of */
const FROM = 1;
/** Seconds: when it leaves the column, and when the Z leaves it */
const LIFT = [1.35, 2.25];
const OUT = [2.05, 2.85];

const smooth = (t: number) => t * t * (3 - 2 * t);
const span = (at: number, [from, to]: number[]) => smooth(Math.min(1, Math.max(0, (at - from) / (to - from))));
const arrive = (at: number, from: number, to: number) => 1 - (1 - Math.min(1, Math.max(0, (at - from) / (to - from)))) ** 3;

/** A wall card's picture, with room round it for its edges to soften into */
const SOFT = { w: 256, h: 320, pad: 28 };
/** Steps from sharp to fully soft */
const BLURS = 3;
/** How faint the wall ends up */
const FAINT = 0.34;

/** Where the wall fades to nothing on screen, each side as [gone, solid], from
 *  -1 (left, bottom) to 1. Wide, the left side stays clear for the words;
 *  on a phone the lower half does */
const EDGES = {
  wide: { left: [-0.3, 0.12], right: [1, 0.66], bottom: [-0.98, -0.5], top: [0.94, 0.56] },
  narrow: { left: [-1, -0.6], right: [1, 0.6], bottom: [-0.4, -0.05], top: [0.92, 0.66] },
};

/** Box-blurs premultiplied RGBA in place, along rows then columns. Done by
 *  hand: canvas filters aren't in every browser */
function soften(data: Float32Array, width: number, height: number, radius: number) {
  const line = new Float32Array(Math.max(width, height) * 4);
  const run = (count: number, length: number, start: (i: number) => number, stride: number) => {
    for (let i = 0; i < count; i++) {
      const from = start(i);
      for (let k = 0; k < length * 4; k++) line[k] = data[from + Math.floor(k / 4) * stride + (k % 4)];
      for (let c = 0; c < 4; c++) {
        let sum = 0;
        for (let x = 0; x <= radius && x < length; x++) sum += line[x * 4 + c];
        for (let x = 0; x < length; x++) {
          data[from + x * stride + c] = sum / (2 * radius + 1);
          if (x + radius + 1 < length) sum += line[(x + radius + 1) * 4 + c];
          if (x - radius >= 0) sum -= line[(x - radius) * 4 + c];
        }
      }
    }
  };
  run(height, width, (y) => y * width * 4, 4);
  run(width, height, (x) => x * 4, width * 4);
}

const TYPE = '"Frama", "PP Frama", sans-serif';
const TONES = {
  white: { face: '#eef0f2', ink: '#0c0d0f' },
  grey: { face: '#888c93', ink: '#0c0d0f' },
  black: { face: '#1b1c20', ink: '#f4f5f7' },
};
/** A post for every place on the wall, so none repeats. Each figure is drawn in
 *  square blocks: `#` solid, `+` faint. Four columns of six, top of the list
 *  first, with the page's own services spread between them */
const POSTS: [string, string[]][] = [
  ['AI', ['#+++#', '++#++', '+###+', '++#++', '#+++#']],
  ['Hooks', ['..##.', '...#.', '...#.', '#..#.', '.##..']],
  ['Reels', ['#....', '###..', '#####', '###..', '#....']],
  ['Offers', ['####.', '#+###', '#####', '####.', '.##..']],
  ['Reach', ['#####', '.....', '.###.', '.....', '..#..']],
  ['Launch', ['..#..', '.###.', '.#+#.', '.###.', '#.+.#']],

  ['Performance', ['....#', '...+#', '..#+#', '.+#+#', '#+#+#']],
  ['Stories', ['#.#.#', '.....', '+###+', '+###+', '+###+']],
  ['Audience', ['#.#.#', '.....', '+.#.+', '.....', '#.#.#']],
  ['Search', ['.###.', '.#+#.', '.###.', '....#', '.....']],
  ['Trends', ['.####', '...##', '..#.#', '.#...', '#....']],
  ['Shorts', ['.###.', '.#+#.', '.#+#.', '.#+#.', '.###.']],

  ['Creators', ['.###.', '.###.', '.....', '#####', '#####']],
  ['Paid media', ['...##', '.####', '#####', '.####', '.#.##']],
  ['Testing', ['##.++', '##.++', '.....', '++.##', '++.##']],
  ['Feed', ['#####', '.....', '##+++', '.....', '#####']],
  ['Results', ['....#', '...##', '#.##.', '###..', '.#...']],
  ['Ideas', ['.###.', '#+++#', '.###.', '..#..', '..+..']],

  ['Social', ['+++..', '+++..', '++###', '..###', '..###']],
  ['Community', ['..#..', '..#..', '#...#', '#.#.#', '..#..']],
  ['Content', ['#####', '#+++#', '#+++#', '#####', '##.##']],
  ['Rhythm', ['..#..', '..#.#', '#.#.#', '#####', '#####']],
  ['Casting', ['##.##', '#...#', '..#..', '#...#', '##.##']],
  ['Replies', ['#####', '#+++#', '#####', '.##..', '.#...']],
];

export function createFeedWall(
  root: THREE.Group,
  track: <T extends { dispose: () => void }>(item: T) => T
) {
  const logo = new Image();
  const faces: (() => void)[] = [];

  /** A face drawn on a canvas, redrawn once the type and logo are in */
  const face = (width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const texture = track(new THREE.CanvasTexture(canvas));
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    const redraw = () => {
      ctx.globalAlpha = 1;
      draw(ctx);
      texture.needsUpdate = true;
    };
    faces.push(redraw);
    redraw();
    return track(new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  };

  const mark = (ctx: CanvasRenderingContext2D, ink: string, x: number, y: number, width: number) => {
    if (!logo.complete || !logo.naturalWidth) return;
    const height = Math.ceil((width * logo.naturalHeight) / logo.naturalWidth);
    const stamp = document.createElement('canvas');
    stamp.width = width;
    stamp.height = height;
    const c = stamp.getContext('2d')!;
    c.drawImage(logo, 0, 0, width, height);
    c.globalCompositeOperation = 'source-in';
    c.fillStyle = ink;
    c.fillRect(0, 0, width, height);
    ctx.drawImage(stamp, x, y - height / 2);
  };
  const title = (ctx: CanvasRenderingContext2D, text: string, ink: string, y: number, size: number) => {
    ctx.fillStyle = ink;
    ctx.textBaseline = 'alphabetic';
    ctx.font = `400 ${size}px ${TYPE}`;
    const fit = size * Math.min(1, (512 - 80) / ctx.measureText(text).width);
    ctx.font = `400 ${fit}px ${TYPE}`;
    ctx.fillText(text, 40, y);
  };

  // Fades the wall by where it lands on screen, so no card ends on a hard edge.
  // The post that comes forward isn't part of the wall, so it stays solid
  const edges = {
    edgeLeft: { value: new THREE.Vector2() },
    edgeRight: { value: new THREE.Vector2() },
    edgeBottom: { value: new THREE.Vector2() },
    edgeTop: { value: new THREE.Vector2() },
  };
  const feather: THREE.Material['onBeforeCompile'] = (shader) => {
    Object.assign(shader.uniforms, edges);
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'varying vec4 vScreen;\nvoid main() {')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvScreen = gl_Position;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        'void main() {',
        'varying vec4 vScreen;\nuniform vec2 edgeLeft, edgeRight, edgeBottom, edgeTop;\nvoid main() {'
      )
      .replace(
        '#include <opaque_fragment>',
        `#include <opaque_fragment>
        vec2 at = vScreen.xy / vScreen.w;
        gl_FragColor.a *= smoothstep(edgeLeft.x, edgeLeft.y, at.x) * (1.0 - smoothstep(edgeRight.y, edgeRight.x, at.x))
          * smoothstep(edgeBottom.x, edgeBottom.y, at.y) * (1.0 - smoothstep(edgeTop.y, edgeTop.x, at.y));`
      );
  };

  /** A card for the wall: the same picture, sharp through to soft */
  const softCard = (draw: (ctx: CanvasRenderingContext2D) => void) => {
    const width = SOFT.w + SOFT.pad * 2;
    const height = SOFT.h + SOFT.pad * 2;
    const half = { w: width / 2, h: height / 2 };
    const levels = Array.from({ length: BLURS + 1 }, (_, level) => {
      const canvas = document.createElement('canvas');
      canvas.width = level ? half.w : width;
      canvas.height = level ? half.h : height;
      const ctx = canvas.getContext('2d', { willReadFrequently: level > 0 })!;
      const texture = track(new THREE.CanvasTexture(canvas));
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      return { ctx, texture };
    });
    const redraw = () => {
      const sharp = levels[0].ctx;
      sharp.setTransform(1, 0, 0, 1, 0, 0);
      sharp.clearRect(0, 0, width, height);
      sharp.setTransform(SOFT.w / 512, 0, 0, SOFT.h / 640, SOFT.pad, SOFT.pad);
      sharp.globalAlpha = 1;
      draw(sharp);
      const small = levels[1].ctx;
      small.clearRect(0, 0, half.w, half.h);
      small.drawImage(sharp.canvas, 0, 0, half.w, half.h);
      const source = small.getImageData(0, 0, half.w, half.h).data;
      const work = Float32Array.from(source, (value, k) => (k % 4 === 3 ? value : (value * source[k - (k % 4) + 3]) / 255));
      for (let level = 1; level <= BLURS; level++) {
        soften(work, half.w, half.h, 2);
        const image = levels[level].ctx.createImageData(half.w, half.h);
        for (let k = 0; k < work.length; k += 4) {
          const alpha = work[k + 3];
          for (let c = 0; c < 3; c++) image.data[k + c] = alpha ? (work[k + c] * 255) / alpha : 0;
          image.data[k + 3] = alpha;
        }
        levels[level].ctx.putImageData(image, 0, 0);
      }
      levels.forEach(({ texture }) => (texture.needsUpdate = true));
    };
    faces.push(redraw);
    const material = track(
      new THREE.MeshBasicMaterial({ map: levels[0].texture, transparent: true, depthWrite: false, toneMapped: false })
    );
    material.onBeforeCompile = feather;
    return { material, maps: levels.map(({ texture }) => texture) };
  };

  // A name line, a figure in blocks, the name. The shade steps along both ways,
  // so no two neighbours match
  const posts = POSTS.map(([name, figure], i) => {
    const column = Math.floor(i / PER_COLUMN);
    const tone = [TONES.black, TONES.white, TONES.grey][(column + (i % PER_COLUMN)) % 3];
    return softCard((ctx) => {
      ctx.fillStyle = tone.face;
      ctx.fillRect(0, 0, 512, 640);
      ctx.fillStyle = tone.ink;
      ctx.fillRect(40, 40, 40, 40);
      mark(ctx, tone.ink, 96, 60, 150);
      figure.forEach((row, y) =>
        [...row].forEach((block, x) => {
          if (block === '.') return;
          ctx.globalAlpha = block === '#' ? 1 : 0.3;
          ctx.fillRect(106 + x * 62, 138 + y * 62, 52, 52);
        })
      );
      ctx.globalAlpha = 1;
      title(ctx, name, tone.ink, 584, 92);
    });
  });
  // ...and the one that comes forward: pale, so the black Z stands out on it
  const pale = face(512, 640, (ctx) => {
    const light = ctx.createRadialGradient(256, 180, 0, 256, 180, 520);
    light.addColorStop(0, '#ffffff');
    light.addColorStop(1, '#d6d9de');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 512, 640);
    ctx.fillStyle = '#0c0d0f';
    ctx.fillRect(36, 36, 34, 34);
    mark(ctx, '#0c0d0f', 86, 53, 126);
    title(ctx, 'Neo Marketing', '#0c0d0f', 600, 50);
  });

  // Drawn once, when the logo and type are in
  let gone = false;
  const ready = [
    new Promise((done) => {
      logo.onload = logo.onerror = done;
      logo.src = '/images/gems.svg';
    }),
    document.fonts?.load(`400 100px ${TYPE}`),
  ];
  Promise.allSettled(ready).then(() => {
    if (!gone) faces.forEach((redraw) => redraw());
  });

  const side = track(new THREE.MeshBasicMaterial({ color: 0x55585f, toneMapped: false }));
  const boxes = (w: number, h: number, depth: number) => track(new THREE.BoxGeometry(w, h, depth));
  const card = (geometry: THREE.BoxGeometry, front: THREE.Material) =>
    new THREE.Mesh(geometry, [side, side, side, side, front, side]);

  const wall = new THREE.Group();
  wall.position.set(0.1 * U, 0, -0.95 * U);
  wall.rotation.set(0.13, -0.4, 0.085);
  root.add(wall);
  const small = track(
    new THREE.PlaneGeometry((CARD.w * (SOFT.w + SOFT.pad * 2)) / SOFT.w, (CARD.h * (SOFT.h + SOFT.pad * 2)) / SOFT.h)
  );
  const columns = SPEEDS.map((_, column) =>
    Array.from({ length: PER_COLUMN }, (_, row) => {
      const mesh = new THREE.Mesh(small, posts[column * PER_COLUMN + row].material);
      mesh.position.x = (column - 1.5) * (CARD.w + 0.07 * U);
      wall.add(mesh);
      return mesh;
    })
  );

  const hero = card(boxes(HERO.w, HERO.h, 0.06 * U), pale);
  root.add(hero);
  const shade = track(new THREE.MeshBasicMaterial({ map: track(softShadow()), transparent: true, toneMapped: false }));
  const shadow = new THREE.Mesh(track(new THREE.PlaneGeometry(1.15 * U, 0.95 * U)), shade);
  shadow.position.set(0.05 * U, -0.05 * U, 0.033 * U);
  hero.add(shadow);

  const home = new THREE.Vector3();
  const front = new THREE.Vector3(0, 0, 0);
  const turned = new THREE.Quaternion();
  const facing = new THREE.Quaternion();
  const euler = new THREE.Euler();
  const spot = new THREE.Vector3();
  const total = PER_COLUMN * STEP;
  const lean = { x: 0, y: 0 };

  return {
    /** `elapsed` since the opening began; `scrolled` 0-1 past it; `aside` how
     *  far right the post comes to rest; `look` where the cursor is from it,
     *  -1 to 1 each way (null without one); `narrow` on a phone's shape.
     *  Puts the Z on that post */
    update(
      elapsed: number,
      scrolled: number,
      time: number,
      look: { x: number; y: number } | null,
      aside: number,
      z: THREE.Object3D,
      narrow: boolean
    ) {
      front.x = aside;
      const fade = EDGES[narrow ? 'narrow' : 'wide'];
      edges.edgeLeft.value.fromArray(fade.left);
      edges.edgeRight.value.fromArray(fade.right);
      edges.edgeBottom.value.fromArray(fade.bottom);
      edges.edgeTop.value.fromArray(fade.top);
      // Eased, so the post turns after the cursor rather than snapping to it
      lean.x += ((look?.x ?? 0) - lean.x) * 0.08;
      lean.y += ((look?.y ?? 0) - lean.y) * 0.08;
      const run = elapsed - LIFT[0] + scrolled * 6;
      const lifted = span(elapsed, LIFT);
      // Each column runs in from off the screen, the way it travels
      const entry = SPEEDS.map((speed, i) => -Math.sign(speed) * (1 - arrive(elapsed, i * 0.1, 1.15 + i * 0.1)) * 6 * U);
      columns.forEach((cards, i) => {
        cards.forEach((mesh, row) => {
          const y = row * STEP + run * SPEEDS[i] + total / 2;
          mesh.position.y = ((y % total) + total) % total - total / 2 + entry[i];
        });
      });
      // The wall goes soft and faint as the one post takes over
      posts.forEach(({ material, maps }) => {
        material.map = maps[Math.round(lifted * BLURS)];
        material.opacity = THREE.MathUtils.lerp(1, FAINT, lifted);
      });

      wall.updateMatrix();
      home.copy(columns[FROM][0].position);
      home.y = Math.min(0, run * SPEEDS[FROM]) + entry[FROM];
      home.z = 0.03 * U;
      home.applyMatrix4(wall.matrix);
      hero.position.lerpVectors(home, front, lifted);
      hero.position.y += 0.02 * U * Math.sin(1.1 * time) * lifted;
      // It only turns to face the cursor: it stays where it is. Alone, it sways
      const sway = look ? 0 : 0.05 * Math.sin(0.5 * time);
      facing.setFromEuler(euler.set(0.14 * lean.y, 0.24 * lean.x + sway, 0));
      hero.quaternion.copy(turned.copy(wall.quaternion).slerp(facing, lifted));
      // Post-sized in the column, full-sized once forward
      hero.scale.set(
        THREE.MathUtils.lerp(CARD.w / HERO.w, 1, lifted),
        THREE.MathUtils.lerp(CARD.h / HERO.h, 1, lifted),
        1
      );

      const out = span(elapsed, OUT);
      shade.opacity = 0.34 * out;
      spot.set(0, 0.03 * U, 0.04 * U + 0.3 * U * out).applyQuaternion(hero.quaternion);
      z.position.copy(hero.position).add(spot);
      z.quaternion.copy(hero.quaternion);
      z.rotateY(0.08 * out * Math.sin(0.6 * time));
      z.scale.setScalar(0.66);
      z.visible = out > 0;
    },
    dispose: () => {
      gone = true;
    },
  };
}
