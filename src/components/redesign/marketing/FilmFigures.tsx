import { at, Box, COS, n, OnPlan, SIN } from '@/components/redesign/digital-products/iso';
import type { ReactNode } from 'react';
import { OnFace, Part } from './BentoFigures';
import css from './bento.module.css';

// The 3D figures on the Film & Content Production page's bento tiles: a cinema
// camera, a commercial on a TV and a phone, an interview being filmed, one
// vertical video with its cutdowns, and a stills camera beside an edit.

/** A round thing on its side: a disc facing along x or y, `depth` thick */
function Drum({ x, y, z, r, depth, axis, face, children }: {
  x: number; y: number; z: number; r: number; depth: number; axis: 'x' | 'y'; face: string; children?: ReactNode;
}) {
  const place = (t: number) => {
    const [e, f] = at(axis === 'x' ? x + t : x, axis === 'y' ? y + t : y, z);
    return `matrix(${COS} ${axis === 'x' ? -SIN : SIN} 0 1 ${n(e)} ${n(f)})`;
  };
  return (
    <>
      <circle className={css.edgeBack} r={r} transform={place(0)} />
      {Array.from({ length: depth - 1 }, (_, i) => (
        <circle key={i} className={css.edge} r={r} transform={place(i + 1)} />
      ))}
      <g transform={place(depth)}>
        <circle className={face} r={r} />
        {children}
      </g>
    </>
  );
}

/** Straight legs from one point down to the floor */
function Legs({ top, feet }: { top: [number, number]; feet: [number, number][] }) {
  return (
    <>
      {feet.map(([x, y]) => (
        <path key={`${x} ${y}`} className={css.rod} d={`M ${n(top[0])} ${n(top[1])} L ${n(x)} ${n(y)}`} />
      ))}
    </>
  );
}

// ---------------------------------------------------------------- Brand films

/** A cinema camera, rolling: the one scene everything is built round */
export function CineCamera() {
  return (
    <svg viewBox="200 -56 280 374">
      <Part d={0}>
        <Legs top={at(0, 0, 66)} feet={[at(-34, 40, -34), at(40, -34, -34), at(34, 34, -46)]} />
        <g className={css.core}>
          <Box z={60} hx={30} hy={22} h={12} r={6} />
        </g>
      </Part>

      <Part d={160}>
        <g className={css.core}>
          <Box z={72} hx={62} hy={30} h={70} r={8} />
        </g>
        <OnFace y={30} z={72}>
          <rect className={css.black} x="-46" y="-56" width="62" height="42" rx="6" />
          {[-46, -37, -28].map((y) => (
            <path key={y} className={css.wire} d={`M -36 ${y} H ${y === -28 ? -14 : 6}`} />
          ))}
          <circle className={`${css.white} ${css.lamp}`} cx="36" cy="-48" r="6" />
        </OnFace>
      </Part>

      {/* The two reels, standing on the body */}
      <Part d={340}>
        {[{ x: -30, r: 36 }, { x: 40, r: 30 }].map(({ x, r }) => (
          <Drum key={x} x={x} y={-8} z={142 + r} r={r} depth={14} axis="y" face={css.black}>
            <circle className={css.wire} r={r - 6} />
            <g className={css.spin}>
              {[0, 120, 240].map((turn) => (
                <circle key={turn} className={css.white} cx={n((r / 2.3) * Math.cos((turn * Math.PI) / 180))} cy={n((r / 2.3) * Math.sin((turn * Math.PI) / 180))} r={r / 5} />
              ))}
            </g>
            <circle className={css.white} r="4" />
          </Drum>
        ))}
      </Part>

      {/* The lens: barrel, then hood and glass */}
      <Part d={460}>
        <Drum x={60} y={0} z={106} r={21} depth={24} axis="x" face={css.black} />
        <Drum x={84} y={0} z={106} r={31} depth={14} axis="x" face={css.black}>
          <circle className={css.white} r="22" />
          <circle className={css.screen} r="17" />
          <circle className={css.white} cx="-6" cy="-6" r="4" />
        </Drum>
      </Part>
    </svg>
  );
}

// ---------------------------------------------------------------- Commercials

