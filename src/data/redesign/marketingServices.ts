type Five<T> = readonly [T, T, T, T, T];
type Visual = { image: string; mobileImage?: string; position?: string };
export type ScreeningMedia = { source: string; poster: string; captions: string; description: string };
type Campaign = Visual & {
  name: string;
  sector: string;
  client?: string;
  media?: ScreeningMedia;
  result: string;
  value: number;
  suffix: string;
  digits?: number;
  idea: string;
};
export type Platform = 'Meta' | 'Google' | 'TikTok' | 'YouTube' | 'LinkedIn' | 'Instagram' | 'Vimeo' | 'Adobe';
export type MarketingService = {
  slug: string;
  film: string;
  grade: string;
  wash: string;
  poster: string;
  mobilePoster?: string;
  heroArt?: string;
  /** A 3D scene in place of the hero picture, which stays as its fallback */
  heroScene?: 'billboards' | 'feed';
  loop?: string;
  mobileLoop?: string;
  opportunity: readonly [string, ...string[]];
  /** Set false to leave out the "Directed by" credit roll */
  credits?: boolean;
  /** Show the opportunity line inside the title card instead of its own section */
  joinIntro?: boolean;
  /** Show "What we do" as a bento grid in place of the film strip */
  bento?: boolean;
  /** Show "What we do" as a stack of film frames instead */
  reel?: boolean;
  /** Set false to leave out the title card (the opportunity scene follows the opening) */
  titleCard?: boolean;
  signature: string;
  signatureNote: string;
  metaTitle?: string;
  closing?: string;
  title: string;
  headline: string;
  subtext: string;
  description: string;
  format: 'billboard' | 'feed' | 'camera';
  builds: Five<Visual & { title: string; body: string; lineArt?: string; facts?: readonly (readonly [string, string])[] }>;
  campaigns: readonly [Campaign, Campaign] | readonly [Campaign, Campaign, Campaign];
  platforms: readonly Platform[];
  testimonial?: { quote: string; name: string; company: string };
  faqs: Five<readonly [string, string]>;
};

const experience = '/images/experience/';
const about = '/images/about/';
const cases = '/images/case-studies/';

function productionStill(name: string) {
  const base = `/images/marketing-film/production/${name}`;
  return { image: `${base}.webp`, mobileImage: `${base}-mobile.webp` };
}

