'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import type { Service } from '@/data/redesign/content';
import type { ServiceDetails } from './serviceDetails';
import { ease, isStill, span, useFrame } from './serviceMotion';
import { Related } from './ServiceTemplate';
import css from './luxe-showcase.module.css';

// ---------------------------------------------------------------------------
// Gemstrat Luxe: a light, editorial studio page in the house monochrome.
// Clean white sections with soft grey panels and one black chapter;
// square photo cards; headings that rise in word by word
// and cards that lift in as they arrive (once, on first sight). One part is
// scroll-linked: the concerns that slide in around the statement.
// ---------------------------------------------------------------------------

const PATH = '/images/experience/luxe/';
const pad = (n: number) => String(n).padStart(2, '0');
const delay = (s: number) => ({ '--d': `${s.toFixed(3)}s` }) as CSSProperties;

/** Words that rise in one after another, starting `at` seconds after the part arrives */
const rise = (text: string, at = 0, step = .05) =>
  text.split(' ').map((w, i, all) => <Fragment key={i}><span className={css.word} style={delay(at + i * step)}><span>{w}</span></span>{i < all.length - 1 ? ' ' : null}</Fragment>);

type PartProps = { as?: ElementType; className?: string; children: ReactNode; style?: CSSProperties; id?: string; open?: boolean } & Record<`data-${string}` | `aria-${string}`, string | boolean | undefined>;

/** A part of the page that plays its intro once, the first time it is seen */
function Part({ as: Tag = 'div', className, children, ...rest }: PartProps) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.setAttribute('data-in', '');
      io.disconnect();
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={className ? `${css.part} ${className}` : css.part} {...rest}>{children}</Tag>;
}


export function LuxeHero({ service }: { service: Service }) {
  const root = useRef<HTMLDivElement>(null);
  // As the page scrolls away, the outer cards drift apart a little
  useFrame(root, el => {
    if (isStill()) return;
    const r = el.getBoundingClientRect();
    const t = span(-r.top, 0, r.height);
    el.style.setProperty('--drift', `${(t * 60).toFixed(1)}px`);
  });
  const cards = [`${PATH}room.webp`, service.image, `${PATH}hero.webp`];
  return <Part as="section" className={css.hero} id="overview" data-nav-light>
    <div ref={root} className={css.heroInner}>
      <div className={css.heroTop}>
        <div>
          <h1>{rise(service.headline, .2, .06)}</h1>
        </div>
        <div className={css.heroAside}>
          <p className={css.lift} style={delay(.6)}>{service.intro}</p>
          <div className={`${css.actions} ${css.lift}`} style={delay(.75)}>
            <Link href="/contact" prefetch={false} className={css.pillDark}>Request a private conversation <span aria-hidden="true">↗</span></Link>
            <a href="#approach" className={css.pillLight}>How we work</a>
          </div>
        </div>
      </div>
      <div className={css.heroBand} aria-hidden="true">
      <div className={css.heroCards}>
        {cards.map((src, i) => <div key={src} className={`${css.heroCard} ${css.card}`} style={delay(.5 + i * .12)} data-side={i === 0 ? 'l' : i === 2 ? 'r' : undefined}>
          <Image src={src} alt="" fill sizes="(max-width: 760px) 80vw, 40vw" priority={i === 1} />
        </div>)}
      </div>
      </div>
    </div>
  </Part>;
}

const CONCERNS = [
  'Too many people, not enough clarity',
  'Requests passed from hand to hand',
  'Discretion left to chance',
  'No single point of contact',
  'Plans that never quite fit',
];

/** The statement, with the usual concerns sliding in around it as you scroll */
function Statement() {
  const root = useRef<HTMLElement>(null);
  useFrame(root, el => {
    const still = isStill();
    const r = el.getBoundingClientRect();
    const t = still ? 1 : span(window.innerHeight - r.top, window.innerHeight * .2, r.height * .85);
    el.querySelectorAll<HTMLElement>('[data-concern]').forEach((c, i) => {
      const p = ease(span(t, .08 + i * .1, .5 + i * .1));
      const from = i % 2 ? 1 : -1;
      c.style.transform = `translateX(${(from * (1 - p) * 38).toFixed(2)}vw)`;
      c.style.opacity = String(p);
    });
  });
  return <section className={css.statement} ref={root} data-nav-light aria-labelledby="luxe-statement">
    <div className={css.statementStage}>
      <Part className={css.statementTitle}>
        <h2 id="luxe-statement">{rise('When it matters most, the usual way rarely fits.', 0, .06)}</h2>
      </Part>
      <ul className={css.concerns}>
        {CONCERNS.map((c, i) => <li key={c} data-concern data-pos={i}><span>{c}</span></li>)}
      </ul>
    </div>
  </section>;
}

