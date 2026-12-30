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
    opportunity: ['Give people one thing to remember.'],
    credits: false,
    titleCard: false,
    bento: true,
    signature: 'Own the glance.',
    signatureNote: 'One idea built to travel from street to screen.',
    title: 'Advertising & Marketing',
    headline: "Campaigns people can't scroll past.",
    subtext: 'Build one clear idea for the street, the screen and the moment someone is ready to act.',
    description: 'GEMSTRAT builds advertising campaigns from brand strategy and creative through media buying, outdoor, digital ads and measurement.',
    format: 'billboard',
    builds: [
      { title: 'Digital ads', body: 'Pair one hook with one action. Test the ad and where it sends people.', image: '/images/marketing-film/advertising/digital.webp', lineArt: '/images/marketing-film/advertising/line-art/digital-logo-drafting.webp' },
      { title: 'Campaign analytics', body: 'Track the actions that matter. Know which creative to cut and which to back.', image: '/images/marketing-film/advertising/analytics.webp', lineArt: '/images/marketing-film/advertising/line-art/analytics.webp' },
      { title: 'Outdoor / OOH', body: 'Design for the glance, the distance and the site. Make every word earn its space.', image: '/images/marketing-film/advertising/outdoor.webp', lineArt: '/images/marketing-film/advertising/line-art/outdoor-drafting.webp' },
      { title: 'Media buying', body: 'Buy the moments worth showing up for. Adjust spend when the response tells you to.', image: '/images/marketing-film/advertising/media.webp', lineArt: '/images/marketing-film/advertising/line-art/media-allocation-drafting.webp' },
      { title: 'Brand strategy', body: 'Find the one thing people should remember. Turn it into a message the campaign can prove.', image: '/images/marketing-film/advertising/brand.webp', lineArt: '/images/marketing-film/advertising/line-art/brand.webp' },
    ],
    campaigns: [
      { name: 'A launch made for the street', sector: 'Retail launch', image: experience + 'advertising-marketing.webp', mobileImage: '/images/marketing-film/advertising-marketing-small.webp', value: 1.2, suffix: 'M', digits: 1, result: 'illustrative impressions', idea: 'A storefront launch combines high-visibility outdoor placements with a paid search route for people looking for the opening.' },
      { name: 'The weekend worth booking', sector: 'Hospitality', image: cases + 'hospitality.jpg', value: 3.4, suffix: '×', digits: 1, result: 'illustrative return on ad spend', idea: 'Nearby travellers see a short offer built around a specific weekend, then land on an itinerary with a direct booking route.' },
    ],
    platforms: ['Meta', 'Google', 'YouTube', 'Instagram', 'LinkedIn'],
    faqs: [
      ['Can you manage both creative and media?', 'Yes. We can build the campaign and manage placements, or give your media team the plan and finished assets. We agree who owns budgets, accounts and approvals before launch.'],
      ['How much should we spend on media?', 'It depends on audience size, geography, channel costs and what you want to learn. We show a test budget and the assumptions behind a larger rollout before you commit.'],
      ['Can you run an outdoor and digital campaign together?', 'Yes. We plan for what each placement can do and use tools such as branded search trends or location comparisons to read the two together.'],
      ['How do you know which creative performs best?', 'We compare creative variations against an agreed action and baseline. Where spend and volume are sufficient, we design a test to isolate the effect of the idea or execution.'],
      ['Do we own the campaign artwork?', 'Usage, source files and handover are agreed in the scope. We identify any talent, stock or music licences and their limits before production.'],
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
    opportunity: ['Make something they decide to watch.'],
    credits: false,
    titleCard: false,
    bento: true,
    signature: 'Earn the next second.',
    signatureNote: 'Give each post a reason to stay in the feed.',
    title: 'Neo Marketing',
    headline: "Marketing built for what's next.",
    subtext: 'Make social, creators and paid media earn their place in the same plan.',
    description: 'GEMSTRAT plans social, creator, community and performance marketing programmes with transparent measurement and responsible personalisation.',
    format: 'feed',
    builds: [
      { title: 'AI-driven marketing', body: 'Test relevant messages with consented data. Keep editorial judgment with people.', image: '/images/marketing-film/neo/ai.webp', lineArt: '/images/marketing-film/neo/line-art/ai.webp' },
      { title: 'Influencer & creator', body: 'Cast for audience fit and point of view. Give creators room to sound like themselves.', image: '/images/marketing-film/neo/creator.webp', lineArt: '/images/marketing-film/neo/line-art/creator.webp' },
      { title: 'Performance marketing', body: 'Test the offer, hook and landing page together. Move spend when the results justify it.', image: '/images/marketing-film/neo/performance.webp', lineArt: '/images/marketing-film/neo/line-art/performance.webp' },
      { title: 'Social media', body: 'Give people a reason to return. Make a publishing rhythm your team can sustain.', image: '/images/marketing-film/neo/social.webp', lineArt: '/images/marketing-film/neo/line-art/social.webp' },
      { title: 'Community', body: 'Make conversation worth having. Turn recurring audience questions into useful content.', image: '/images/marketing-film/neo/community.webp', lineArt: '/images/marketing-film/neo/line-art/community.webp' },
    ],
    campaigns: [
      { name: 'A product launch in creators’ hands', sector: 'Consumer products', image: experience + '360-branding.webp', mobileImage: '/images/marketing-film/360-branding-small.webp', value: 2.4, suffix: '×', digits: 1, result: 'illustrative lift in engagement', idea: 'Creators get one product truth and the freedom to demonstrate it in a format their followers already watch.' },
      { name: 'A second life for the best advice', sector: 'Education', image: about + 'strategy-notebook.webp', value: 680, suffix: 'K', result: 'illustrative organic reach', idea: 'The most useful audience questions turn into a recurring short-form series, with follow-up answers informed by comments and saves.' },
    ],
    platforms: ['Instagram', 'TikTok', 'YouTube', 'Meta', 'LinkedIn', 'Google'],
    faqs: [
      ['Do we need to be on every platform?', 'We start with the places where your audience already participates and the formats you can sustain. A focused set of channels is easier to make useful and measure.'],
      ['How do you select creators?', 'We review audience fit, content quality, past partnerships, comments and disclosure practices. We agree rights, fees and evaluation before the brief goes out.'],
      ['Can you work with our in-house social team?', 'Yes. We can own a campaign or work alongside your team on planning, production and measurement. We agree who publishes, moderates and approves each piece.'],
      ['How do you use AI in marketing?', 'We use it where it can help with tasks such as grouping feedback, drafting variations or testing messages. We agree data permissions, brand rules and human review first.'],
      ['What do you report beyond likes?', 'We choose measures to fit the job, such as qualified reach, watch time, saves, replies, lead quality or purchases. The report connects those signals to a decision.'],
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

  const nextSlug = slugs[(index + 1) % slugs.length];
  const service: MarketingService = marketingServices[slugs[index]];
  return { service, number: String(index + 1).padStart(2, '0'), next: marketingServices[nextSlug] };
}
