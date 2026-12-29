import type { CSSProperties } from 'react';
import { Flat, line } from './iso';
import { HALF, HEIGHT, Slab } from './Slab';
import css from './build-stack.module.css';

// 'What we build' on Digital Solutions: a column of modules, one to each thing
// built, with its text alternately left and right.
// BuildMotion marks the one being read (data-current): its module lights up and
// a lead runs out to its text.

function Module({ index, side }: { index: number; side: 1 | -1 }) {
  const x = 310 + side * 133;
  const y = 215 - HEIGHT / 2;
  return (
    <svg viewBox="160 58 300 280" aria-hidden="true" focusable="false">
      <Flat z={-18} hx={HALF - 4} r={20} className={css.shadow} />

      <g className={css.slab}>
        <Slab index={index} classes={css} />
      </g>

      {/* The lead out to the text */}
      <path className={css.lead} d={line([[x, y], [x + side * 130, y]])} pathLength="1" />
      <rect className={css.tip} x={x - 3.5} y={y - 3.5} width="7" height="7" />
    </svg>
  );
}

export function BuildStack({ builds }: { builds: readonly { title: string; body: string }[] }) {
  return (
    <div className={css.stack}>
      {/* The light that runs over the sides of the module being read */}
      <svg className={css.paints} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="stack-sheen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className={css.lightA} />
            <stop offset=".5" className={css.lightB} />
            <stop offset="1" className={css.lightC} />
          </linearGradient>
          <linearGradient id="stack-shade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" className={css.shadeA} />
            <stop offset=".5" className={css.shadeB} />
            <stop offset="1" className={css.shadeC} />
          </linearGradient>
        </defs>
      </svg>
      <ol
        role="list"
        data-build-diagram
        data-active="0"
        style={{ '--sheen': 'url(#stack-sheen)', '--shade': 'url(#stack-shade)' } as CSSProperties}
      >
        {builds.map(({ title, body }, index) => (
          <li key={title} className={css.row} data-build-item>
            <div className={css.core}>
              <Module index={index} side={index % 2 ? -1 : 1} />
            </div>
            <div className={css.card}>
              <span className={css.number}>{String(index + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
