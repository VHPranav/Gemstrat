'use client';

import { at, box, useLoop } from './HeroBuild';
import { APP_SCREENS, flank, PHONE, STATS } from './phoneScreens';
import { mountains, type Tile } from './screenPage';
import css from './hero-build.module.css';

// App Development's hero drawing: two phones that build themselves, the same
// way as the page on Web Development

const { w, h, r } = PHONE;
const k = r * 0.293;

function Phone({ tiles, x, y, delay }: { tiles: Tile[]; x: number; y: number; delay: number }) {
  return (
    // Standing at the same angle as the Web Development screen, a little smaller
    <g transform={`matrix(.865 .239 0 .92 ${x} ${y})`}>
      <path className={css.back} d={box(15, -13, w, h, r)} />
      <path className={css.edge} d={`M ${k} ${k} l 15 -13 M ${w - k} ${k} l 15 -13 M ${w - k} ${h - k} l 15 -13`} />
      <path className={css.back} d={flank(w, h, r, 15, -13)} />
      <path className={css.screen} d={box(0, 0, w, h, r)} />

      {/* Wireframe */}
      <g className={css.wire}>
        {tiles.map(([tx, ty, tw, th, , tr], i) => (
          <path key={i} d={box(tx, ty, tw, th, tr)} pathLength="1" style={at(delay + 0.1 + i * 0.03)} />
        ))}
      </g>
      <path className={css.screen} d={box(68, 9, 54, 15, 7.5)} />
      <path className={css.edge} d={`M 68 ${h - 9} h 54`} />

      {/* Blocks */}
      {tiles.map(([tx, ty, tw, th, tone, tr], i) => (
        <g key={i} className={css.drop} style={at(delay + 1.5 + i * 0.07)}>
          {tone !== 'text' && <path className={css.side} d={box(tx + 4, ty - 4, tw, th, tr)} />}
          <path className={tone === 'ink' || tone === 'button' ? css.bright : css[tone === 'tick' ? 'bright' : tone]} d={box(tx, ty, tw, th, tr)} />
          {tone === 'button' && <path className={css.label} d={`M ${tx + tw * 0.3} ${ty + th / 2} h ${tw * 0.4}`} />}
          {tone === 'image' && (
            <g className={css.picture}>
              <path d={mountains(tx, ty, tw, th)} pathLength="1" style={at(delay + 3)} />
            </g>
          )}
        </g>
      ))}
    </g>
  );
}

export function HeroPhones() {
  const { run, loop } = useLoop();

  return (
    <figure className={css.build} data-hero-diagram>
      <svg viewBox="0 0 560 440" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="build-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className={css.lightA} />
            <stop offset=".5" className={css.lightB} />
            <stop offset="1" className={css.lightC} />
          </linearGradient>
        </defs>

        {/* Carries the page's line on from the foot of the drawing */}
        <path className={css.tail} d="M 40 440 V 316 Q 40 300 56 300 H 106" />

        <g key={run} ref={loop} className={css.run}>
          <Phone tiles={APP_SCREENS[0]} x={106} y={16} delay={0} />
          <Phone tiles={STATS} x={308} y={38} delay={0.5} />
        </g>
      </svg>
    </figure>
  );
}
