import React from 'react';
import css from './GemstratAdvantage.module.css';

// The eight reasons, as a grid four across: a number and a round icon at
// the top of each, the title and its line at the foot. The whole section fits
// one screen, so the heading is in view with all of them
const ADVANTAGES: { title: string; line: string; icon: React.ReactNode }[] = [
  {
    title: 'Client-Centric, Always',
    line: 'Every engagement starts with listening closely, then building solutions side by side.',
    // the client at the centre
    icon: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="2.5" /><path d="M12 1.5v4M12 18.5v4M1.5 12h4M18.5 12h4" /></>,
  },
  {
    title: 'Industry Fluency',
    line: 'Fluent in modern markets, from fintech and healthcare to consumer tech, hospitality and manufacturing.',
    icon: <><path d="M3.5 5h17v11h-9l-5 4v-4h-3z" /><path d="M8 9h8M8 12h5" /></>,
  },
  {
    title: 'Global Reach, Local Pulse',
    line: 'A global consulting firm that understands every local market.',
    icon: <><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" /></>,
  },
  {
    title: 'Creative Meets Commercial',
    line: 'Bold ideas, always grounded in commercial reality.',
    icon: <><circle cx="8.5" cy="12" r="6" /><circle cx="15.5" cy="12" r="6" /></>,
  },
  {
    title: 'Bespoke Strategy, Zero Template',
    line: 'Each strategy is custom-built around the client’s goals, market and stage of growth.',
    icon: <><path d="M3 6h9M16 6h5M3 12h3M10 12h11M3 18h11M18 18h3" /><circle cx="14" cy="6" r="2" /><circle cx="8" cy="12" r="2" /><circle cx="16" cy="18" r="2" /></>,
  },
  {
    title: 'High-Velocity Execution',
    line: 'Strategies move quickly from plan to launch, so results arrive sooner.',
    icon: <path d="M13 2.5 5 13.5h5.5L10 21.5l9-12h-6z" />,
  },
  {
    title: 'Engineering & Design Synergy',
    line: 'Engineering precision and design excellence combine to deliver seamless, high-performing brand experiences.',
    icon: <><path d="M3.5 3.5h11v11h-11z" /><circle cx="15" cy="15" r="5.5" /></>,
  },
  {
    title: 'Measurable Commercial Impact',
    line: 'Every deliverable is measured against the growth metrics that matter most.',
    icon: <path d="M3 20.5h18M6 20.5v-6M12 20.5v-10M18 20.5v-16" />,
  },
];

export default function GemstratAdvantage() {
  return (
    <section id="advantage" className={css.section}>
      <div className={css.head}>
        <h2 className={`font-frama ${css.heading}`}>
          The Gemstrat
          <br />
          Advantage.
        </h2>
      </div>
      <ul className={css.grid}>
        {ADVANTAGES.map(({ title, line, icon }, i) => (
          <li key={title} className={css.card}>
            <div className={css.top}>
              <span className={css.number}>{String(i + 1).padStart(2, '0')}</span>
              <span className={css.badge} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                  {icon}
                </svg>
              </span>
            </div>
            <h3 className={`font-frama ${css.title}`}>{title}</h3>
            <p className={css.line}>{line}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
