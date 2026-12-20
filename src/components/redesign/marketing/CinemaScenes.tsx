import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type CSSProperties } from 'react';
import { ServiceFaq } from '@/components/redesign/ServiceFaq';
import type { MarketingService } from '@/data/redesign/marketingServices';
import { ColdOpenVideo, ScreeningPlayer } from './CinemaMedia';
import { PlatformMark } from './PlatformMark';
import css from './marketing.module.css';

function Still({ image, mobileImage, position }: { image: string; mobileImage?: string; position?: string }) {
  if (!mobileImage) return <Image src={image} alt="" fill sizes="100vw" className={css.still} style={{ objectPosition: position }} />;
  return (
    <picture>
      <source media="(max-width: 800px)" srcSet={mobileImage} />
      {/* The static export serves pre-sized WebP sources. */}
      <img src={image} alt="" loading="lazy" decoding="async" className={css.still} style={{ objectPosition: position }} />
    </picture>
  );
}

/** A heading whose words rise in one after another when its block is first seen */
function Words({ text }: { text: string }) {
  const words = text.split(' ');
  return <>{words.map((word, i) => <Fragment key={i}><span className={css.w} style={{ '--i': i } as CSSProperties}><span>{word}</span></span>{i < words.length - 1 ? ' ' : null}</Fragment>)}</>;
}

/** Text blocks that play their intro once; CinemaMotion marks them as they arrive */
const textIn = { 'data-text-in': '' };


function Bars() {
  return <div className={css.bars} aria-hidden="true"><i /><i /></div>;
}

export function ColdOpen({ headline, poster, mobilePoster, loop, mobileLoop, format }: MarketingService) {
  return (
    <header className={`${css.scene} ${css.cold}`} id="cold-open" data-cinema-scene>
      <div className={css.coldMedia}>
        <picture>
          {mobilePoster && <source media="(max-width: 700px)" srcSet={mobilePoster} />}
          {/* The static export serves the pre-sized WebP sources directly. */}
          <img src={poster} alt="" fetchPriority="high" width="1400" height="930" className={css.still} />
        </picture>
        {loop && <ColdOpenVideo source={loop} mobileSource={mobileLoop} />}
      </div>
      <div className={css.grade} aria-hidden="true" />
      <div className={css.heroScrim} aria-hidden="true" />
      <Bars />
      <div className={`${css.wrap} ${css.coldCopy} ${css.textIn}`} {...textIn}>
        <h1><Words text={headline} /></h1>
        <a href="#title-card" className={css.scrollCue}><span aria-hidden="true">↓</span> Scroll to roll</a>
      </div>
      {format === 'camera' && <span className={css.mediaNote}>{loop ? 'Motion study · Placeholder' : 'Illustrative film still'}</span>}
    </header>
  );
}

export function TitleCard({ service }: { service: MarketingService; number?: string }) {
  return (
    <section className={`${css.scene} ${css.titleCard} ${css.light}`} id="title-card" data-cinema-scene data-nav-light aria-labelledby="film-title">
      {service.joinIntro ? <div className={`${css.wrap} ${css.titleCopy} ${css.titleJoined} ${css.textIn}`} data-title-copy {...textIn}>
        <h2 id="film-title" className={css.titleEyebrow}>{service.title}</h2>
        <p className={css.titleLead}><Words text={service.opportunity.join(' ')} /></p>
        <p className={css.titleSub}>{service.subtext}</p>
      </div> : <div className={`${css.wrap} ${css.titleCopy} ${css.textIn}`} data-title-copy {...textIn}>
        <h2 id="film-title"><Words text={service.title} /></h2>
        <p>{service.subtext}</p>
      </div>}
    </section>
  );
}

/**
 * Act I: the opportunity as one statement on black, in the manner of the home
 * page's statement. Pinned while you scroll: the words are there on arrival,
 * hold, then drift up and dissolve in a scattered order. CinemaMotion drives each word.
 */
export function Opportunity({ service }: { service: MarketingService }) {
  return (
    <section id={service.titleCard === false ? 'title-card' : undefined} className={`${css.opportunity} ${css.light}`} data-cinema-scene data-opportunity data-nav-light aria-labelledby="opportunity-title">
      <div className={`${css.scene} ${css.opportunityStage}`} data-opportunity-stage>
        <Bars />
        <div className={`${css.wrap} ${css.opportunityCopy}`}>
          <h2 id="opportunity-title" className={css.srOnly}>The opportunity</h2>
          <p className={css.statement}>
            {service.opportunity.map((line) => <span key={line} className={css.statementLine}>
              {line.split(' ').map((word, i) => <Fragment key={i}><span data-statement-word>{word}</span>{' '}</Fragment>)}
            </span>)}
          </p>
        </div>
      </div>
    </section>
  );
}

