import type { CSSProperties } from 'react';
import { AdLayers, CoreCube, Hoardings, MediaPlan, ResultBars } from './BentoFigures';
import css from './ad-bento.module.css';

// 'What we do' on the Advertising page: five sharp-edged tiles, each with a 3D
// figure of its own. Brand strategy, the idea the rest carry, gets the large
// black tile. A figure assembles when its tile is first seen.

// In the order the data lists the items
const TILES = [
  { area: css.ads, Figure: AdLayers },
  { area: css.stats, Figure: ResultBars },
  { area: css.ooh, Figure: Hoardings },
  { area: css.media, Figure: MediaPlan },
  { area: css.brand, Figure: CoreCube },
];

export function AdBento({ builds }: { builds: readonly { title: string; body: string }[] }) {
  return (
    <ul
      className={css.grid}
      role="list"
      style={{ '--sheen': 'url(#bento-sheen)', '--shade': 'url(#bento-shade)' } as CSSProperties}
    >
      {/* The light on the sides of the solid black forms */}
      <li className={css.paints} aria-hidden="true">
        <svg focusable="false">
          <defs>
            <linearGradient id="bento-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fafafa" />
              <stop offset=".5" stopColor="#8f8f8f" />
              <stop offset="1" stopColor="#dcdcdc" />
            </linearGradient>
            <linearGradient id="bento-shade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#6e6e6e" />
              <stop offset=".5" stopColor="#c4c4c4" />
              <stop offset="1" stopColor="#3a3a3a" />
            </linearGradient>
          </defs>
        </svg>
      </li>
      {builds.map(({ title, body }, index) => {
        const { area, Figure } = TILES[index];
        return (
          <li key={title} className={`${css.tile} ${area}`} data-text-in>
            <h3>{title}</h3>
            <div className={css.figure} aria-hidden="true"><Figure /></div>
            <p>{body}</p>
          </li>
        );
      })}
    </ul>
  );
}
