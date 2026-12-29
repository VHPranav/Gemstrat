import type { CSSProperties, ReactNode } from 'react';
import { AdLayers, CoreCube, Hoardings, MediaPlan, ResultBars } from './BentoFigures';
import { CineCamera, Cutdowns, Darkroom, Interview, Spot } from './FilmFigures';
import { Chip, Circle, Feed, Mic, Target } from './NeoFigures';
import css from './bento.module.css';

// 'What we do' as a bento grid: five sharp-edged tiles, each with a 3D figure of
// its own, one of them large and black. A figure assembles when its tile is first
// seen.

// For each page, in the order its data lists the items. Every page has one of
// each place: the tall tile, two along the top, one below and the large black one
const PAGES: Record<string, { area: string; Figure: () => ReactNode }[]> = {
  'advertising-marketing': [
    { area: css.tall, Figure: AdLayers },
    { area: css.first, Figure: ResultBars },
    { area: css.second, Figure: Hoardings },
    { area: css.low, Figure: MediaPlan },
    { area: css.big, Figure: CoreCube },
  ],
  'neo-marketing': [
    { area: css.big, Figure: Chip },
    { area: css.first, Figure: Mic },
    { area: css.second, Figure: Target },
    { area: css.tall, Figure: Feed },
    { area: css.low, Figure: Circle },
  ],
  'film-content-production': [
    { area: css.big, Figure: CineCamera },
    { area: css.first, Figure: Spot },
    { area: css.second, Figure: Interview },
    { area: css.tall, Figure: Cutdowns },
    { area: css.low, Figure: Darkroom },
  ],
};

export function Bento({ slug, builds }: { slug: string; builds: readonly { title: string; body: string }[] }) {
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
        const { area, Figure } = PAGES[slug][index];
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