export function ServiceStrip({ service }: { service: MarketingService }) {
  return (
    <section className={css.actTwo} data-cinema-scene data-film-strip aria-labelledby="film-strip-title">
      <div className={css.reelStage}>
        <div className={css.reelTrack} data-reel-track>
          {service.builds.map((shot, index) => (
            <article className={`${css.scene} ${css.reelShot}`} id={`film-shot-${index + 1}`} key={shot.title} data-film-shot>
              <div className={`${css.wrap} ${css.shotGrid}`}>
                <div className={`${css.shotCopy} ${css.textIn}`} {...textIn}>
                  <h3><Words text={shot.title} /></h3>
                  <p>{shot.body}</p>
                </div>
                <figure className={css.shotFrame} aria-hidden="true">
                  <div className={css.shotPicture}><Still image={shot.image} position={shot.position} /><div className={css.grade} /></div>
                  {service.format === 'camera' && <figcaption><span>SC. {String(index + 1).padStart(2, '0')} / {String(service.builds.length).padStart(2, '0')}</span><span>16:9 · 24 FPS</span></figcaption>}
                </figure>
              </div>
            </article>
          ))}
        </div>
        <div className={`${css.wrap} ${css.slate}`}>
          <div className={css.textIn} {...textIn}><h2 id="film-strip-title"><Words text="What we do" /></h2></div>
          <nav aria-label="Act II scenes">
            {service.builds.map(({ title }, index) => (
              <a key={title} href={`#film-shot-${index + 1}`} data-scene-link={index} aria-label={`0${index + 1} · ${title}`}>0{index + 1}</a>
            ))}
          </nav>
        </div>
        <Bars />
      </div>
    </section>
  );
}

function Billboard({ service }: { service: MarketingService }) {
  return (
    <>
      <Still {...service.builds[2]} />
      <div className={css.grade} aria-hidden="true" />
      <div className={css.deepScrim} aria-hidden="true" />
      <div className={`${css.wrap} ${css.signatureCopy} ${css.textIn}`} {...textIn}>
        <h2 id="signature-title"><Words text={service.signature} /></h2>
        <p>{service.signatureNote}</p>
      </div>
    </>
  );
}

function VerticalFeed({ service }: { service: MarketingService }) {
  return (
    <>
      <Still {...service.builds[1]} />
      <div className={css.grade} aria-hidden="true" />
      <div className={css.deepScrim} aria-hidden="true" />
      <div className={css.phone} aria-hidden="true">
        <div className={css.feedTrack}>
          {[service.builds[0], service.builds[1], service.builds[3]].map((shot) => <div key={shot.title}><Still {...shot} /></div>)}
        </div>
        <div className={css.phoneTop}><span>GEMSTRAT</span></div>
        <div className={css.phoneBottom}>
          <span><b data-feed-value="42800">42,800</b> Views</span>
          <span><b data-feed-value="8400">8,400</b> Likes</span>
        </div>
      </div>
      <div className={`${css.wrap} ${css.signatureCopy} ${css.textIn}`} {...textIn}>
        <h2 id="signature-title"><Words text={service.signature} /></h2>
        <p>{service.signatureNote}</p>
      </div>
    </>
  );
}

function Viewfinder({ service }: { service: MarketingService }) {
  return (
    <>
      <div className={css.focusPull}><Still {...service.builds[0]} /></div>
      <div className={css.deepScrim} aria-hidden="true" />
      <div className={css.viewfinder} aria-hidden="true">
        <div><span><i /> REC</span><span data-camera-clock>00:00:00</span></div>
        <div className={css.aspect}><span /><span /><span /><span /></div>
        <div><span>ISO 800</span><span>2.39:1 / 24 FPS</span></div>
      </div>
      <div className={`${css.wrap} ${css.signatureCopy} ${css.textIn}`} {...textIn}>
        <h2 id="signature-title"><Words text={service.signature} /></h2>
        <p>{service.signatureNote}</p>
      </div>
    </>
  );
}

