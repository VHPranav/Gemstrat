import type { CSSProperties, ReactNode } from 'react';
import { at, Box, COS, Flat, line, n, OnPlan, SIN } from '@/components/redesign/digital-products/iso';
import css from './bento.module.css';

// The 3D figures on the Advertising page's bento tiles, drawn in isometric line
// work with a few solid black forms: an ad taken apart in layers, results, two
// billboards, a media plan and a cube cut open round one solid core.

export const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** Artwork on a face that looks down-left: x runs along the face, y upwards is negative */
export function OnFace({ x = 0, y = 0, z = 0, children }: { x?: number; y?: number; z?: number; children: ReactNode }) {
  const [e, f] = at(x, y, z);
  return <g transform={`matrix(${COS} ${SIN} 0 1 ${n(e)} ${n(f)})`}>{children}</g>;
}

/** A part that drops into place when its tile is first seen */
export function Part({ d, children }: { d: number; children: ReactNode }) {
  return <g className={css.drop} style={delay(d)}>{children}</g>;
}

// ---------------------------------------------------------------- Digital ads

/** A phone ad taken apart: the handset, the layout above it, the finished ad on top */
export function AdLayers() {
  const corners = [[-50, 90], [50, 90], [50, -90]] as const;
  return (
    <svg viewBox="174 -14 272 312">
      <Part d={0}>
        <Box hx={58} hy={100} h={12} r={20} />
        <Flat z={12} hx={50} hy={92} r={14} className={css.wire} />
        <Flat y={-78} z={12} hx={18} hy={5} r={5} className={css.ink} />
        {[-22, -2].map((y) => (
          <path key={y} className={css.wire} d={line([at(58, y, 6), at(58, y + 14, 6)])} />
        ))}
      </Part>
      <path className={css.guide} d={corners.map(([x, y]) => line([at(x, y, 12), at(x, y, 138)])).join(' ')} />

      <g className={css.floatA}>
        <Part d={160}>
          <Box z={66} hx={50} hy={90} h={4} r={14} />
          <Flat y={-44} z={70} hx={36} hy={30} r={6} className={css.wire} />
          {[8, 24].map((y, i) => (
            <Flat key={y} x={i ? -8 : 0} y={y} z={70} hx={i ? 28 : 36} hy={4} r={4} className={css.wire} />
          ))}
          <Flat y={58} z={70} hx={36} hy={12} r={12} className={css.wire} />
        </Part>
      </g>

      <g className={css.floatB}>
        <Part d={320}>
          <g className={css.solid}>
            <Box z={126} hx={50} hy={90} h={8} r={14} />
          </g>
          <OnPlan z={134}>
            <rect className={css.paper} x="-38" y="-74" width="76" height="62" rx="6" />
            <circle className={css.black} cx="0" cy="-43" r="17" />
            <circle className={css.paper} cx="8" cy="-49" r="10" />
            <rect className={css.paper} x="-38" y="2" width="76" height="8" rx="4" />
            <rect className={css.dim} x="-38" y="18" width="52" height="8" rx="4" />
            <rect className={css.paper} x="-38" y="44" width="76" height="24" rx="12" />
            <circle className={css.ripple} cx="0" cy="56" r="16" />
          </OnPlan>
        </Part>
      </g>
    </svg>
  );
}

// ---------------------------------------------------------- Campaign analytics

const BARS = [18, 32, 26, 46, 60, 52, 94];

/** Results left to right, a trend over them, the one to back in black */
export function ResultBars() {
  const spot = (i: number) => (i - 3) * 22;
  const top = (i: number) => at(spot(i), -spot(i), BARS[i] + 24);
  return (
    <svg viewBox="172 84 277 154">
      {BARS.map((h, i) => (
        <g key={i} className={i === BARS.length - 1 ? css.solid : undefined}>
          <Box x={spot(i)} y={-spot(i)} z={-7} hx={11} h={5} r={2} />
          <g className={css.grow} style={delay(i * 90)}>
            <Box x={spot(i)} y={-spot(i)} hx={9} h={h} r={2} />
          </g>
        </g>
      ))}
      <path className={css.trend} d={line(BARS.map((_, i) => top(i)))} pathLength="1" />
      {BARS.map((_, i) => (
        <circle key={i} className={i === BARS.length - 1 ? css.ink : css.node} cx={n(top(i)[0])} cy={n(top(i)[1])} r={i === BARS.length - 1 ? 4.5 : 2.6} />
      ))}
    </svg>
  );
}

// -------------------------------------------------------------- Outdoor / OOH