/** The same spot on the big screen and the small one, fifteen seconds long */
export function Spot() {
  return (
    <svg viewBox="222 38 236 236">
      <Part d={0}>
        <Box hx={40} hy={24} h={6} r={8} />
        <Box z={6} hx={9} hy={5} h={20} r={3} />
        <g className={css.solid}>
          <Box z={24} hx={86} hy={8} h={110} r={5} />
        </g>
        <OnFace y={8} z={24}>
          <rect className={css.black} x="-79" y="-103" width="158" height="96" rx="4" />
          {/* The product */}
          <rect className={css.paper} x="-52" y="-92" width="14" height="14" rx="3" />
          <rect className={css.paper} x="-62" y="-76" width="34" height="58" rx="10" />
          <rect className={css.black} x="-56" y="-58" width="22" height="20" rx="3" />
          <text className={css.words} x="-8" y="-52" fontSize="34">0:15</text>
          <rect className={css.dim} x="-6" y="-34" width="72" height="6" rx="3" />
          <rect className={`${css.paper} ${css.run}`} x="-6" y="-34" width="72" height="6" rx="3" />
        </OnFace>
      </Part>

      <Part d={240}>
        <g className={css.solid}>
          <Box x={98} y={-38} hx={21} hy={6} h={70} r={5} />
        </g>
        <OnFace x={98} y={-32}>
          <rect className={css.black} x="-16" y="-64" width="32" height="58" rx="4" />
          <circle className={css.paper} cx="0" cy="-35" r="11" />
          <path className={css.black} d="M -3 -41 L 7 -35 L -3 -29 Z" />
        </OnFace>
      </Part>
    </svg>
  );
}

// ------------------------------------------------------------ Corporate video

/** A person being interviewed, lit, and seen on the camera's own screen */
export function Interview() {
  // Three things on one line across the tile: the light, the person, the camera
  const [px, py] = at(0, 0);
  const [mx, my] = at(78, -52, 66);
  return (
    <svg viewBox="170 66 280 182">
      {[at(-52, 52), at(0, 0), at(52, -52)].map(([x, y]) => (
        <ellipse key={x} className={css.shadow} cx={n(x)} cy={n(y + 4)} rx="38" ry="11" />
      ))}

      {/* The soft light */}
      <Part d={120}>
        <Legs top={at(-52, 52, 66)} feet={[at(-72, 52), at(-40, 38), at(-42, 70)]} />
        <g className={css.solid}>
          <Box x={-52} y={52} z={64} hx={8} hy={34} h={62} r={5} />
        </g>
        <g transform={`matrix(${COS} ${-SIN} 0 1 ${n(at(-44, 52, 64)[0])} ${n(at(-44, 52, 64)[1])})`}>
          <rect className={css.white} x="-27" y="-55" width="54" height="48" rx="5" />
        </g>
      </Part>

      {/* The stool, and who is on it */}
      <Part d={0}>
        <g transform={`translate(${n(px)} ${n(py)})`}>
          <path className={css.rod} d="M -13 -34 L -19 1 M 13 -34 L 19 1 M 0 -32 L 0 8" />
          <ellipse className={css.white} cx="0" cy="-36" rx="24" ry="10" />
          <path className={css.black} d="M -26 -38 C -26 -106 26 -106 26 -38 C 14 -31 -14 -31 -26 -38 Z" />
          <circle className={css.black} cx="0" cy="-108" r="19" />
        </g>
      </Part>

      {/* The camera, from behind: its lens points at them */}
      <Part d={280}>
        <Legs top={at(52, -52, 68)} feet={[at(34, -58), at(74, -66), at(62, -30)]} />
        <Drum x={16} y={-52} z={89} r={12} depth={16} axis="x" face={css.black} />
        <g className={css.solid}>
          <Box x={52} y={-52} z={66} hx={26} hy={22} h={46} r={6} />
        </g>
        <OnFace x={52} y={-30} z={66}>
          <circle className={`${css.paper} ${css.lamp}`} cx="-9" cy="-30" r="4" />
        </OnFace>
        <g transform={`matrix(${COS} ${-SIN} 0 1 ${n(mx)} ${n(my)})`}>
          <rect className={css.white} x="-17" y="-40" width="34" height="33" rx="3" />
          <circle className={css.screen} cx="0" cy="-29" r="6" />
          <path className={css.screen} d="M -11 -10 C -11 -25 11 -25 11 -10 Z" />
        </g>
      </Part>
    </svg>
  );
}

// ------------------------------------------------------------- Social content

const CUTS = [
  { x: -44, art: 'M -5 -44 L 9 -35 L -5 -26 Z' },
  { x: 20, art: 'M 0 -27 C -13 -36 -11 -47 -5 -47 C -2 -47 0 -45 0 -42 C 0 -45 2 -47 5 -47 C 11 -47 13 -36 0 -27 Z' },
  { x: 84, art: 'M -10 -28 V -37 H -4 V -28 Z M -3 -28 V -49 H 3 V -28 Z M 4 -28 V -43 H 10 V -28 Z' },
];

