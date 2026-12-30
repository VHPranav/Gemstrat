'use client';

import Link from 'next/link';
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';
import type { Service } from '@/data/redesign/content';
import { articles } from '@/data/redesign/content';
import type { ServiceDetails } from '../serviceDetails';
import { CASES } from '../theoryContent';
import { isStill, span, useFrame } from '../serviceMotion';
import { Related } from '../ServiceTemplate';
import { pageFor, type Page } from './peoplePages';
import { Stage } from './Stage';
import { CHART, LEADERS, TEAM } from './scenes';
import css from './people.module.css';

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

const Arrow = () => <span aria-hidden="true">→</span>;


// ---------------------------------------------------------------------------

/** An org chart that builds itself, then keeps changing shape */
function OrgChart() {
  const [shape, setShape] = useState(0);
  useEffect(() => {
    if (isStill()) return;
    const timer = setInterval(() => setShape((i) => (i + 1) % CHART.length), 3600);
    return () => clearInterval(timer);
  }, []);
  return <Stage scene={CHART[shape]} kind="blocks" viewBox="104 92 412 222" />;
}

export function PeopleHero({ service }: { service: Service }) {
  const page = pageFor(service.slug);
  return <Part as="section" className={`${css.hero} ${css.people}`} id="overview" data-nav-light>
    <div className={css.frame}>
      <div className={css.heroGrid}>
        <div className={`${css.heroChart} ${css.lift}`} style={delay(.1)}>
          <OrgChart />
        </div>
        <h1>{rise(service.headline, .25, .06)}</h1>
        <div className={css.heroAside}>
          <p className={css.lift} style={delay(.6)}>{service.intro}</p>
          <div className={`${css.actions} ${css.lift}`} style={delay(.72)}>
            <Link href="/contact" prefetch={false} className={css.pillDark}>Talk to us <Arrow /></Link>
            <a href="#approach" className={css.pillLight}>How we work <Arrow /></a>
          </div>
        </div>
      </div>
      <p className={css.wordmark} data-wordmark={page.wordmark} aria-hidden="true" style={{ '--wordmark': page.wordmarkSize } as CSSProperties}>
        {page.wordmark.split('').map((l, i) => <span key={i} className={css.letter} style={delay(.15 + i * .07)}><span>{l}</span></span>)}
      </p>
    </div>
  </Part>;
}

// ---------------------------------------------------------------------------


/** The usual people problems drift up past a held statement */
function Problems({ page }: { page: Page }) {
  const root = useRef<HTMLElement>(null);
  useFrame(root, el => {
    const track = el.querySelector<HTMLElement>('[data-track]')!;
    if (isStill() || window.innerWidth <= 760) { track.style.transform = ''; return; }
    const vh = window.innerHeight;
    const r = el.getBoundingClientRect();
    const t = span(-r.top, 0, Math.max(1, r.height - vh));
    // From just below the screen to just above it
    track.style.transform = `translate3d(0, ${(vh - t * (track.offsetHeight + vh)).toFixed(1)}px, 0)`;
  });
  return <section className={css.problems} ref={root} aria-labelledby="people-problem">
    <div className={css.problemsStage}>
      <div className={`${css.frame} ${css.problemsFrame}`}>
        <Part className={css.problemsTitle}>
          <h2 id="people-problem">{rise(page.statement, 0, .06)}</h2>
        </Part>
        <ul className={css.problemTrack} data-track>
          {page.problems.map((p, i) => <li key={p.title} className={css.problem} data-pos={i}>
            <h3>{p.title}</h3>
            <p>{p.body}</p>
          </li>)}
        </ul>
      </div>
    </div>
  </section>;
}

// ---------------------------------------------------------------------------

