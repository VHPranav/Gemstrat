import { Fragment, type CSSProperties } from 'react';
import css from './utility-hero.module.css';

type Props = { title: string; intro: string; action: { label: string; href: string } };

/** The opening of the contact, policy and sitemap pages: a very large line on
 *  white, then what the page is for and the way down it */
export function UtilityHero({ title, intro, action }: Props) {
  return <header className={css.hero} data-nav-light>
    <h1>{title.split(' ').map((word, i, all) => <Fragment key={i}><span className={css.word} style={{ '--d': `${(.08 + i * .06).toFixed(2)}s` } as CSSProperties}><span>{word}</span></span>{i < all.length - 1 ? ' ' : null}</Fragment>)}</h1>
    <div className={css.row}>
      <p>{intro}</p>
      <a href={action.href}>{action.label} <span aria-hidden="true">↓</span></a>
    </div>
  </header>;
}
