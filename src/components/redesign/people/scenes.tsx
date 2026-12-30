import { at, Box, Flat, line } from '../digital-products/iso';
import type { Scene, Spot } from './Stage';
import css from './people.module.css';

// The arrangements: one org chart that reshapes itself for the hero, and the
// same twelve people regrouping for each of People Strategy's six areas.

/** A place given on the floor plan (x down-right, y down-left) */
const xy = (x: number, y: number, more: Partial<Spot> = {}): Spot => ({ u: (x - y) / 2, v: (x + y) / 2, ...more });
const uv = (u: number, v: number, more: Partial<Spot> = {}): Spot => ({ u, v, ...more });
/** The floor plan position of a place given as seen on screen */
const plan = (u: number, v: number) => ({ x: v + u, y: v - u });

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (k: number) => k * k * (3 - 2 * k);
/** Goes there, waits, comes back: 0 → 1 → 0 once every `every` seconds */
const trip = (t: number, every: number, offset = 0) => {
  const c = (((t / every - offset) % 1) + 1) % 1;
  return smooth(clamp((c - .12) / .28)) * (1 - smooth(clamp((c - .84) / .14)));
};
const fan = (from: number, to: number[]) => to.map((b): [number, number] => [from, b]);

// ----------------------------------------------------------------- The hero

const leaves = [-88, -44, 0, 44, 88];
const ring = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

/** A hierarchy, then small teams, then everyone round one centre */
export const CHART: Scene[] = [
  {
    spots: () => [uv(0, -68, { dark: true }), uv(-66, 0), uv(0, 0), uv(66, 0), ...leaves.map((u) => uv(u, 68))],
    links: () => ({ id: 0, pairs: [...fan(0, [1, 2, 3]), ...fan(1, [4, 5]), ...fan(2, [6]), ...fan(3, [7, 8])] }),
  },
  {
    spots: () => [[0, -56], [-74, 30], [74, 30]].flatMap(([u, v]) => [
      uv(u, v - 26, { dark: true }), uv(u - 26, v + 18), uv(u + 26, v + 18),
    ]),
    links: () => ({ id: 1, pairs: [...fan(0, [1, 2, 3, 6]), ...fan(3, [4, 5]), ...fan(6, [7, 8])] }),
  },
  {
    spots: () => [uv(0, 0, { dark: true }), ...ring.map((a) => uv(Math.cos(a) * 92, Math.sin(a) * 74))],
    links: () => ({ id: 2, pairs: fan(0, [1, 2, 3, 4, 5, 6, 7, 8]) }),
    straight: true,
  },
];

// ------------------------------------------------------- Shared arrangements

/** Everyone turned to one goal, the leader at the point */
const toGoal: Scene = {
  spots: (t) => [
    [60, 0], [30, -22], [30, 22], [0, -44], [0, 0], [0, 44],
    [-30, -66], [-30, -22], [-30, 22], [-30, 66], [-60, -22], [-60, 22],
  ].map(([u, v], i) => uv(u - 30, v, { dark: i === 0, z: Math.max(0, Math.sin(t * 3 + u / 18)) * 5 })),
  props: <Goal />,
};

function Goal() {
  const { x, y } = plan(88, 0);
  const [px, py] = at(x, y, 56);
  return (
    <>
      <Flat x={x} y={y} hx={24} r={0} className={css.guide} />
      <g className={css.dark}><Box x={x} y={y} hx={7} h={56} r={0} /></g>
      <path className={css.wire} d={line([[px, py], [px, py - 42]])} />
      <path className={css.ink} d={line([[px, py - 42], [px + 34, py - 32], [px, py - 22]], true)} />
    </>
  );
}

// --------------------------------------------------------- People strategy

/** Twelve seats; the last four are outlined until new people walk into them */
const SEATS = [-52, 0, 52].flatMap((y) => [-78, -26, 26, 78].map((x) => ({ x, y })));
const HIRES: Record<number, { x: number; y: number }> = { 3: { x: 150, y: -52 }, 7: { x: 150, y: 0 }, 10: { x: 26, y: 140 }, 11: { x: 150, y: 52 } };
const workforce: Scene = {
  spots: (t) => SEATS.map(({ x, y }, i) => {
    const away = HIRES[i];
    if (!away) return xy(x, y);
    const k = trip(t, 6, Object.keys(HIRES).indexOf(String(i)) * .05);
    return xy(away.x + (x - away.x) * k, away.y + (y - away.y) * k, { dark: true });
  }),
  props: SEATS.map(({ x, y }) => <Flat key={`${x}${y}`} x={x} y={y} hx={19} r={0} className={css.guide} />),
};

