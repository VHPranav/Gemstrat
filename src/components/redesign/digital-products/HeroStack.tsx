'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { HALF, HEIGHT, Slab } from './Slab';
import css from './hero-stack.module.css';

// Digital Solutions' hero drawing: the five modules of 'What we build' in one
// stack. It opens above each in turn, lighting it and naming it; a click picks
// one.

// Where things sit in the 560 × 440 drawing
const CENTRE = 215;
const TOP = 88;
const CLOSED = 34;
const OPEN = 96;
const SCALE = 0.9;
const SIDE = CENTRE + 0.866 * 2 * HALF * SCALE;
const EVERY = 2400;

export function HeroStack({ titles }: { titles: readonly string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Restarted by every change, so a picked module gets its full turn
    const next = setTimeout(() => setActive((active + 1) % titles.length), EVERY);
    return () => clearTimeout(next);
  }, [active, titles.length]);

  // The stack parts above the one being shown, so the bottom one never moves
  const heights = titles.map((_, i) => TOP + i * CLOSED + (i >= active ? OPEN : 0));
  const bottomUp = titles.map((_, i) => i).reverse();

  return (
    <figure className={css.stack} data-hero-diagram>
      <svg
        viewBox="0 0 560 440"
        aria-hidden="true"
        focusable="false"
        style={{ '--sheen': 'url(#hero-sheen)', '--shade': 'url(#hero-shade)' } as CSSProperties}
      >
        <defs>
          <linearGradient id="hero-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className={css.lightA} />
            <stop offset=".5" className={css.lightB} />
            <stop offset="1" className={css.lightC} />
          </linearGradient>
          <linearGradient id="hero-shade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className={css.shadeA} />
            <stop offset=".5" className={css.shadeB} />
            <stop offset="1" className={css.shadeC} />
          </linearGradient>
        </defs>

        {/* Carries the page's line on from the foot of the drawing */}
        <path className={css.tail} d="M 40 440 V 351 Q 40 335 56 335 H 112" />

        {bottomUp.map((i) => (
          <g
            key={titles[i]}
            className={i === active ? `${css.module} ${css.on}` : css.module}
            style={{ transform: `translate(0, ${heights[i]}px)` }}
            onClick={() => setActive(i)}
          >
            <g transform={`translate(${CENTRE} 0) scale(${SCALE}) translate(-310 ${-(215 - HEIGHT)})`}>
              <Slab index={i} classes={css} />
            </g>
          </g>
        ))}

        {titles.map((title, i) => (
          <g
            key={title}
            className={i === active ? `${css.label} ${css.on}` : css.label}
            style={{ transform: `translate(0, ${heights[i] + 15}px)` }}
            onClick={() => setActive(i)}
          >
            <path className={css.lead} d={`M ${SIDE + 12} 0 H 368`} pathLength="1" />
            <rect className={css.tip} x={SIDE + 8} y="-3.5" width="7" height="7" />
            <rect className={css.bar} x="367" y="-22" width="3" height="44" />
            <text x="384" y="5">
              <tspan className={css.number}>{String(i + 1).padStart(2, '0')}</tspan>
              <tspan dx="10">{title}</tspan>
            </text>
          </g>
        ))}
      </svg>
    </figure>
  );
}
