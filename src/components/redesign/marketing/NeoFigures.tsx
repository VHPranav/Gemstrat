import { at, Box, Flat, line, n, OnPlan } from '@/components/redesign/digital-products/iso';
import { delay, OnFace, Part } from './BentoFigures';
import css from './bento.module.css';

// The 3D figures on the Neo Marketing page's bento tiles: a feed taken apart
// into posts, a creator's microphone, a target hit, a community round one
// conversation, and a chip lifted off its board.

const HEART = 'M 0 7 C -10 0 -11 -8 -5.5 -9 C -2.5 -9.5 -.5 -7 0 -5 C .5 -7 2.5 -9.5 5.5 -9 C 11 -8 10 0 0 7 Z';

/** A small figure: a round body and a head */
function Person({ x, y }: { x: number; y: number }) {
  const [cx, cy] = at(x, y, 31);
  return (
    <>
      <Box x={x} y={y} hx={10} h={20} r={10} />
      <circle className={css.head} cx={n(cx)} cy={n(cy)} r="8.5" />
    </>
  );
}

// --------------------------------------------------------------- Social media

/** Three posts from one feed, lifted apart; the newest is in black, and liked */
export function Feed() {
  const corners = [[-70, 70], [70, 70], [70, -70]] as const;
  return (
    <svg viewBox="182 -34 256 326">
      <path className={css.guide} d={corners.map(([x, y]) => line([at(x, y, 7), at(x, y, 140)])).join(' ')} />
      {[0, 66, 132].map((z, i) => (
        <g key={z} className={i === 1 ? css.floatA : i === 2 ? css.floatB : undefined}>
          <Part d={i * 160}>
            <g className={i === 2 ? css.solid : undefined}>
              <Box z={z} hx={70} h={7} r={12} />
            </g>
            <OnPlan z={z + 7}>
              <circle className={i === 2 ? css.paper : css.wire} cx="-47" cy="-47" r="10" />
              <rect className={i === 2 ? css.paper : css.wire} x="-31" y="-51" width="52" height="7" rx="3.5" />
              <rect className={i === 2 ? css.paper : css.wire} x="-56" y="-29" width="112" height="58" rx="6" />
              {i === 2 && <path className={css.black} d="M -44 19 L -16 -8 L 2 9 L 16 -2 L 44 19 Z" />}
              <rect className={i === 2 ? css.dim : css.wire} x="-28" y="41" width="78" height="7" rx="3.5" />
              <path className={i === 2 ? css.paper : css.wire} d={HEART} transform="translate(-46 45)" />
            </OnPlan>
          </Part>
        </g>
      ))}
      {/* Likes floating off the newest post */}
      {[[258, 46], [338, 22], [388, 62]].map(([x, y], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${1.25 - i * .2})`}>
          <path className={`${css.ink} ${css.like}`} style={delay(i * 800)} d={HEART} />
        </g>
      ))}
    </svg>
  );
}

// ------------------------------------------------------ Influencer & creator

// The capsule is one smooth pill, 68 wide, from y 38 to 176
const CAPSULE = 'M 276 72 A 34 34 0 0 1 344 72 L 344 142 A 34 34 0 0 1 276 142 Z';

/** A creator's microphone, on air, with what comes back to it */
export function Mic() {
  return (
    <svg viewBox="150 30 320 222">
      <defs>
        <linearGradient id="mic-steel" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#8a8a8a" />
          <stop offset=".34" stopColor="#f6f6f6" />
          <stop offset=".68" stopColor="#c4c4c4" />
          <stop offset="1" stopColor="#6c6c6c" />
        </linearGradient>
        <clipPath id="mic-capsule">
          <path d={CAPSULE} />
        </clipPath>
      </defs>

      {/* Sound going out to either side */}
      {[-1, 1].map((side) =>
        [0, 1, 2].map((i) => (
          <path
            key={`${side}${i}`}
            className={`${css.wire} ${css.wave}`}
            style={delay(i * 260)}
            d={`M ${310 + side * (62 + i * 14)} ${84 - i * 9} Q ${310 + side * (74 + i * 17)} 102 ${310 + side * (62 + i * 14)} ${120 + i * 9}`}
          />
        )),
      )}

      {/* Base, stem and the holder, all joined */}
      <Part d={0}>
        <path className={css.steel} d="M 260 216 L 260 224 A 50 19 0 0 0 360 224 L 360 216 Z" />
        <ellipse className={css.black} cx="310" cy="216" rx="50" ry="19" />
        <path className={css.steel} d="M 303 186 L 303 216 A 7 3 0 0 0 317 216 L 317 186 Z" />
        <path className={css.rod} d="M 264 112 L 264 142 A 46 46 0 0 0 356 142 L 356 112" />
      </Part>

      <Part d={180}>
        <path className={css.steel} d={CAPSULE} />
        <g clipPath="url(#mic-capsule)">
          {[56, 69, 82, 95, 108].map((y) => (
            <path key={y} className={css.mesh} d={`M 276 ${y} Q 310 ${y + 12} 344 ${y}`} />
          ))}
          {[-24, -12, 0, 12, 24].map((dx) => (
            <path key={dx} className={css.mesh} d={`M 310 38 C ${310 + dx} 46 ${310 + dx} 70 ${310 + dx} 124`} />
          ))}
          <path className={css.collar} d="M 274 122 Q 310 136 346 122 L 346 134 Q 310 148 274 134 Z" />
        </g>
        <path className={css.wire} d={CAPSULE} />
        <circle className={`${css.paper} ${css.lamp}`} cx="310" cy="157" r="4.5" />
        {/* The pins it swings on */}
        {[-1, 1].map((side) => (
          <g key={side}>
            <path className={css.rod} d={`M ${310 + side * 34} 112 L ${310 + side * 46} 112`} />
            <circle className={css.knob} cx={310 + side * 46} cy="112" r="8" />
          </g>
        ))}
      </Part>

      {/* A clip being played, and a like for it */}
      <g className={css.floatB}>
        <Part d={420}>
          <Box x={52} y={-78} z={16} hx={25} hy={25} h={7} r={7} />
          <OnPlan x={52} y={-78} z={23}>
            <path className={css.ink} d="M -8 -10 L 11 0 L -8 10 Z" transform="rotate(-45)" />
          </OnPlan>
        </Part>
      </g>
      <g className={css.floatA}>
        <Part d={560}>
          <Box x={-78} y={52} z={2} hx={25} hy={25} h={7} r={7} />
          <OnPlan x={-78} y={52} z={9}>
            <path className={css.ink} d={HEART} transform="rotate(-45) scale(1.3)" />
          </OnPlan>
        </Part>
      </g>
    </svg>
  );
}

// ------------------------------------------------------ Performance marketing

// The board faces down-left; its middle is at (318, 118)
const FACE = 'matrix(0.866 0.5 0 1 318 118)';
// Where the three land on it: the offer and hook close, the page dead on
const HITS = [
  { u: -34, v: -28, best: false },
  { u: 26, v: 30, best: false },
  { u: 0, v: 0, best: true },
];
const LENGTH = 86;

/** Offer, hook and landing page tried together; one finds the middle */
export function Target() {
  return (
    <svg viewBox="190 24 216 222">
      <Part d={0}>
        <ellipse className={css.shadow} cx="330" cy="234" rx="78" ry="12" />
        {/* The easel, its back leg first */}
        {['M 338 150 L 392 222', 'M 296 164 L 272 236', 'M 350 186 L 366 240'].map((d) => (
          <path key={d} className={css.rod} d={d} />
        ))}
        {/* The thickness of the board, then its face */}
        {Array.from({ length: 14 }, (_, i) => 14 - i).map((back) => (
          <g key={back} transform={`translate(${n(back * .866)} ${back * -.5})`}>
            <circle className={back === 14 ? css.edgeBack : css.edge} r="72" transform={FACE} />
          </g>
        ))}
        <g transform={FACE}>
          {[72, 57, 42, 27, 12].map((r, i) => (
            <circle key={r} className={i % 2 ? css.ringLight : css.ringDark} r={r} />
          ))}
        </g>
        {/* Where each one goes in */}
        <g transform={FACE}>
          {HITS.map(({ u, v }) => (
            <circle key={`${u}${v}`} className={css.ringDark} cx={u} cy={v} r="4.5" />
          ))}
        </g>
      </Part>

      {HITS.map(({ u, v, best }, i) => {
        const x = 318 + .866 * u;
        const y = 118 + .5 * u + v;
        // A point t back along the shaft, straight out from the board
        const at = (t: number, dx = 0, dy = 0) => `${n(x - .866 * t + dx)} ${n(y + .5 * t + dy)}`;
        const shaft = `M ${at(0)} L ${at(LENGTH)}`;
        const vane = (dx: number, dy: number) =>
          `M ${at(LENGTH - 26)} L ${at(LENGTH - 12, dx, dy)} L ${at(LENGTH + 4, dx, dy)} L ${at(LENGTH - 8)} Z`;
        return (
          <g key={i} className={css.shot} style={delay(500 + i * 380)}>
            {[[11, 6], [0, -14], [0, 14]].map(([dx, dy]) => (
              <path key={`${dx}${dy}`} className={best ? css.vaneBest : css.vane} d={vane(dx, dy)} />
            ))}
            <path className={css.shaft} d={shaft} />
            <path className={css.shaftCore} d={shaft} />
          </g>
        );
      })}
    </svg>
  );
}

// ------------------------------------------------------------------ Community

// Eight round a table, one of them speaking. Listed back to front
const PEOPLE = Array.from({ length: 8 }, (_, i) => {
  const angle = (i * Math.PI) / 4 + Math.PI / 8;
  return { x: n(Math.cos(angle) * 82), y: n(Math.sin(angle) * 82), speaks: i === 1 };
}).sort((a, b) => a.x + a.y - (b.x + b.y));

export function Circle() {
  return (
    <svg viewBox="188 80 244 204">
      {PEOPLE.map(({ x, y, speaks }, i) => (
        <g key={`${x} ${y}`} className={speaks ? css.solid : undefined}>
          <Part d={i * 90}>
            <Person x={x} y={y} />
          </Part>
          {/* The table, between those behind it and those in front */}
          {i === 3 && (
            <>
              <Box hx={40} h={9} r={40} />
              <Flat z={9} hx={31} r={31} className={css.wire} />
            </>
          )}
        </g>
      ))}
      <g className={css.floatA}>
        <OnFace z={58}>
          <path className={css.ink} d="M -36 -42 H 36 V 0 H 4 L -8 14 V 0 H -36 Z" />
          {[-16, 0, 16].map((x, i) => (
            <circle key={x} className={`${css.spot} ${css.lamp}`} style={delay(i * 260)} cx={x} cy="-21" r="4.5" />
          ))}
        </OnFace>
      </g>
    </svg>
  );
}

// -------------------------------------------------------- AI-driven marketing

// Tracks across the board, from under the chip out to its edge: [along, out]
const RUNS = [-44, -22, 0, 22, 44];
const track = (side: number, along: number): [number, number][] => {
  const points: [number, number][] = [
    [46, along],
    [72, along],
    [86, along * 1.6],
    [104, along * 1.6],
  ];
  return points.map(([out, a]) => (side === 0 ? [out, a] : side === 1 ? [a, out] : side === 2 ? [-out, a] : [a, -out]));
};
const PINS = [-36, -18, 0, 18, 36];

/** The chip raised off its board, its core lit, and what it writes above it */
export function Chip() {
  const corners = [[-58, 58], [58, 58], [58, -58]] as const;
  const tracks = [0, 1, 2, 3].flatMap((side) => RUNS.map((along) => track(side, along)));
  return (
    <svg viewBox="128 36 364 352">
      <Part d={0}>
        <Box z={-66} hx={114} h={8} r={10} />
        {tracks.map((points, i) => {
          const d = line(points.map(([x, y]) => at(x, y, -58)));
          const [ex, ey] = at(...points[3], -58);
          return (
            <g key={i}>
              <path className={css.wire} d={d} />
              <circle className={css.ink} cx={n(ex)} cy={n(ey)} r="2.4" />
              {i % 3 === 0 && <path className={css.pulse} style={delay(i * 190)} d={d} pathLength="1" />}
            </g>
          );
        })}
      </Part>
      <path className={css.guide} d={corners.map(([x, y]) => line([at(x, y, -58), at(x, y, 8)])).join(' ')} />

      <g className={css.floatA}>
        <Part d={200}>
          {PINS.map((p) => (
            <g key={p}>
              <Box x={-64} y={p} z={14} hx={7} hy={4} h={5} r={1} />
              <Box x={p} y={-64} z={14} hx={4} hy={7} h={5} r={1} />
            </g>
          ))}
          <Box z={8} hx={58} h={17} r={8} />
          <Flat z={25} hx={48} r={5} className={css.wire} />
          {PINS.map((p) => (
            <g key={p}>
              <Box x={64} y={p} z={14} hx={7} hy={4} h={5} r={1} />
              <Box x={p} y={64} z={14} hx={4} hy={7} h={5} r={1} />
            </g>
          ))}
        </Part>
      </g>

      <g className={css.floatB}>
        <Part d={380}>
          <g className={css.core}>
            <Box z={58} hx={32} h={12} r={6} />
          </g>
          <OnPlan z={70}>
            <path className={css.black} d="M 0 -18 C 3 -6 6 -3 18 0 C 6 3 3 6 0 18 C -3 6 -6 3 -18 0 C -6 -3 -3 -6 0 -18 Z" />
          </OnPlan>
        </Part>
      </g>

      {/* Three versions of a message, waiting for a person to choose */}
      {([[-52, 30, 106], [4, -4, 130], [40, -58, 106]] as const).map(([x, y, z], i) => (
        <g key={x} className={i === 1 ? css.floatA : css.floatB}>
          <Part d={560 + i * 140}>
            <Box x={x} y={y} z={z} hx={24} hy={16} h={5} r={5} />
            <OnPlan x={x} y={y} z={z + 5}>
              <rect className={css.ink} x="-16" y="-8" width="32" height="5" rx="2.5" />
              <rect className={css.ink} x="-16" y="3" width="20" height="5" rx="2.5" />
            </OnPlan>
          </Part>
        </g>
      ))}
    </svg>
  );
}