/** Departments in their own lines, then teams with one of each, round the work */
const SILOS = [0, 1, 2].flatMap((s) => [0, 1, 2, 3].map((i) => ({ x: -66 + i * 44, y: -78 + s * 78 })));
const PODS = [[-68, -68], [68, -68], [-68, 68], [68, 68]];
const SEATED = [[-15, -15], [18, -8], [-8, 18]];
const regrouped = (t: number) => trip(t, 8);
const organisation: Scene = {
  spots: (t) => SILOS.map(({ x, y }, i) => {
    const silo = Math.floor(i / 4);
    const pod = i % 4;
    const k = regrouped(t);
    const [px, py] = PODS[pod];
    const [dx, dy] = SEATED[silo];
    return xy(x + (px + dx - x) * k, y + (py + dy - y) * k, { dark: silo === 0, grey: silo === 1, z: Math.sin(Math.PI * k) * 20 });
  }),
  props: (t) => {
    const k = regrouped(t);
    return (
      <>
        <g opacity={1 - k}>{[-78, 0, 78].map((y) => <Flat key={y} y={y} hx={88} hy={24} r={0} className={css.guide} />)}</g>
        <g opacity={k}>{PODS.map(([x, y]) => <Flat key={`${x}${y}`} x={x} y={y} hx={42} r={0} className={css.guide} />)}</g>
      </>
    );
  },
};

/** Three practice tables: each person in turn adds a piece to what they build */
const TABLES = [[0, -66], [-92, 34], [92, 34]];
const AROUND = [[-27, -21], [27, -21], [27, 21], [-27, 21]];
/** Where each piece ends up on a table: two side by side, one on them, one on top */
const BUILT = [[-8, 0, 22], [8, 0, 22], [0, 0, 32], [0, 0, 42]];
/** Seconds into a table's round, each table starting a little after the last */
const round = (t: number, table: number) => (((t - table * .5) % 7) + 7) % 7;
/** How far person `i` has got with their piece, 0 to 1 */
const placed = (t: number, table: number, i: number) => clamp((round(t, table) - .5 - i * 1.1) / .8);

const development: Scene = {
  spots: (t) => TABLES.flatMap(([u, v], table) => AROUND.map(([du, dv], i) =>
    uv(u + du, v + dv, { dark: i === 3, z: Math.sin(Math.PI * clamp(placed(t, table, i) * 2)) * 8 }))),
  props: TABLES.map(([u, v]) => <Flat key={`${u}${v}`} {...plan(u, v)} hx={46} r={0} className={css.guide} />),
  solid: {
    // Those on the far side of their own table stand behind it
    behind: (x, y) => {
      const u = (x - y) / 2;
      const v = (x + y) / 2;
      const [, near] = TABLES.reduce((a, b) => (Math.hypot(b[0] - u, b[1] - v) < Math.hypot(a[0] - u, a[1] - v) ? b : a));
      return v < near;
    },
    node: TABLES.map(([u, v]) => <Box key={`${u}${v}`} {...plan(u, v)} hx={19} h={22} r={0} />),
  },
  over: (t) => TABLES.map(([u, v], table) => (
    <g key={`${u}${v}`} opacity={clamp((6.8 - round(t, table)) / .4)}>
      {BUILT.map(([du, dv, z], i) => {
        const k = smooth(placed(t, table, i));
        if (!k) return null;
        // Carried from their hands to its place in the build
        const from = plan(u + AROUND[i][0] * .7, v + AROUND[i][1] * .7);
        const to = plan(u + du, v + dv);
        return (
          <g key={i} className={i === 3 ? css.dark : undefined}>
            <Box x={from.x + (to.x - from.x) * k} y={from.y + (to.y - from.y) * k} z={26 + (z - 26) * k + Math.sin(Math.PI * k) * 26} hx={6.5} h={10} r={0} />
          </g>
        );
      })}
    </g>
  )),
  still: 5.8,
};

/** Two lines walk through one doorway, and come out the other side changed */
const transformation: Scene = {
  spots: (t) => Array.from({ length: 12 }, (_, i) => {
    const lane = i % 2;
    const x = ((Math.floor(i / 2) * 56 + lane * 28 + t * 22) % 336) - 168;
    return xy(x, lane ? 23 : -23, {
      dark: x > 0,
      z: Math.abs(Math.sin(t * 5 + i)) * 3,
      o: clamp(Math.min(x + 168, 168 - x) / 34),
    });
  }),
  props: [-23, 23].map((y) => <path key={y} className={css.guide} d={line([at(-175, y), at(175, y)])} />),
  solid: {
    behind: (x) => x < 0,
    node: (
      <g className={css.dark}>
        <Box y={-54} hx={9} h={66} r={0} />
        <Box y={54} hx={9} h={66} r={0} />
        <Box z={66} hx={9} hy={63} h={13} r={0} />
      </g>
    ),
  },
};

