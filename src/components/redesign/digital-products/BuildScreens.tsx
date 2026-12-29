'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { onScrollFrame } from '@/lib/scrollFrame';
import { box } from './HeroBuild';
import css from './build-screens.module.css';

// 'What we build' on Web Development: a pinned screen. A card like the hero's
// stands on the left and builds a page of each kind, while its name rolls up to
// the middle with its description beside it.

// Each page is laid out flat in 400 × 250, in the order the blocks land
type Tone = 'ink' | 'button' | 'soft' | 'image' | 'text';
type Tile = [x: number, y: number, w: number, h: number, tone: Tone, r?: number];

const NAV: Tile[] = [
  [20, 41, 42, 11, 'ink'],
  [242, 44, 22, 6, 'text'],
  [274, 44, 22, 6, 'text'],
  [306, 44, 22, 6, 'text'],
  [344, 39, 36, 15, 'button', 7],
];
const each = <T,>(count: number, make: (i: number) => T[]) => Array.from({ length: count }, (_, i) => make(i)).flat();

// One per item, in the order the data lists them
const PAGES: Tile[][] = [
  // Corporate websites: a banner over three services
  [
    ...NAV,
    [20, 64, 360, 94, 'image', 8],
    [34, 100, 150, 13, 'ink'],
    [34, 120, 110, 13, 'ink'],
    ...each(3, (i) => {
      const x = 20 + i * 124;
      return [[x, 172, 112, 62, 'soft', 6], [x + 10, 182, 16, 16, 'ink'], [x + 10, 208, 80, 5, 'text'], [x + 10, 219, 56, 5, 'text']] as Tile[];
    }),
  ],
  // E-commerce: a shelf of products and the checkout
  [
    ...NAV,
    ...each(4, (i) => {
      const x = 20 + i * 93;
      return [[x, 66, 81, 82, 'image', 6], [x, 158, 60, 6, 'text'], [x, 170, 34, 11, 'ink', 5]] as Tile[];
    }),
    [20, 196, 360, 40, 'soft', 8],
    [34, 207, 18, 18, 'ink'],
    [62, 213, 90, 6, 'text'],
    [284, 203, 84, 26, 'button', 13],
  ],
  // Portals: a menu, the figures and a list of requests
  [
    [12, 40, 82, 198, 'soft', 8],
    [24, 54, 38, 10, 'ink'],
    ...each(5, (i) => [[24, 84 + i * 22, i === 1 ? 58 : 46, i === 1 ? 10 : 6, i === 1 ? 'ink' : 'text']] as Tile[]),
    ...each(3, (i) => {
      const x = 106 + i * 94;
      return [[x, 40, 82, 52, 'soft', 6], [x + 10, 50, 30, 16, 'ink'], [x + 10, 76, 52, 5, 'text']] as Tile[];
    }),
    ...each(5, (i) => {
      const y = 104 + i * 27;
      return [[106, y, 270, 21, 'soft', 5], [116, y + 8, 100, 5, 'text'], [322, y + 5, 44, 11, i % 2 ? 'soft' : 'ink', 5]] as Tile[];
    }),
  ],
  // Content management: blocks an editor drags into a page, then publishes
  [
    [12, 40, 82, 198, 'soft', 8],
    ...each(4, (i) => [[22, 52 + i * 45, 62, 35, 'soft', 5], [32, 62 + i * 45, 30, 5, 'ink', 2], [32, 73 + i * 45, 40, 4, 'text', 2]] as Tile[]),
    [318, 39, 66, 20, 'button', 10],
    [108, 40, 196, 16, 'ink'],
    [108, 66, 196, 76, 'image', 6],
    [108, 152, 196, 6, 'text'],
    [108, 164, 150, 6, 'text'],
    [108, 182, 92, 54, 'soft', 6],
    [240, 172, 130, 56, 'ink', 8],
    [252, 186, 70, 6, 'soft'],
    [252, 200, 104, 5, 'text'],
  ],
  // Landing pages: one message, a short form and the conversions
  [
    [20, 41, 42, 11, 'ink'],
    [20, 74, 178, 17, 'ink'],
    [20, 98, 140, 17, 'ink'],
    [20, 128, 160, 6, 'text'],
    [20, 140, 128, 6, 'text'],
    [218, 44, 162, 154, 'soft', 10],
    [234, 62, 130, 24, 'soft', 6],
    [234, 94, 130, 24, 'soft', 6],
    [234, 126, 130, 24, 'soft', 6],
    [234, 160, 130, 26, 'button', 13],
    ...each(9, (i) => {
      const h = [14, 20, 17, 28, 34, 31, 44, 52, 62][i];
      return [[20 + i * 20, 236 - h, 12, h, i === 8 ? 'ink' : 'soft']] as Tile[];
    }),
  ],
];