/**
 * What we cover: the heading holds on the left while the six areas pass on
 * the right. Each title fills with ink from left to right as it rises up the
 * screen, its divider draws across with it, and its line of detail settles
 * in once the title is nearly full. Tied to scroll, so it runs both ways.
 */
function Covers({ items }: { items: ServiceDetails['covers'] }) {
  const root = useRef<HTMLElement>(null);
  useFrame(root, el => {
    const still = isStill();
    const vh = window.innerHeight;
    el.querySelectorAll<HTMLElement>('[data-cover]').forEach(row => {
      const top = row.getBoundingClientRect().top;
      const p = still ? 1 : span(vh * .9 - top, 0, vh * .42);
      row.style.setProperty('--p', p.toFixed(4));
      row.style.setProperty('--detail', span(p, .55, 1).toFixed(3));
    });
  });
  return <section className={css.covers} ref={root} id="covers" data-nav-light>
    <div className={css.split}>
      <Part className={`${css.splitHead} ${css.coverHead}`}>
        <h2>{rise('Everything around you, handled.', 0)}</h2>
        <p className={css.lift} style={delay(.3)}>Six areas we look after, from the first conversation to the next step, coordinated by one point of contact.</p>
      </Part>
      <ol className={css.coverList}>
        {items.map(item => <li key={item.title} className={css.coverItem} data-cover>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>)}
      </ol>
    </div>
  </section>;
}

/** A heading on the left and numbered rows on the right, in the house split */
function SplitList({ id, title, body, items }: { id?: string; title: string; body?: string; items: { title: string; body: string }[] }) {
  return <div className={css.split} id={id}>
    <Part className={css.splitHead}>
      <h2>{rise(title, 0)}</h2>
      {body && <p className={css.lift} style={delay(.3)}>{body}</p>}
    </Part>
    <ol className={css.list}>
      {items.map((item, i) => <Part as="li" key={item.title} className={`${css.item} ${css.pairItem}`} style={delay(i * .08)}>
        <span className={css.num}>{pad(i + 1)}</span>
        <h3>{item.title}</h3>
        <p>{item.body}</p>
      </Part>)}
    </ol>
  </div>;
}

function HowWeWork({ steps, deliverables }: { steps: Service['steps']; deliverables: ServiceDetails['deliverables'] }) {
  return <section className={css.dark} id="approach">
    <SplitList title="Three steps, one conversation." body="From the first conversation to a clear next step, with one point of contact throughout." items={steps} />
    <SplitList id="deliverables" title="Clear, considered, in writing." body="Every engagement leaves you with something you can keep and act on." items={deliverables} />
  </section>;
}

function Faq({ faqs }: { faqs: ServiceDetails['faqs'] }) {
  return <section className={css.faq} id="faqs" data-nav-light>
    <div className={css.split}>
      <Part className={css.splitHead}>
        <h2>{rise('Questions.', 0)}</h2>
        <p className={css.lift} style={delay(.25)}>What people usually ask before a first conversation.</p>
      </Part>
      <div className={css.faqList}>
        {faqs.map((faq, i) => <Part as="details" key={faq.question} className={css.faqItem} style={delay(i * .06)} open={i === 0}>
          <summary>{faq.question}<i aria-hidden="true" /></summary>
          <p>{faq.answer}</p>
        </Part>)}
      </div>
    </div>
  </section>;
}

function Closing({ title }: { title: string }) {
  return <section className={css.closing} id="contact-luxe" aria-labelledby="luxe-closing">
    <Part className={css.closingInner}>
      <h2 id="luxe-closing">{rise(title, 0, .06)}</h2>
      <div className={css.closingAside}>
        <p className={css.lift} style={delay(.4)}>Every conversation is held in confidence.</p>
        <div className={`${css.actions} ${css.lift}`} style={delay(.55)}>
          <Link href="/contact" prefetch={false} className={css.pillWhite}>Request a private conversation <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </Part>
  </section>;
}

export function LuxeBody({ service, details }: { service: Service; details: ServiceDetails }) {
  const steps = details.steps ?? service.steps;
  return <>
    <Statement />
    <Covers items={details.covers} />
    <HowWeWork steps={steps} deliverables={details.deliverables} />
    <Faq faqs={details.faqs} />
    <div className={css.related}><Related service={service} connected={details.connected} /></div>
    <Closing title={service.cta.replace(/\.?$/, '.')} />
  </>;
}

