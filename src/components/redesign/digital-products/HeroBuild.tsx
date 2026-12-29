'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import css from './hero-build.module.css';

// Web Development's hero drawing: a page that builds itself. Its wireframe is
// drawn, the blocks drop into place, it holds, and it starts again.

/** A rounded rectangle as a path */
export const box = (x: number, y: number, w: number, h: number, r = 3) =>
  `M ${x + r} ${y} h ${w - 2 * r} a ${r} ${r} 0 0 1 ${r} ${r} v ${h - 2 * r} a ${r} ${r} 0 0 1 ${-r} ${r} h ${2 * r - w} a ${r} ${r} 0 0 1 ${-r} ${-r} v ${2 * r - h} a ${r} ${r} 0 0 1 ${r} ${-r} Z`;

// The page, in its own flat 400 × 250, listed in the order the blocks land
type Tile = [x: number, y: number, w: number, h: number, tone: 'bright' | 'soft' | 'image', r?: number];
const TILES: Tile[] = [
  [212, 68, 168, 114, 'image', 8],
  [20, 41, 42, 11, 'bright'],
  [240, 44, 22, 6, 'soft'],
  [272, 44, 22, 6, 'soft'],
  [304, 44, 22, 6, 'soft'],
  [344, 39, 36, 15, 'bright', 7],
  [20, 70, 172, 17, 'bright'],
  [20, 93, 130, 17, 'bright'],
  [20, 122, 164, 6, 'soft'],
  [20, 134, 138, 6, 'soft'],
  [20, 155, 84, 25, 'bright', 12],
  [20, 196, 112, 42, 'soft', 6],
  [144, 196, 112, 42, 'soft', 6],
  [268, 196, 112, 42, 'soft', 6],
];
const BUTTON = 10;
const CARDS = [20, 144, 268];

/** When something starts, in seconds into the loop */
export const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;

/** Starts the drawing again each time it has faded away */
export function useLoop() {
  const [run, setRun] = useState(0);
  const loop = useRef<SVGGElement>(null);

  // The next run starts once this one has faded away
  useEffect(() => {
    let current = true;
    // No animations under reduced motion, so the finished page just stays
    loop.current!.getAnimations()[0]?.finished.then(
      () => current && setRun(run + 1),
      () => {},
    );
    return () => {
      current = false;
    };
  }, [run]);

  return { run, loop };
}

export function HeroBuild() {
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
        <path className={css.tail} d="M 40 440 V 306 Q 40 290 56 290 H 70" />

        <g key={run} ref={loop} className={css.run}>
          {/* The screen, standing at a slight angle, with its depth behind it */}
          <g transform="matrix(.94 .26 0 1 70 40)">
            <path className={css.back} d={box(17, -14, 400, 250, 10)} />
            <path className={css.edge} d="M 3 3 l 17 -14 M 397 3 l 17 -14 M 397 247 l 17 -14" />
            <path className={css.screen} d={box(0, 0, 400, 250, 10)} />

            {/* Wireframe */}
            <g className={css.wire}>
              <path d="M 0 29 H 400" pathLength="1" style={at(0.1)} />
              <path d={box(116, 8, 168, 14, 7)} pathLength="1" style={at(0.2)} />
              {TILES.map(([x, y, w, h, , r], i) => (
                <path key={i} d={box(x, y, w, h, r)} pathLength="1" style={at(0.3 + i * 0.07)} />
              ))}
            </g>
            {[16, 30, 44].map((cx) => <circle key={cx} className={css.dot} cx={cx} cy="15" r="3.5" />)}

            {/* Blocks */}
            {TILES.map(([x, y, w, h, tone, r], i) => (
              <g key={i} className={css.drop} style={at(1.6 + i * 0.16)}>
                <path className={css.side} d={box(x + 4, y - 4, w, h, r)} />
                <path className={css[tone]} d={box(x, y, w, h, r)} />
                {i === BUTTON && <path className={css.label} d={`M ${x + 22} ${y + 12.5} h 40`} />}
                {tone === 'image' && (
                  <g className={css.picture}>
                    <circle cx={x + 120} cy={y + 34} r="12" pathLength="1" style={at(3.1)} />
                    <path d={`M ${x + 8} ${y + h - 14} l 46 -48 l 30 30 l 22 -20 l 52 38`} pathLength="1" style={at(3.3)} />
                  </g>
                )}
              </g>
            ))}
            {CARDS.map((x, i) => (
              <g key={x}>
                <path className={`${css.fill} ${css.bright}`} d={box(x + 10, 206, 14, 14)} style={at(3.7 + i * 0.15)} />
                <path className={`${css.fill} ${css.text}`} d={box(x + 32, 208, 64, 5, 2)} style={at(3.8 + i * 0.15)} />
                <path className={`${css.fill} ${css.text}`} d={box(x + 32, 219, 44, 5, 2)} style={at(3.9 + i * 0.15)} />
              </g>
            ))}
          </g>
        </g>
      </svg>
    </figure>
  );
}