/** The picture inside an image block, kept in proportion: to the right on a banner, else centred */
function mountains(x: number, y: number, w: number, h: number) {
  const width = Math.min(w, h * 1.4);
  const left = x + (w - width) * (w > 300 ? 1 : 0.5);
  return `M ${left + width * 0.1} ${y + h * 0.82} l ${width * 0.3} ${-h * 0.42} l ${width * 0.18} ${h * 0.22} l ${width * 0.12} ${-h * 0.14} l ${width * 0.2} ${h * 0.26}`;
}

/** Holds on each item, then moves on to the next */
function step(raw: number) {
  const base = Math.floor(raw);
  const t = Math.min(1, Math.max(0, (raw - base - 0.25) / 0.5));
  return base + t * t * (3 - 2 * t);
}

export function BuildScreens({ builds }: { builds: readonly { title: string; body: string }[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // The first page waits to be seen before it builds
  const [seen, setSeen] = useState(false);
  const count = builds.length;

  useEffect(() => {
    const element = track.current!;
    let last = -1;
    return onScrollFrame(() => {
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.5) setSeen(true);
      const progress = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
      if (progress === last) return;
      last = progress;
      const at = step(Math.min(count - 1, Math.max(0, progress * count - 0.5)));
      element.style.setProperty('--at', at.toFixed(4));
      setActive(Math.round(at));
    });
  }, [count]);

  return (
    <div ref={track} className={css.track} style={{ '--count': count } as CSSProperties}>
      <div className={css.stage}>
        <div className={css.card} aria-hidden="true">
          <svg viewBox="-4 -14 400 374" focusable="false">
            <defs>
              <linearGradient id="screen-sheen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" className={css.lightA} />
                <stop offset=".5" className={css.lightB} />
                <stop offset="1" className={css.lightC} />
              </linearGradient>
              <linearGradient id="screen-shade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" className={css.shadeA} />
                <stop offset=".5" className={css.shadeB} />
                <stop offset="1" className={css.shadeC} />
              </linearGradient>
            </defs>
            {/* The hero's screen, at the same angle, as solid as the Digital Solutions modules */}
            <g transform="matrix(.94 .26 0 1 0 0)">
              <path className={css.shadow} d={box(14, 34, 400, 250, 10)} />
              <path className={css.back} d={box(17, -14, 400, 250, 10)} />
              <path className={css.flank} d="M 397 3 l 17 -14 A 10 10 0 0 1 417 -4 V 226 A 10 10 0 0 1 414 233 l -17 14 A 10 10 0 0 0 400 240 V 10 A 10 10 0 0 0 397 3 Z" />
              <path className={css.screen} d={box(0, 0, 400, 250, 10)} />
              <path className={css.edge} d="M 0 29 H 400" />
              <path className={css.edge} d={box(116, 8, 168, 14, 7)} />
              {[16, 30, 44].map((cx) => <circle key={cx} className={css.dot} cx={cx} cy="15" r="3.5" />)}

              {PAGES.map((page, index) => (
                <g key={index} className={seen && index === active % PAGES.length ? `${css.page} ${css.on}` : css.page}>
                  {page.map(([x, y, w, h, tone, r], i) => (
                    <g key={i} className={css.drop} style={{ animationDelay: `${i * 30}ms` }}>
                      {tone !== 'text' && <path className={css.side} d={box(x + 4, y - 4, w, h, r)} />}
                      <path className={css[tone]} d={box(x, y, w, h, r)} />
                      {tone === 'button' && <path className={css.label} d={`M ${x + w * 0.3} ${y + h / 2} h ${w * 0.4}`} />}
                      {tone === 'image' && <path className={css.picture} d={mountains(x, y, w, h)} />}
                    </g>
                  ))}
                </g>
              ))}
            </g>
          </svg>
        </div>

        <div className={css.window}>
          <ol className={css.list} role="list">
            {builds.map(({ title, body }, index) => (
              <li key={title} className={css.item} data-near={Math.min(2, Math.abs(index - active))}>
                <h3>{title}</h3>
                <p>
                  {/* Read in word by word */}
                  {body.split(' ').map((word, i) => (
                    <span key={i} style={{ transitionDelay: index === active ? `${120 + i * 28}ms` : '0ms' }}>{word} </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
