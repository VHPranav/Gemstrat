'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import type { Service } from '@/data/redesign/content';
import type { ServiceDetails } from './serviceDetails';
import { ease, isStill, span, useFrame } from './serviceMotion';

import css from './luxe-showcase.module.css';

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
  // As the page scrolls away, the outer illustrations drift apart a little
  useFrame(root, el => {
    if (isStill()) return;
    const r = el.getBoundingClientRect();
    const t = span(-r.top, 0, r.height);
    el.style.setProperty('--drift', `${(t * 60).toFixed(1)}px`);
  });
  const cards = ['jet', 'yacht', 'estate'];
  return <Part as="section" className={css.hero} id="overview" data-nav-light>
    <div ref={root} className={css.heroInner}>
      <div className={css.heroTop}>
        <div>
          <h1><small>GEMSTRAT</small> {rise('LUXE', .1)}</h1>
        </div>
        <div className={css.heroAside}>
          <h2>{rise(service.headline, .15)}</h2>
          <p className={css.lift} style={delay(.35)}>{service.intro}</p>
          <div className={`${css.actions} ${css.lift}`} style={delay(.75)}>
            <Link href="/contact" prefetch={false} className={css.pillDark}>Request a private conversation <span aria-hidden="true">↗</span></Link>
            <a href="#covers" className={css.pillLight}>Explore our expertise ↓</a>
          </div>
        </div>
      </div>
      <div className={css.heroBand} aria-hidden="true">
      <div className={css.heroCards}>
        {cards.map((src, i) => <div key={src} className={`${css.heroCard} ${css.card}`} style={delay(.5 + i * .12)} data-side={i === 0 ? 'l' : i === 2 ? 'r' : undefined}>
          <Image src={`${PATH}${src}-line.webp`} alt="" fill sizes="(max-width: 760px) 90vw, 42vw" preload={i === 1} />
        </div>)}
      </div>
      </div>
    </div>
  </Part>;
}

const briefs = [
  ['yacht', 'A yacht for extended voyages'],
  ['jet', 'A jet for a specific route'],
  ['estate', 'A home on a secluded coast'],
  ['art', 'A work for a private collection'],
];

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
        {briefs.map(([image, label], i) => (
          <li key={image} data-concern data-pos={i}>
            <Image src={`${PATH}${image}-line.webp`} alt="" width={320} height={320} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>;
}

const gallery = ['yacht', 'jet', 'estate', 'motor', 'art', 'private'];

function Covers({ items }: { items: ServiceDetails['covers'] }) {
  const root = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useFrame(root, list => {
    if (window.innerWidth <= 760) return;
    const rows = Array.from(list.children);
    const index = rows.findIndex(row => row.getBoundingClientRect().bottom > window.innerHeight * .55);
    setActive(index < 0 ? rows.length - 1 : index);
  });
  return <section className={css.covers} id="covers" data-nav-light>
    <h2>What we source and arrange</h2>
    <div className={css.gallery}>
      <div className={css.preview}>
        {gallery.map((image, i) => (
          <Image key={image} src={`${PATH}${image}-line.webp`} width={1200} height={1200} alt="" data-visible={active === i} />
        ))}
      </div>
      <ol className={css.coverList} ref={root}>
        {items.map((item, i) => (
          <li key={item.title} data-selected={active === i} onMouseEnter={() => setActive(i)}>
            <Image src={`${PATH}${gallery[i]}-line.webp`} width={1200} height={1200} alt="" />
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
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
    <SplitList title="Our private client approach" body="From the first conversation to a clear next step, with one point of contact throughout." items={steps} />
    <SplitList id="deliverables" title="What you receive" body="Every engagement leaves you with something you can keep and act on." items={deliverables} />
  </section>;
}

function Faq({ faqs }: { faqs: ServiceDetails['faqs'] }) {
  return <section className={css.faq} id="faqs" data-nav-light>
    <div className={css.split}>
      <Part className={css.splitHead}>
        <h2>{rise('Private enquiries', 0)}</h2>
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
    <Closing title={service.cta.replace(/\.?$/, '.')} />
  </>;
}