/** The HR team behind its desk, sending each person what they need */
const DESK = [-48, 0, 48];
const PEOPLE = [0, 52, 104].flatMap((x) => DESK.map((y) => ({ x, y })));
/** How far the sheet for person `i` has got, 0 to 1 */
const sent = (t: number, i: number) => clamp(((t % 10) - .6 - i * .6) / 1);
const hr: Scene = {
  spots: (t) => [
    ...DESK.map((y, i) => xy(-106, y, { dark: true, z: Math.max(0, Math.sin(t * 3 - i)) * 3 })),
    ...PEOPLE.map(({ x, y }) => xy(x, y)),
  ],
  solid: { behind: (x) => x < -60, node: <Box x={-68} hx={15} hy={76} h={24} r={0} /> },
  over: (t) => PEOPLE.map(({ x, y }, i) => {
    const k = sent(t, i);
    if (!k) return null;
    const e = smooth(k);
    return <Box key={i} x={-106 + (x + 106) * e} y={y} z={50 + Math.sin(Math.PI * e) * 46} hx={8} hy={11} h={3} r={0} />;
  }),
  still: 7,
};

/** The arrangements for People Strategy, in the order its areas are listed */
export const TEAM: Scene[] = [toGoal, workforce, organisation, development, transformation, hr];

// ----------------------------------------------------- Leadership development
// Six people, one simple move for each area.

const SIX = [0, 1, 2, 3, 4, 5];
const across = (i: number) => -75 + i * 30;

/** Each in turn steps out of the line to make the call */
const deciding: Scene = {
  spots: (t) => SIX.map((i) => {
    const k = smooth(clamp(1.6 - Math.abs(((t / 1.5) % 6) - i - .5) * 2.4));
    return uv(across(i), k * 44 - 12, { dark: k > .5 });
  }),
  still: 3.75,
};

/** Behind one leader, everyone turns to a new heading */
const ARROW = [[30, 0], [0, -26], [0, 26], [-30, -52], [-30, 0], [-30, 52]];
const HEADINGS = [0, -.6, .15, .7];
const heading: Scene = {
  spots: (t) => {
    const n = Math.floor(t / 3);
    const from = HEADINGS[(n + 3) % 4];
    const a = from + (HEADINGS[n % 4] - from) * smooth(clamp(t - n * 3));
    return ARROW.map(([along, side], i) => uv(
      along * Math.cos(a) - side * Math.sin(a),
      along * Math.sin(a) + side * Math.cos(a),
      { dark: i === 0 },
    ));
  },
};

/** A manager and the team, talking both ways */
const team: Scene = {
  spots: () => [uv(0, 40, { dark: true }), uv(-72, 2), uv(-44, -38), uv(0, -54), uv(44, -38), uv(72, 2)],
  links: () => ({ id: 0, pairs: fan(0, [1, 2, 3, 4, 5]) }),
  straight: true,
};

/** Everyone is brought up to the same standard */
const SHORT = [22, 8, 32, 12, 26, 6];
const FULL = 44;
const reached = (t: number, i: number) => smooth(clamp((t % 6) - .6 - i * .25)) * (1 - smooth(clamp(((t % 6) - 5.2) / .7)));
const rise = (t: number, i: number) => SHORT[i] + (FULL - SHORT[i]) * reached(t, i);
const standard: Scene = {
  spots: (t) => SIX.map((i) => uv(across(i), 16, { z: rise(t, i), dark: reached(t, i) > .95 })),
  props: (t) => (
    <>
      <path className={css.guide} d={line([at(16 - 90, 16 + 90, FULL), at(16 + 90, 16 - 90, FULL)])} />
      {SIX.map((i) => <Box key={i} {...plan(across(i), 16)} hx={10} h={rise(t, i)} r={0} />)}
    </>
  ),
  still: 4.5,
};

/** Three pairs, one coaching the other */
const coached: Scene = {
  spots: (t) => [-62, 0, 62].flatMap((u, i) => [
    uv(u - 11, -6, { dark: true }),
    uv(u + 11, 6, { z: Math.max(0, Math.sin(t * 2.4 - i * 1.4)) * 8 }),
  ]),
};

/** The one in front moves on, and the next steps up */
const next: Scene = {
  spots: (t) => {
    const n = Math.floor(t / 2.4);
    const k = smooth(clamp((t - n * 2.4 - 1.5) / .8));
    return SIX.map((i) => {
      const from = (((i - n) % 6) + 6) % 6;
      const to = (from + 5) % 6;
      const slot = from + (to - from) * k;
      const now = k < .5 ? from : to;
      // The one leaving the front walks round, clear of the line
      const aside = from === 0 ? Math.sin(Math.PI * k) * 46 : 0;
      return uv(65 - slot * 26 - aside * .5, 34 - slot * 16 + aside, { dark: now === 0, grey: now === 1 });
    });
  },
};

/** The arrangements for Leadership Development, in the order its areas are listed */
export const LEADERS: Scene[] = [deciding, heading, team, standard, coached, next];
