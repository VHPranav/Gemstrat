'use client';

import { useEffect, useRef } from 'react';
import { onScrollFrame } from '@/lib/scrollFrame';
import css from './expertise-hero.module.css';

// ---------------------------------------------------------------------------
// ExpertiseHero: big type
// One large headline; the word "disciplines" is a window onto the team
// photograph. On scroll the headline lifts away.
// ---------------------------------------------------------------------------

const PHOTO = '/images/case-studies/workforce.jpg';

export default function ExpertiseHero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    return onScrollFrame(() => {
      if (reduced.matches) return;
      const t = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / section.offsetHeight));
      section.style.setProperty('--p', t.toFixed(3));
    });
  }, []);

  return <section className={css.hero} ref={root} aria-label="What we do">
    <div className={css.copy}>
      <small className={css.eyebrow}>What we do</small>
      <h1 className={css.title}>
        <span className={css.line}>Different <span className={css.window} style={{ backgroundImage: `url(${PHOTO})` }}>disciplines.</span></span>
        <span className={css.line}>One connected practice.</span>
      </h1>
      <p className={css.intro}>Business, technology, brand and people, connected around your priorities.</p>
    </div>

    <span className={css.hint} aria-hidden="true">Scroll</span>
  </section>;
}
