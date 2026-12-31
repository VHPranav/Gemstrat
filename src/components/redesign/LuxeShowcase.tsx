'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import type { Service } from '@/data/redesign/content';
import type { ServiceDetails } from './serviceDetails';
import { Deliverables } from './ServiceTemplate';
import { ease, isStill, pinned, span, useFrame } from './serviceMotion';

import css from './luxe-showcase.module.css';

const PHOTOS = '/images/experience/luxe/';
/** Screens this upright only show the middle of a photograph */
const UPRIGHT = '(max-width: 760px) and (max-aspect-ratio: 3/5)';

/** A full-screen photograph, with a narrower copy for phones */
function Photo({ name, alt, eager }: { name: string; alt: string; eager?: boolean }) {
  return <picture>
    <source media={UPRIGHT} srcSet={`${PHOTOS}web/${name}-tall.webp`} />
    <Image src={`${PHOTOS}web/${name}.webp`} alt={alt} fill sizes="100vw" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} />
  </picture>;
}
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
  const shot = useRef<HTMLDivElement>(null);
  // The photo drifts inside its frame as the page scrolls past
  useFrame(shot, el => {
    if (isStill()) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--past', span(window.innerHeight - r.bottom, 0, r.height).toFixed(4));
  });
  const lines = service.headline.split(/(?<=\.)\s+/);
  return <Part as="section" className={css.hero} id="overview" data-nav-light>
    <div className={css.heroHead}>
      <h1>{lines.map((line, i) => <Fragment key={line}>{i > 0 && ' '}<span className={css.heroLine}>{rise(line, .1 + i * .15)}</span></Fragment>)}</h1>
      <div className={css.heroAside}>
        <p className={css.lift} style={delay(.45)}>{service.intro}</p>
        <div className={`${css.actions} ${css.lift}`} style={delay(.6)}>
          <Link href="/contact" prefetch={false} className={css.pillDark}>Request a private conversation <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </div>
    <div ref={shot} className={css.heroShot}>
      <Photo name="yacht" alt="A superyacht under way on open water" eager />
    </div>
  </Part>;
}

const briefs = [
  ['yacht', 'A yacht for extended voyages'],
  ['jet', 'A jet for a specific route'],
  ['estate', 'A home on a secluded coast'],
  ['art', 'A work for a private collection'],
];

/** The line takes the screen alone and fades; then the four requests come
 *  forward one at a time, the way "What you get" does on the other service pages */
function Statement() {
  return <Deliverables id="luxe-statement" items={briefs.map(([, title]) => ({ title, body: '' }))}
    art={briefs.map(([drawing]) => <Image key={drawing} src={`${PHOTOS}line-art/${drawing}-soft.webp`} alt="" fill sizes="100vw" />)} lead="When it matters most, the usual way rarely fits." leadClass={css.statementLine} />;
}

const gallery = ['yacht', 'jet', 'estate', 'motor', 'art', 'private'];

/** Each thing sourced gets the whole screen. While the stage stays put, the
 *  next photograph slides up over the last one and its name rolls into place */
function Covers({ items }: { items: ServiceDetails['covers'] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useFrame(track, el => {
    const still = isStill();
    const at = pinned(el) * items.length;
    // How far photograph i has slid up over the one before
    const shown = (i: number) => i === 0 ? 1 : i >= items.length ? 0 : still ? Number(at >= i) : ease(span(at, i - .35, i + .3));
    el.querySelectorAll<HTMLElement>('[data-shot]').forEach((shot, i) => {
      const up = shown(i);
      const over = shown(i + 1);
      shot.style.clipPath = `inset(${((1 - up) * 100).toFixed(2)}% 0 0 0)`;
      shot.style.filter = `brightness(${(1 - over * .8).toFixed(3)})`;
      // The camera keeps easing back for as long as the photograph is on screen
      if (!still) shot.querySelector('img')!.style.transform = `scale(${(1.2 - span(at, i - .35, i + 1.3) * .2).toFixed(4)})`;
    });
    setActive(Math.min(items.length - 1, Math.floor(at)));
  });
  const where = (i: number) => i === active ? 'on' : i < active ? 'past' : 'next';
  return <section className={css.covers} id="covers">
    <h2>What we source and arrange</h2>
    <div className={css.track} ref={track} style={{ '--n': items.length } as CSSProperties}>
      <div className={css.stage}>
        <div aria-hidden="true">
          {gallery.map((image, i) => <div key={image} className={css.shot} data-shot style={{ clipPath: i ? 'inset(100% 0 0 0)' : undefined }}>
            <Photo name={image} alt="" />
          </div>)}
        </div>
        <div className={css.caption}>
          <p className={css.count} aria-hidden="true">
            <span className={css.roll}>{items.map((item, i) => <span key={item.title} data-at={where(i)}>{i + 1}</span>)}</span>
            – {items.length}
          </p>
          <ol className={css.names}>
            {items.map((item, i) => <li key={item.title} data-at={where(i)}>
              <h3 className={css.roll}><span data-at={where(i)}>{item.title}</span></h3>
              <p>{item.body}</p>
            </li>)}
          </ol>
        </div>
      </div>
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
    <SplitList title="Our private client approach" body="With Gemstrat Luxe, one point of contact guides every step, from the first conversation to a closed deal." items={steps} />
    <SplitList id="deliverables" title="What you receive" body="Every Gemstrat Luxe engagement brings clarity at each stage of the acquisition." items={deliverables} />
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