/** One vertical video, and the cutdowns made from it */
export function Cutdowns() {
  return (
    <svg viewBox="158 -50 234 392">
      <Part d={0}>
        <Box hx={80} hy={30} h={12} r={14} />
        <g className={css.solid}>
          <Box z={12} hx={62} hy={9} h={222} r={8} />
        </g>
        <OnFace y={9} z={12}>
          <rect className={css.black} x="-55" y="-215" width="110" height="208" rx="10" />
          {[-44, -12, 20].map((x, i) => (
            <rect key={x} className={i ? css.dim : css.paper} x={x} y="-206" width="26" height="4" rx="2" />
          ))}
          <circle className={css.paper} cx="-6" cy="-122" r="27" />
          <path className={css.black} d="M -13 -136 L 9 -122 L -13 -108 Z" />
          <circle className={css.ripple} cx="-6" cy="-122" r="27" />
          {/* Likes, comments, shares */}
          <path className={css.paper} d="M 40 -96 C 30 -103 31 -111 36 -111 C 38 -111 40 -109 40 -107 C 40 -109 42 -111 44 -111 C 49 -111 50 -103 40 -96 Z" />
          <circle className={css.paper} cx="40" cy="-78" r="7" />
          <path className={css.paper} d="M 33 -62 L 49 -56 L 33 -50 L 37 -56 Z" />
          <rect className={css.paper} x="-44" y="-44" width="58" height="10" rx="5" />
          <rect className={css.dim} x="-44" y="-26" width="76" height="7" rx="3.5" />
        </OnFace>
      </Part>

      {CUTS.map(({ x, art }, i) => (
        <g key={x} className={i === 1 ? css.floatA : css.floatB}>
          <Part d={260 + i * 160}>
            <Box x={x} y={106} hx={24} hy={6} h={74} r={5} />
            <OnFace x={x} y={112}>
              <rect className={css.black} x="-18" y="-67" width="36" height="60" rx="4" />
              <path className={css.paper} d={art} />
              <rect className={css.paper} x="-12" y="-19" width="24" height="4" rx="2" />
            </OnFace>
          </Part>
        </g>
      ))}
    </svg>
  );
}

// ------------------------------------------- Photography & post-production

/** A stills camera, the edit it feeds, and three grades to choose from */
export function Darkroom() {
  return (
    <svg viewBox="160 104 322 168">
      <Part d={0}>
        <g className={css.solid}>
          <Box x={-48} y={48} hx={54} hy={21} h={66} r={9} />
          <Box x={-52} y={48} z={66} hx={22} hy={17} h={16} r={5} />
        </g>
        <Box x={-12} y={48} z={66} hx={9} h={7} r={9} />
        <OnFace x={-48} y={69}>
          <circle className={`${css.paper} ${css.lamp}`} cx="40" cy="-53" r="4" />
        </OnFace>
        <Drum x={-52} y={69} z={33} r={29} depth={15} axis="y" face={css.white}>
          <circle className={css.wire} r="24" />
        </Drum>
        <Drum x={-52} y={84} z={33} r={21} depth={10} axis="y" face={css.white}>
          <circle className={css.screen} r="15" />
          <circle className={css.white} cx="-5" cy="-5" r="3.5" />
        </Drum>
      </Part>

      <Part d={220}>
        <Box x={48} y={-48} hx={60} hy={36} h={10} r={7} />
        <OnPlan x={48} y={-48} z={10}>
          <rect className={css.black} x="-52" y="-27" width="42" height="15" rx="2" />
          <rect className={css.wire} x="-7" y="-27" width="24" height="15" rx="2" />
          <rect className={css.black} x="20" y="-27" width="32" height="15" rx="2" />
          <rect className={css.wire} x="-52" y="-8" width="24" height="15" rx="2" />
          <rect className={css.dim} x="-25" y="-8" width="56" height="15" rx="2" />
          <path className={css.wire} d="M -52 20 Q -44 8 -36 20 T -20 20 T -4 20 T 12 20 T 28 20 T 44 20" />
          <g className={css.scrub}>
            <path className={css.playhead} d="M 0 -33 V 29" />
            <circle className={css.black} cx="0" cy="-33" r="5" />
          </g>
        </OnPlan>
      </Part>

      {[{ id: 'deep', tone: css.black }, { id: 'mid', tone: css.dim }, { id: 'light', tone: css.white }].map(({ id, tone }, i) => (
        <g key={id} className={i === 1 ? css.floatA : undefined}>
          <Part d={420 + i * 120}>
            <Box x={24 + i * 19} y={60 - i * 19} hx={11} h={8} r={11} />
            <OnPlan x={24 + i * 19} y={60 - i * 19} z={8}>
              <circle className={tone} r="7.5" />
            </OnPlan>
          </Part>
        </g>
      ))}
    </svg>
  );
}
