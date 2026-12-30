import type { CSSProperties } from 'react';
import { PageFooter } from '@/components/redesign/PageParts';
import { getMarketingService } from '@/data/redesign/marketingServices';
import { CinemaMotion } from './CinemaMotion';
import { BehindTheScenes, ColdOpen, Credits, Opportunity, Press, Results, ServiceBento, ServiceReel, ServiceStrip, Signature, TitleCard } from './CinemaScenes';
import css from './marketing.module.css';

type Props = NonNullable<ReturnType<typeof getMarketingService>>;

export function MarketingPage({ service, number, next }: Props) {
  return (
    <div className={css.shell}>
      <main id="marketing-service" className={css.page} data-grade={service.format} style={{ '--grade': service.grade, '--wash': service.wash } as CSSProperties}>
        <CinemaMotion />
        <ColdOpen {...service} />
        {service.titleCard !== false && <TitleCard service={service} number={number} />}
        {!service.joinIntro && <Opportunity service={service} />}
        {service.reel ? <ServiceReel service={service} /> : service.bento ? <ServiceBento service={service} /> : <ServiceStrip service={service} />}
        <Signature service={service} />
        <Results service={service} />
        <Press testimonial={service.testimonial} />
        <Credits service={service} next={next} />
        <BehindTheScenes service={service} />
      </main>
      <PageFooter />
    </div>
  );
}