export function Signature({ service }: { service: MarketingService }) {
  const Device = { billboard: Billboard, feed: VerticalFeed, camera: Viewfinder }[service.format];
  return (
    <section className={css.signature} data-cinema-scene data-signature data-device={service.format} aria-labelledby="signature-title">
      <div className={`${css.scene} ${css.signatureStage}`} data-signature-stage>
        <Device service={service} />
        <Bars />
      </div>
    </section>
  );
}

export function Results({ service }: { service: MarketingService }) {
  return (
    <section className={css.results} data-cinema-scene aria-labelledby="film-results">
      <div className={`${css.wrap} ${css.resultsSlate}`} id="screening">
        <div className={css.textIn} {...textIn}><h2 id="film-results"><Words text="The Results" /></h2></div>
        <p>Illustrative campaigns and sample metrics</p>
      </div>
      {service.campaigns.map(({ name, client, media, image, position, result, value, digits, suffix, idea }, index) => (
        <article className={css.screening} data-screening key={name} aria-labelledby={`screening-${index}`}>
          <div className={css.wrap}>
            <div className={css.screen} aria-hidden="true">
              <Still image={image} position={position} />
              <div className={css.grade} />
            </div>
            <div className={`${css.screenCopy} ${css.textIn}`} {...textIn}>
              <h3 id={`screening-${index}`}><Words text={name} /></h3>
              <p>{idea}</p>
              <p className={css.clientSlot}>{client ?? 'Client credit pending approval'}</p>
              <div className={css.screenAside}>
                <div className={css.metric}>
                  <strong>
                    <span className={css.srOnly}>{value.toFixed(digits)}{suffix}</span>
                    <span aria-hidden="true"><span data-screen-value={value} data-digits={digits}>{value.toFixed(digits)}</span>{suffix}</span>
                  </strong>
                  <span>{result}</span>
                </div>
                <ScreeningPlayer media={media} title={name} />
              </div>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export function Press({ testimonial }: Pick<MarketingService, 'testimonial'>) {
  return (
    <section className={css.press} data-cinema-scene aria-labelledby="film-press">
      <div className={`${css.wrap} ${css.textIn}`} {...textIn}>
        <h2 id="film-press" className={css.srOnly}>Reviews &amp; press</h2>
        <blockquote><Words text={`“${testimonial?.quote ?? '[Approved client quote]'}”`} /></blockquote>
        <p>{testimonial ? `${testimonial.name}, ${testimonial.company}` : 'Testimonial placeholder / Client name and company pending'}</p>
      </div>
    </section>
  );
}

export function Credits({ service, next }: { service: MarketingService; next: MarketingService }) {
  return (
    <section className={css.credits} data-cinema-scene aria-labelledby={service.credits !== false ? 'credits-title' : undefined} aria-label={service.credits !== false ? undefined : 'Start a project'}>
      <div className={`${css.creditsTimeline} ${service.credits === false ? css.noCredits : ''}`} data-credits>
        <div className={`${css.scene} ${css.creditsStage}`}>
          {service.credits !== false && <div className={`${css.wrap} ${css.creditRoll}`}>
            <h2 id="credits-title">Directed by GEMSTRAT</h2>
            <ul role="list">{service.builds.map(({ title }) => <li key={title}>{title}</li>)}</ul>
            <ul className={css.platforms} aria-label="Production and distribution platforms">
              {service.platforms.map((name) => <li key={name}><PlatformMark name={name} /></li>)}
            </ul>
          </div>}
          <div className={`${css.wrap} ${css.creditCTA}`}>
            <p>Your story is next.</p>
            <Link href="/contact" prefetch={false} className={css.project}>Start a project <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
      <Link className={css.trailer} href={`/services/${next.slug}`} prefetch={false}>
        <Still image={next.poster} mobileImage={next.mobilePoster} />
        <div className={css.deepScrim} aria-hidden="true" />
        <div className={css.wrap}>
          <strong>{next.title}</strong>
          <span className={css.trailerArrow} aria-hidden="true">→</span>
        </div>
      </Link>
    </section>
  );
}

export function BehindTheScenes({ service }: { service: MarketingService }) {
  return (
    <section className={css.faq} data-cinema-scene aria-labelledby="film-faq">
      <div className={`${css.wrap} ${css.textIn}`} {...textIn}>
        <h2 id="film-faq"><Words text="Behind the scenes" /></h2>
        <ServiceFaq items={service.faqs} iconClassName={css.plus} />
      </div>
    </section>
  );
}
