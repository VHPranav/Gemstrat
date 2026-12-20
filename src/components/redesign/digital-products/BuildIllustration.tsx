import type { DigitalProduct } from '@/data/redesign/digitalProducts';
import css from './digital-products.module.css';

export function BuildIllustration({ product, hero = false }: { product: DigitalProduct; hero?: boolean }) {
  const { illustration, builds } = product;

  return (
    <figure className={css.diagram} data-hero-diagram={hero || undefined} data-build-diagram={!hero || undefined} data-active="0">
      <svg viewBox="0 0 560 440" className={css.drawing} aria-hidden="true" focusable="false">
        <path className={css.guide} d="M 40 60 H 520 V 392 H 40 Z M 40 226 H 520 M 280 60 V 392" />
        <path className={css.crosshairs} d="M 32 60 h 16 m -8 -8 v 16 m 472 -8 h 16 m -8 -8 v 16 M 32 392 h 16 m -8 -8 v 16 m 472 -8 h 16 m -8 -8 v 16" />
        <path className={css.diagramDetails} d={illustration.details} />
        <path className={css.illustrationPath} d={illustration.path} pathLength="1" />
        {illustration.nodes?.map(([x, y]) => <circle key={`${x},${y}`} className={css.diagramNode} cx={x} cy={y} r="3" />)}
        {hero ? <circle className={css.diagramOrigin} cx={illustration.origin[0]} cy={illustration.origin[1]} r="4" /> : (
          builds.map(({ title, highlight }, index) => (
            <path key={title} className={css.highlight} data-highlight={index} d={highlight} />
          ))
        )}
      </svg>
      <figcaption className={css.diagramCaption}>
        <span>{illustration.name}</span>
        {!hero && (
          <span className={css.focusCaptions} aria-hidden="true">
            {builds.map(({ title }, index) => <span key={title} data-focus-caption={index}>{title}</span>)}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