/** The approach: the principle on the left, the three stages on the right */
function Principle({ page, steps, words }: { page: Page; steps: Service['steps']; words: string[] }) {
  return <section className={css.band} id="approach" data-nav-light>
    <div className={css.frame}>
      <Part className={css.bandBox}>
        <div className={css.bandCopy}>
          <h2>{rise(page.principle.title, 0)}</h2>
          <p className={css.lift} style={delay(.3)}>{page.principle.body}</p>
        </div>
        <ol className={css.bandSteps}>
          {steps.map((s, i) => <li key={s.title} className={css.lift} style={delay(.2 + i * .12)}>
            <span>{s.title}</span>
            <strong>{words[i] ?? s.title}</strong>
          </li>)}
        </ol>
      </Part>
    </div>
  </section>;
}

// ---------------------------------------------------------------------------


/** The six areas: one team of twelve that regroups for each. On wide screens
    the stage holds while the list moves on; otherwise each area has its own */
/** The drawing beside each of the six areas: the two pages have their own */
const teamArt = (i: number) => <Stage scene={TEAM[i % TEAM.length]} kind="people" viewBox="90 22 440 308" />;
const leaderArt = (i: number) => <Stage scene={LEADERS[i % LEADERS.length]} kind="people" viewBox="140 85 340 215" />;

function Areas({ page, items, art }: { page: Page; items: ServiceDetails['covers']; art: (i: number) => ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  useFrame(root, el => {
    const pin = el.querySelector<HTMLElement>('[data-pin]')!;
    const r = pin.getBoundingClientRect();
    const run = r.height - window.innerHeight;
    if (run > 0) setCurrent(Math.min(items.length - 1, Math.max(0, Math.floor((-r.top / run) * items.length))));
  });
  const jump = (i: number) => {
    const r = root.current!.querySelector<HTMLElement>('[data-pin]')!.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + ((r.height - window.innerHeight) * (i + .5)) / items.length, behavior: 'smooth' });
  };
  return <section className={css.team} id="covers" ref={root} data-nav-light>
    <div className={css.teamPin} data-pin>
      <div className={css.teamView}>
        <div className={css.teamCopy}>
          <h2>{page.areas.title}</h2>
          <p>{page.areas.body}</p>
          <ol>
            {items.map((item, i) => <li key={item.title} data-on={i === current || undefined}>
              <h3><button type="button" onClick={() => jump(i)} aria-current={i === current || undefined}>{item.title}</button></h3>
              <div><p>{item.body}</p></div>
            </li>)}
          </ol>
        </div>
        <div className={css.teamStage}>
          {art(current)}
        </div>
      </div>
    </div>

    <div className={css.teamStack}>
      <h2>{page.areas.title}</h2>
      <p>{page.areas.body}</p>
      <ul>
        {items.map((item, i) => <li key={item.title}>
          {art(i)}
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}

// ---------------------------------------------------------------------------

/** A number that counts up the first time it is seen */
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || isStill()) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / 1400);
        el.textContent = String(Math.round(to * (1 - (1 - k) ** 3)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: .6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);
  return <span ref={ref}>{to}</span>;
}

/** Cases, each led by its results in large type */
function Cases({ page }: { page: Page }) {
  const list = page.cases.order.map(slug => CASES.find(c => c.slug === slug)).filter(c => !!c);
  if (!list.length) return null;
  return <section className={css.cases} id="results">
    <div className={css.frame}>
      <Part className={css.casesHead}>
        <h2>{rise(page.cases.title, 0)}</h2>
        <p className={css.lift} style={delay(.3)}>Illustrative cases showing how the work comes together.</p>
      </Part>
      <div className={css.caseGrid}>
        {list.map((c, i) => <Part as="article" key={c.slug} className={css.caseCard} style={delay(i * .12)}>
          <span className={css.tag}>{c.industry} · {c.location}</span>
          <dl className={css.results}>
            {c.figures.map(f => <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{'prefix' in f && f.prefix}<Count to={f.value} />{f.suffix && <small data-mark={f.suffix === '%' || undefined}>{f.suffix}</small>}</dd>
            </div>)}
          </dl>
          <h3>{c.title}</h3>
          <p>{c.result}</p>
          <Link href="/perspectives/case-studies" prefetch={false} className={css.textLink}>Read more <Arrow /></Link>
        </Part>)}
      </div>
    </div>
  </section>;
}

