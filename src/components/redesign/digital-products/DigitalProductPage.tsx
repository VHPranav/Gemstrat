import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ZIcon } from '@/components/navigation/ZIcon';
import { PageFooter } from '@/components/redesign/PageParts';
import { ServiceFaq } from '@/components/redesign/ServiceFaq';
import { CASES, formatFigure } from '@/components/redesign/theoryContent';
import { digitalProcess, digitalReasons, getDigitalProduct } from '@/data/redesign/digitalProducts';
import { BuildIllustration } from './BuildIllustration';
import { BuildMotion } from './BuildMotion';
import { TechnologyMark, technologyColor } from './TechnologyMark';
import css from './digital-products.module.css';

const appImageDirectory = '/images/app-development';
const appBuildImages = ['ios-apps', 'android-apps', 'cross-platform-apps', 'web-apps', 'maintenance'];

type Props = NonNullable<ReturnType<typeof getDigitalProduct>>;

function Arrow({ direction = '↗' }: { direction?: string }) {
  return <span aria-hidden="true">{direction}</span>;
}

export function DigitalProductPage({ slug, product, next }: Props) {
  const isAppDevelopment = slug === 'app-development';
  const figures = [
    { value: product.builds.length, label: 'Build disciplines' },
    { value: digitalProcess.length, label: 'Delivery stages' },
    { value: 1, label: 'Production handover' },
  ];
  const work = product.work.flatMap((slug) => CASES.filter((item) => item.slug === slug));
  return (
    <>
      <main className={css.page} id="digital-product">
        <BuildMotion />

        <header className={css.hero}>
          <div className={`${css.wrap} ${css.heroGrid}`}>
            <div className={css.heroCopy} data-hero-copy>
              <h1>{product.headline}</h1>
              <p className={css.heroSub}>{product.subtext}</p>
              <Link href="/contact" prefetch={false} className={css.button}>Start a project <Arrow /></Link>
            </div>
            {isAppDevelopment ? (
              <figure className={css.appHero} data-hero-diagram>
                <Image src={`${appImageDirectory}/hero.webp`} alt="" fill preload
                  sizes="(max-width: 410px) 90vw, (max-width: 620px) 360px, (max-width: 1440px) 44vw, 630px" />
              </figure>
            ) : <BuildIllustration product={product} hero />}
            <a href="#overview" className={css.explore}><Arrow direction="↓" /> Explore {product.title}</a>
          </div>
        </header>

        <div data-nav-light>
          <section className={`${css.wrap} ${css.section} ${css.overview}`} id="overview" aria-label="Overview">
            <p className={css.eyebrow} data-line-rail>{product.title}</p>
            <p className={css.statement} data-statement>
              {product.statement.split(' ').map((word, index) => (
                <span key={index}>{word}{' '}</span>
              ))}
            </p>
            <dl className={css.stats} data-stats>
              {figures.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    <span className={css.srOnly}>{value}</span>
                    <span aria-hidden="true" data-count={value}>{String(value).padStart(2, '0')}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={`${css.wrap} ${css.section} ${css.build}`} aria-labelledby="build-heading">
            <h2 id="build-heading">What we build</h2>
            <div className={css.buildGrid}>
              <div className={isAppDevelopment ? `${css.pinned} ${css.appPinned}` : css.pinned}>
                {isAppDevelopment ? (
                  <figure className={css.appBuildImages} data-build-diagram data-active="0">
                    {appBuildImages.map((image, index) => (
                      <Image key={image} src={`${appImageDirectory}/${image}.webp`} alt="" fill
                        sizes="(max-width: 620px) min(90vw, 38svh, 340px), (max-width: 1440px) 43vw, 640px"
                        data-panel={index} />
                    ))}
                  </figure>
                ) : <BuildIllustration product={product} />}
              </div>
              <ol className={css.buildList} role="list">
                {product.builds.map(({ title, body }, index) => (
                  <li key={title} data-build-item>
                    <span className={css.buildNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <div><h3>{title}</h3><p>{body}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={`${css.wrap} ${css.section} ${css.process}`} data-process aria-labelledby="process-heading">
            <h2 id="process-heading">How we work</h2>
            <ol className={css.steps} role="list">
              {digitalProcess.map((step, index) => (
                <li key={step}>
                  <span className={css.stepNode} data-line-node aria-hidden="true" />
                  <span className={css.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step}</h3>
                  <p>{product.process[index]}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className={`${css.wrap} ${css.section}`} aria-labelledby="work-heading">
            <div className={css.sectionHeader}>
              <h2 id="work-heading">Featured work</h2>
              <p>Illustrative cases and sample results.</p>
            </div>
            <div className={css.workGrid}>
              {work.map((item) => (
                <Link className={css.case} key={item.slug} href={`/theory-by-gemstrat#${item.slug}`} prefetch={false}>
                  <div className={css.caseImage}>
                    <Image src={item.image} alt="" fill sizes="(max-width: 620px) 90vw, 44vw" />
                    <span className={css.caseArrow}><Arrow /></span>
                  </div>
                  <div className={css.caseBody}>
                    <p className={css.eyebrow}>{item.industry} / {item.location}</p>
                    <h3>{item.title}</h3>
                    <p className={css.caseMetric}><strong>{formatFigure(item.figures[0])}</strong> {item.figures[0].label}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className={`${css.wrap} ${css.section}`} aria-labelledby="stack-heading">
            <div className={css.sectionHeader}>
              <h2 id="stack-heading">Tools we build with</h2>
              <p>We choose the stack to fit the product and the team that will run it.</p>
            </div>
            <ul className={css.stack} role="list">
              {product.stack.map((name) => (
                <li key={name} style={{ '--mark-color': technologyColor(name) } as CSSProperties}>
                  <TechnologyMark name={name} /><span>{name}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={`${css.wrap} ${css.section}`} aria-labelledby="why-heading">
            <h2 id="why-heading">Why GEMSTRAT</h2>
            <ol className={css.reasons} role="list">
              {digitalReasons.map(([title, body], index) => (
                <li key={title}>
                  <span className={css.buildNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <div><h3>{title}</h3><p>{body}</p></div>
                </li>
              ))}
            </ol>
          </section>

          <section className={`${css.wrap} ${css.section} ${css.faq}`} aria-labelledby="faq-heading">
            <h2 id="faq-heading">Frequently asked questions</h2>
            <ServiceFaq items={product.faqs} iconClassName={css.plus} />
          </section>
        </div>

        <section className={css.closing} aria-labelledby="closing-heading">
          <div className={`${css.wrap} ${css.closingGrid}`}>
            <div>
              <h2 id="closing-heading">Let’s build yours</h2>
              <Link href="/contact" prefetch={false} className={css.button}>Start a project <Arrow /></Link>
            </div>
            <div className={css.endMark}><span data-line-end aria-hidden="true" /><ZIcon /></div>
          </div>
        </section>

        <div className={css.next} data-nav-light>
          <Link className={css.wrap} href={`/services/${next.slug}`} prefetch={false}>
            <span className={css.eyebrow}>Next service</span><strong>{next.title}</strong><Arrow direction="→" />
          </Link>
        </div>
      </main>
      <PageFooter />
    </>
  );
}