/** One hoarding on two posts, lit from above */
function Hoarding({ x, y, half, foot, tall, words }: { x: number; y: number; half: number; foot: number; tall: number; words: readonly string[] }) {
  const size = tall * .3;
  return (
    <>
      {[-.62, .62].map((side) => (
        <g key={side}>
          <Box x={x + half * side} y={y} hx={7} h={3} r={2} />
          <Box x={x + half * side} y={y} z={3} hx={2.5} h={foot - 3} r={1} />
        </g>
      ))}
      <Box x={x} y={y} z={foot} hx={half} hy={5} h={tall} r={2} />
      <OnFace x={x} y={y + 5} z={foot}>
        <rect className={css.black} x={-half + 5} y={-tall + 5} width={half * 2 - 10} height={tall - 10} />
        <text className={css.words} fontSize={size} textAnchor="middle">
          {words.map((word, i) => (
            <tspan key={word} x="0" y={-tall / 2 + (i - (words.length - 1) / 2) * size + size * .36}>{word}</tspan>
          ))}
        </text>
      </OnFace>
      {[-.6, 0, .6].map((side, i) => (
        <g key={side}>
          <path className={css.wire} d={line([at(x + half * side, y, foot + tall), at(x + half * side, y + 16, foot + tall + 9)])} />
          <OnPlan x={x + half * side} y={y + 16} z={foot + tall + 9}>
            <circle className={css.lamp} style={delay(i * 260)} r="4" />
          </OnPlan>
        </g>
      ))}
    </>
  );
}

export function Hoardings() {
  return (
    <svg viewBox="186 60 270 186">
      <Part d={0}>
        <Hoarding x={-34} y={20} half={78} foot={30} tall={70} words={['Own the', 'glance.']} />
      </Part>
      <Part d={220}>
        <Hoarding x={66} y={-50} half={42} foot={22} tall={44} words={['glance.']} />
      </Part>
    </svg>
  );
}

// --------------------------------------------------------------- Media buying

// Five weeks by three channels; the booked slots stand up in black
const BOOKED: Record<string, number> = { '0 0': 30, '1 2': 18, '2 1': 46, '3 0': 20, '4 2': 34 };
const SLOTS = [0, 1, 2, 3, 4]
  .flatMap((week) => [0, 1, 2].map((channel) => ({ key: `${week} ${channel}`, x: (week - 2) * 34, y: (channel - 1) * 34 })))
  .sort((a, b) => a.x + a.y - (b.x + b.y));

export function MediaPlan() {
  return (
    <svg viewBox="178 112 264 192">
      <Box z={-12} hx={92} hy={58} h={9} r={8} />
      <Flat z={-3} hx={86} hy={52} r={5} className={css.wire} />
      {SLOTS.map(({ key, x, y }, i) => {
        const h = BOOKED[key];
        return (
          <g key={key} className={h ? `${css.solid} ${css.book}` : undefined} style={delay(i * 140)}>
            <Box x={x} y={y} z={-3} hx={13} h={h ?? 6} r={3} />
            {h && (
              <OnPlan x={x} y={y} z={h - 3}>
                <circle className={css.paper} r="4" />
              </OnPlan>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// ------------------------------------------------------------- Brand strategy

// A cube of cubes with the near corner cut away, down to the one in the middle
const STEP = 50;
const HALF = 22;
const CUBES = [-1, 0, 1]
  .flatMap((i) => [-1, 0, 1].flatMap((j) => [-1, 0, 1].map((k) => ({ i, j, k }))))
  .filter(({ i, j, k }) => (!i && !j && !k) || !(i >= 0 && j >= 0 && k >= 0))
  .sort((a, b) => a.i + a.j + a.k - (b.i + b.j + b.k));

export function CoreCube() {
  return (
    <svg viewBox="170 62 280 308">
      {CUBES.map(({ i, j, k }, order) => {
        const core = !i && !j && !k;
        // how far this one drifts out, on the page
        const [ex, ey] = at(i * STEP * .16, j * STEP * .16, k * STEP * .16);
        const [ox, oy] = at(0, 0, 0);
        return (
          <g
            key={`${i} ${j} ${k}`}
            className={core ? css.core : css.drift}
            style={{ '--dx': `${n(ex - ox)}px`, '--dy': `${n(ey - oy)}px` } as CSSProperties}
          >
            <Part d={order * 40}>
              <Box x={i * STEP} y={j * STEP} z={k * STEP - HALF} hx={HALF} h={HALF * 2} r={3} />
              <Flat x={i * STEP} y={j * STEP} z={k * STEP + HALF} hx={HALF - 6} r={2} className={css.wire} />
            </Part>
          </g>
        );
      })}
    </svg>
  );
}
