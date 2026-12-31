import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { services } from '@/data/redesign/content';
import { PageFrame, ServicePage } from '@/components/redesign/PageParts';
import { LegacyServiceHero, LegacyServiceTemplate } from '@/components/redesign/LegacyServiceMotion';
import { DigitalProductPage } from '@/components/redesign/digital-products/DigitalProductPage';
import { digitalProducts, getDigitalProduct } from '@/data/redesign/digitalProducts';
import { MarketingPage } from '@/components/redesign/marketing/MarketingPage';
import { getMarketingService, marketingServices } from '@/data/redesign/marketingServices';
import { serviceDetails } from '@/components/redesign/serviceDetails';
import { LuxeBody, LuxeHero } from '@/components/redesign/LuxeShowcase';
import { PeopleBody, PeopleHero } from '@/components/redesign/people/PeopleStrategy';
import { PEOPLE_PAGES } from '@/components/redesign/people/peoplePages';
import { AREA_SERVED, SITE } from '@/components/redesign/site';
export const dynamicParams = false;
// Structured data: the service, and its questions
function serviceSchema(slug: string, name: string, description: string, faqs: { question: string; answer: string }[]) {
 const schema = {
  '@context': 'https://schema.org',
  '@graph': [
   { '@type': 'Service', '@id': `${SITE}/services/${slug}#service`, name, url: `${SITE}/services/${slug}`, description, provider: { '@id': `${SITE}/#organization`, '@type': 'Organization', name: 'Gemstrat', url: SITE }, areaServed: AREA_SERVED.map(place => ({ '@type': 'Place', name: place })) },
   { '@type': 'FAQPage', '@id': `${SITE}/services/${slug}#faq`, mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })) },
  ],
 };
 return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll('<', '\\u003c') }} />;
}
export function generateStaticParams() {
 const slugs = new Set([...services.map(s => s.slug), ...Object.keys(digitalProducts), ...Object.keys(marketingServices)]);
 return [...slugs].map(slug => ({ slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
 const { slug } = await params;
 const digital = getDigitalProduct(slug)?.product;
 const marketing = getMarketingService(slug)?.service;
 if (digital || marketing) {
  const { title: name, description, headline } = (digital ?? marketing)!;
  const shareImage = digital?.shareImage ?? marketing!.poster;
  const title = digital?.metaTitle ?? marketing?.metaTitle ?? `${name} — GEMSTRAT`;
  return {
   metadataBase: new URL('https://gemstrat.com'),
   title,
   description,
   openGraph: {
    title, description, type: 'website', url: `/services/${slug}`, siteName: 'GEMSTRAT',
    images: [{ url: shareImage, alt: headline }],
   },
   twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  };
 }
 const service = services.find(s => s.slug === slug);
 const details = serviceDetails[slug];
 return { title: details?.metaTitle ?? `${service?.title ?? 'Service'} — Gemstrat`, description: details?.metaDescription ?? service?.intro };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
 const { slug } = await params;
 const digital = getDigitalProduct(slug);
 if (digital) return <DigitalProductPage key={slug} {...digital} />;
 const marketing = getMarketingService(slug);
 if (marketing) {
  const { title, description, faqs } = marketing.service;
  return <>
   {serviceSchema(slug, title, description, faqs.map(([question, answer]) => ({ question, answer })))}
   <MarketingPage key={slug} {...marketing} />
  </>;
 }
 const service = services.find(s => s.slug === slug); if (!service) notFound();
 // Services with their extra content written use the new template; the rest keep the older page for now
 const details = serviceDetails[slug];
 if (!details) return <ServicePage key={slug} service={service} />;
 const jsonLd = serviceSchema(slug, service.title, details.metaDescription ?? service.intro, details.faqs);
 if (slug === 'gemstrat-luxe') return <PageFrame key={slug} about hero={<LuxeHero service={service} />} category={service.group} title={service.headline} intro={service.intro} cta={false}>
  {jsonLd}
  <LuxeBody service={service} details={details} />
 </PageFrame>;
 // The H1 can differ from the headline the service cards show
 const hero = details.heroHeadline ? { ...service, headline: details.heroHeadline } : service;
 if (PEOPLE_PAGES.includes(slug)) return <PageFrame key={slug} about hero={<PeopleHero service={hero} />} category={service.group} title={hero.headline} intro={service.intro} ctaTitle={service.cta} ctaText={details.ctaText}>
  {jsonLd}
  <PeopleBody service={service} details={details} />
 </PageFrame>;
 return <PageFrame key={slug} about hero={<LegacyServiceHero service={hero} />} category={service.group} title={hero.headline} intro={service.intro} ctaTitle={service.cta} ctaText={details.ctaText} ctaTitleWidth={slug === 'ai-consulting' ? '9em' : undefined}>
  {jsonLd}
  <LegacyServiceTemplate service={service} details={details} />
 </PageFrame>;
}