// ---------------------------------------------------------------------------

/** What you take away: four outputs, each tied to the stage it comes from */
function Outputs({ page, items, words }: { page: Page; items: ServiceDetails['deliverables']; words: string[] }) {
  // Priorities come from the first stage, the recommendations and plan from
  // the design stage, the roadmap from adoption
  const stage = (i: number) => words[Math.min(words.length - 1, i === 0 ? 0 : i === items.length - 1 ? 2 : 1)];
  return <section className={css.outputs} id="deliverables" data-nav-light>
    <div className={css.frame}>
      <Part className={css.outputsHead}>
        <h2>{rise('What you take away.', 0)}</h2>
        <p className={css.lift} style={delay(.3)}>{page.outputs}</p>
      </Part>
      <ul className={css.outputGrid}>
        {items.map((item, i) => <Part as="li" key={item.title} className={css.output} style={delay(i * .08)}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {words.length > 0 && <span className={css.outputStage}>↳ {stage(i)}</span>}
        </Part>)}
      </ul>
    </div>
  </section>;
}

// ---------------------------------------------------------------------------

function Questions({ faqs }: { faqs: ServiceDetails['faqs'] }) {
  return <section className={css.faq} id="faqs" data-nav-light>
    <div className={css.frame}>
      <div className={css.faqGrid}>
        <Part className={css.faqHead}>
          <h2>{rise('Everything to know before we start.', 0)}</h2>
          <p className={css.lift} style={delay(.3)}>Still have questions? <Link href="/contact" prefetch={false} className={css.textLink}>Contact us <Arrow /></Link></p>
        </Part>
        <div className={css.faqList}>
          {faqs.map((faq, i) => <Part as="details" key={faq.question} className={css.faqItem} style={delay(i * .06)} open={i === 0}>
            <summary>{faq.question}<i aria-hidden="true" /></summary>
            <p>{faq.answer}</p>
          </Part>)}
        </div>
      </div>
    </div>
  </section>;
}

// ---------------------------------------------------------------------------

function Reading({ page }: { page: Page }) {
  const list = page.reading.slugs.map(slug => articles.find(a => a.slug === slug)).filter(a => !!a);
  if (!list.length) return null;
  return <section className={css.reading} data-nav-light>
    <div className={css.frame}>
      <div className={css.readingGrid}>
        <Part className={css.readingHead}>
          <h2>{rise(page.reading.title, 0)}</h2>
          <p className={css.lift} style={delay(.3)}>{page.reading.body}</p>
          <Link href="/perspectives/insights" prefetch={false} className={`${css.textLink} ${css.lift}`} style={delay(.4)}>See more <Arrow /></Link>
        </Part>
        {list.map((a, i) => <Part as="article" key={a.slug} className={css.post} style={delay(i * .1)}>
          <Link href={`/perspectives/insights/${a.slug}`} prefetch={false}>
            <span className={css.postCategory}>{a.category}</span>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
            <span className={css.textLink}>Read more <Arrow /></span>
          </Link>
        </Part>)}
      </div>
    </div>
  </section>;
}

// ---------------------------------------------------------------------------

export function PeopleBody({ service, details }: { service: Service; details: ServiceDetails }) {
  const steps = details.steps ?? service.steps;
  const words = details.stepWords ?? [];
  const page = pageFor(service.slug);
  return <div className={css.people}>
    <Problems page={page} />
    <Principle page={page} steps={steps} words={words} />
    <Areas page={page} items={details.covers} art={service.slug === 'leadership-development' ? leaderArt : teamArt} />
    <Cases page={page} />
    <Outputs page={page} items={details.deliverables} words={words} />
    <Questions faqs={details.faqs} />
    <Reading page={page} />
    <div className={css.related}><Related service={service} connected={details.connected} /></div>
  </div>;
}