export const marketingServices = {
  'advertising-marketing': {
    slug: 'advertising-marketing',
    film: 'The Campaign',
    grade: '#eeeeee',
    wash: '#4a4a4a',
    heroArt: '/images/marketing-film/advertising/hero-background.webp',
    heroScene: 'billboards',
    poster: '/images/marketing-film/advertising/hero.webp',
    opportunity: ['Visibility without impact is just noise.'],
    credits: false,
    titleCard: false,
    bento: true,
    signature: 'Own the glance.',
    signatureNote: 'One idea built to travel from street to screen.',
    metaTitle: 'Advertising & Marketing Agency for Business Growth | Gemstrat',
    closing: 'Turn attention into growth.',
    title: 'Advertising & Marketing',
    headline: 'Campaigns that cut through the noise.',
    subtext: 'Gemstrat blends bold creative ideas with data-backed insights to build advertising and marketing campaigns that engage your audience, turn interest into action and deliver real commercial value.',
    description: 'Gemstrat is an advertising and marketing agency creating online, outdoor and social media campaigns that turn visibility into measurable business growth.',
    format: 'billboard',
    builds: [
      { title: 'Digital ads', body: 'Online advertising on social media platforms that builds social media branding and drives action.', image: '/images/marketing-film/advertising/digital.webp', lineArt: '/images/marketing-film/advertising/line-art/digital-logo-drafting.webp' },
      { title: 'Campaign analytics', body: 'Track every result, from cost per lead to lifetime value, and back what works.', image: '/images/marketing-film/advertising/analytics.webp', lineArt: '/images/marketing-film/advertising/line-art/analytics.webp' },
      { title: 'Outdoor / OOH', body: 'Billboards and storefront ads built to be read at a glance and remembered.', image: '/images/marketing-film/advertising/outdoor.webp', lineArt: '/images/marketing-film/advertising/line-art/outdoor-drafting.webp' },
      { title: 'Media buying', body: 'Product advertising is a place where audiences pay attention, with spend adjusted in real time.', image: '/images/marketing-film/advertising/media.webp', lineArt: '/images/marketing-film/advertising/line-art/media-allocation-drafting.webp' },
      { title: 'Brand strategy', body: 'Find the one message people should remember and build every campaign around it.', image: '/images/marketing-film/advertising/brand.webp', lineArt: '/images/marketing-film/advertising/line-art/brand.webp' },
    ],
    campaigns: [
      { name: 'A launch made for the street', sector: 'Retail launch', client: '', image: experience + 'advertising-marketing.webp', mobileImage: '/images/marketing-film/advertising-marketing-small.webp', value: 1.2, suffix: 'M', digits: 1, result: 'illustrative impressions', idea: 'A new store launch pairs high-visibility outdoor placements with search ads that guide nearby shoppers straight to the opening.' },
      { name: 'The weekend worth booking', sector: 'Hospitality', client: '', image: cases + 'hospitality.jpg', value: 3.4, suffix: '×', digits: 1, result: 'illustrative return on ad spend', idea: 'Nearby travelers see a short offer built around a specific weekend, then land on an itinerary with a direct booking route.' },
    ],
    platforms: ['Meta', 'Google', 'YouTube', 'Instagram', 'LinkedIn'],
    faqs: [
      ['Can you manage both creative and media?', 'Yes, as a full-service advertising agency, Gemstrat develops the creative and manages media planning and buying, so strategy, design and placement work as one campaign.'],
      ['How much should we spend on media?', 'It depends on your audience size, geography, channels and goals. Budgets are set around clear targets, then optimized as performance data comes in.'],
      ['Can you run an outdoor and digital campaign together?', 'Yes, outdoor builds reach and recognition, while online advertising on social media platforms drives clicks and conversions. Planned together, each channel strengthens the other.'],
      ['How do you know which creative performs best?', 'Creative variations are tested against an agreed goal, such as cost per lead or sales, and real-time performance signals shift budget to the versions that deliver.'],
      ['Do we own the campaign artwork?', 'Ownership, usage rights and source file handover are agreed in the contract before work begins, so there are no surprises later.'],
    ],
  },
  'neo-marketing': {
    slug: 'neo-marketing',
    film: 'The Feed',
    grade: '#e2e2e2',
    wash: '#262626',
    heroArt: '/images/marketing-film/neo/hero-background.webp',
    heroScene: 'feed',
    poster: '/images/marketing-film/neo-marketing.webp',
    mobilePoster: '/images/marketing-film/neo-marketing-small.webp',
    opportunity: ['Show up. Stand out. Sell.'],
    credits: false,
    titleCard: false,
    bento: true,
    signature: 'Earn the next second.',
    signatureNote: 'Give each post a reason to stay in the feed.',
    metaTitle: 'Neo Marketing | Digital Marketing, SEO & Google Ads | Gemstrat',
    closing: 'Build demand. Grow community. Scale conversions.',
    title: 'Neo Marketing',
    headline: 'Smarter marketing. Measurable growth.',
    subtext: 'Digital marketing isn’t new, but how we use it is. Neo Marketing blends data-backed insights with platform-native creativity to drive measurable growth.',
    description: 'Neo Marketing by Gemstrat is data-driven digital marketing across SEO, Google Ads, social media marketing and creator campaigns, built for measurable growth.',
    format: 'feed',
    builds: [
      { title: 'AI-driven marketing', body: 'Real-time insights and AI-driven testing sharpen every message, with people guiding the creative.', image: '/images/marketing-film/neo/ai.webp', lineArt: '/images/marketing-film/neo/line-art/ai.webp' },
      { title: 'Influencer & creator', body: 'Creators chosen for audience fit, with content that feels native, not forced.', image: '/images/marketing-film/neo/creator.webp', lineArt: '/images/marketing-film/neo/line-art/creator.webp' },
      { title: 'Performance marketing', body: 'Google Ads, search engine marketing and every major online advertising platform, optimized for cost per lead.', image: '/images/marketing-film/neo/performance.webp', lineArt: '/images/marketing-film/neo/line-art/performance.webp' },
      { title: 'Social media', body: 'Social media marketing with a steady rhythm that keeps audiences coming back.', image: '/images/marketing-film/neo/social.webp', lineArt: '/images/marketing-film/neo/line-art/social.webp' },
      { title: 'Community', body: 'Marketing through social media that turns real conversations into lasting trust.', image: '/images/marketing-film/neo/community.webp', lineArt: '/images/marketing-film/neo/line-art/community.webp' },
    ],
    campaigns: [
      { name: 'A product launch in creators’ hands', sector: 'Consumer products', client: '', image: experience + '360-branding.webp', mobileImage: '/images/marketing-film/360-branding-small.webp', value: 2.4, suffix: '×', digits: 1, result: 'illustrative lift in engagement', idea: 'Creators share one clear product story in formats their followers already love to watch.' },
      { name: 'A second life for the best advice', sector: 'Education', client: '', image: about + 'strategy-notebook.webp', value: 680, suffix: 'K', result: 'illustrative organic reach', idea: 'The audience’s best questions become a short-form series that keeps organic reach growing.' },
    ],
    platforms: ['Instagram', 'TikTok', 'YouTube', 'Meta', 'LinkedIn', 'Google'],
    faqs: [
      ['Do we need to be on every platform?', 'No, the right platform for the right purpose matters more than being everywhere, so the focus stays on channels where your audience already spends time.'],
      ['How do you select creators?', 'By audience fit, content quality, past partnerships and genuine engagement, so every creator feels like a natural voice for the brand.'],
      ['Can you work with our in-house social team?', 'Yes, Gemstrat can run a full campaign or support your in-house team with strategy, creative and SMM marketing expertise where it helps most.'],
      ['How do you use AI in marketing?', 'To speed up research, testing and reporting, always with consented data and with people making the creative decisions.'],
      ['What do you report beyond likes?', 'The numbers that actually matter, from qualified leads and cost per lead to customer lifetime value, plus gains from SEO search optimization.'],
    ],
  },
  'film-content-production': {
    slug: 'film-content-production',
    film: 'The Production',
    grade: '#f7f7f7',
    wash: '#161616',
    poster: '/images/marketing-film/production/hero-background.webp',
    mobilePoster: '/images/marketing-film/production/hero-background-mobile.webp',
    opportunity: ['Make people feel the story.'],
    titleCard: false,
    signature: 'Find the moment.',
    signatureNote: 'Great film videography chases the moment that matters. Those real, unscripted details become marketing videos for business that people watch, share and remember.',
    title: 'Film & Content Production',
    metaTitle: 'Video Production Firm for Brand & Corporate Films | Gemstrat',
    headline: 'Stories, shot to be remembered.',
    subtext: 'Lights, camera, results. Gemstrat brings a consultant’s strategic thinking to every frame. As a strategy-led video production firm, it turns business goals into brand films, commercials and video content that spark emotion and move audiences to act.',
    description: 'Gemstrat brings consulting-grade strategy to the screen, producing brand films, corporate videos and marketing videos for businesses built around clear commercial goals.',
    closing: 'Let’s make something worth watching.',
    format: 'camera',
    reel: true,
    builds: [
      { title: 'Brand films', body: 'Cinematic brand films built around the one scene that captures who you are and makes audiences fall for your story.', ...productionStill('02-brand-films'), lineArt: '/images/marketing-film/production/line-art/brand-films-drafting.webp', facts: [['Built around', 'One scene'], ['Shows', 'Who you are'], ['Made for', 'Your audience']] },
      { title: 'Commercials', body: 'Punchy commercials that land the product and the promise in seconds, built to win attention on TV, digital and social.', ...productionStill('03-commercials'), lineArt: '/images/marketing-film/production/line-art/commercials-drafting.webp', facts: [['Length', 'Seconds'], ['Lands', 'Product and promise'], ['Runs on', 'TV, digital, social']] },
      { title: 'Corporate video', body: 'Corporate video production that brings real people, real processes and real achievements to life, earning trust from clients, investors and talent.', ...productionStill('04-corporate-video'), lineArt: '/images/marketing-film/production/line-art/corporate-video-drafting.webp', facts: [['Shows', 'People and processes'], ['Proves', 'Real achievements'], ['Made for', 'Clients, investors, talent']] },
      { title: 'Social content', body: 'Scroll-stopping video content shot for the vertical frame, packed with bold hooks and fast cutdowns for every platform.', ...productionStill('05-social-content'), lineArt: '/images/marketing-film/production/line-art/social-content-drafting.webp', facts: [['Shot', 'Vertical'], ['Built on', 'Bold hooks'], ['Cut for', 'Every platform']] },
      { title: 'Photography & post-production', body: 'Sharp photography and expert video editing services, from color grading to sound design, that give every frame a polished, premium finish.', ...productionStill('06-post-production'), lineArt: '/images/marketing-film/production/line-art/post-production-drafting.webp', facts: [['Shoot', 'Photography'], ['Edit', 'Colour and sound'], ['Finish', 'Premium']] },
    ],
    campaigns: [
      { name: 'The people behind the precision', sector: 'Brand film', client: 'Illustrative engagement', ...productionStill('07-campaign-precision'), value: 74, suffix: '%', result: 'illustrative completion rate', idea: 'Candid interviews and behind-the-scenes footage turn deep technical expertise into a corporate film that clients and new hires actually want to watch.' },
      { name: 'One shoot, a season of stories', sector: 'Social production', client: 'Illustrative engagement', ...productionStill('08-campaign-season'), value: 420, suffix: 'K', result: 'illustrative video views', idea: 'One power-packed shoot fuels an entire season of content, from a hero film to product demos and weeks of social posts.' },
    ],
    platforms: ['YouTube', 'Vimeo', 'Instagram', 'TikTok', 'Adobe'],
    faqs: [
      ['Can you take a film from idea to final delivery?', 'Absolutely, from the first spark of an idea to the final cut, every stage of film production is handled end to end, including the treatment, script, shoot, edit and delivery.'],
      ['How do you budget a shoot?', 'Based on the scope of the project. Cast, locations, crew, shooting days and post-production are all costed upfront, so the budget is clear before the cameras roll.'],
      ['Do you make vertical and short-form versions?', 'Yes, every shoot is planned for every screen, so each story looks just as powerful in vertical as it does in widescreen.'],
      ['Can you edit material we have already shot?', 'Yes, our video editing services breathe new life into existing footage, checking the visuals, audio and permissions before cutting it into a polished, high-impact film.'],
      ['Do you provide captions and usage rights?', 'Yes, caption languages, music licensing and talent usage rights are all agreed upfront, so every video is ready to share across every channel, worry-free.'],
    ],
  },
} satisfies Record<string, MarketingService>;

export function getMarketingService(slug: string) {
  const slugs = Object.keys(marketingServices) as (keyof typeof marketingServices)[];
  const index = slugs.findIndex((key) => key === slug);
  if (index < 0) return;

  const service: MarketingService = marketingServices[slugs[index]];
  return { service, number: String(index + 1).padStart(2, '0') };
}
