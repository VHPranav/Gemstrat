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
  loop?: string;
  mobileLoop?: string;
  opportunity: readonly [string, ...string[]];
  /** Set false to leave out the "Directed by" credit roll */
  credits?: boolean;
  /** Show the opportunity line inside the title card instead of its own section */
  joinIntro?: boolean;
  /** Set false to leave out the title card (the opportunity scene follows the opening) */
  titleCard?: boolean;
  signature: string;
  signatureNote: string;
  title: string;
  headline: string;
  subtext: string;
  description: string;
  format: 'billboard' | 'feed' | 'camera';
  builds: Five<Visual & { title: string; body: string; lineArt?: string }>;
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
    poster: '/images/marketing-film/advertising/hero.webp',
    opportunity: ['Give people one thing to remember.'],
    credits: false,
    titleCard: false,
    signature: 'Own the glance.',
    signatureNote: 'One idea built to travel from street to screen.',
    title: 'Advertising & Marketing',
    headline: "Campaigns people can't scroll past.",
    subtext: 'Build one clear idea for the street, the screen and the moment someone is ready to act.',
    description: 'GEMSTRAT builds advertising campaigns from brand strategy and creative through media buying, outdoor, digital ads and measurement.',
    format: 'billboard',
    builds: [
      { title: 'Digital ads', body: 'Pair one hook with one action. Test the ad and where it sends people.', image: '/images/marketing-film/advertising/digital.webp', lineArt: '/images/marketing-film/advertising/line-art/digital.webp' },
      { title: 'Campaign analytics', body: 'Track the actions that matter. Know which creative to cut and which to back.', image: '/images/marketing-film/advertising/analytics.webp', lineArt: '/images/marketing-film/advertising/line-art/analytics.webp' },
      { title: 'Outdoor / OOH', body: 'Design for the glance, the distance and the site. Make every word earn its space.', image: '/images/marketing-film/advertising/outdoor.webp', lineArt: '/images/marketing-film/advertising/line-art/outdoor.webp' },
      { title: 'Media buying', body: 'Buy the moments worth showing up for. Adjust spend when the response tells you to.', image: '/images/marketing-film/advertising/media.webp', lineArt: '/images/marketing-film/advertising/line-art/media.webp' },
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
    poster: '/images/marketing-film/neo-marketing.webp',
    mobilePoster: '/images/marketing-film/neo-marketing-small.webp',
    opportunity: ['Make something they decide to watch.'],
    credits: false,
    titleCard: false,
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
    opportunity: ['You can explain what you do.', 'Or show the moment it matters.', 'Some stories only work when you see them.'],
    signature: 'Find the moment.',
    signatureNote: 'Bring the detail that tells the story into focus.',
    title: 'Film & Content Production',
    headline: 'Stories, shot to be remembered.',
    subtext: 'Produce films, cutdowns and stills with a clear story and a deliberate point of view.',
    description: 'GEMSTRAT develops and produces brand films, commercials, corporate video, social content, photography and post-production.',
    format: 'camera',
    builds: [
      { title: 'Brand films', body: 'Find the scene that carries the story. Build the film around what it makes people feel.', ...productionStill('02-brand-films'), lineArt: '/images/marketing-film/production/line-art/brand-films-drafting.webp' },
      { title: 'Commercials', body: 'Make the product and promise clear in seconds. Plan the cutdowns before the shoot.', ...productionStill('03-commercials'), lineArt: '/images/marketing-film/production/line-art/commercials-drafting.webp' },
      { title: 'Corporate video', body: 'Put real people and processes on screen. Give each interview or explanation a clear job.', ...productionStill('04-corporate-video'), lineArt: '/images/marketing-film/production/line-art/corporate-video-drafting.webp' },
      { title: 'Social content', body: 'Shoot for the vertical frame. Capture alternate openings and clean space for captions.', ...productionStill('05-social-content'), lineArt: '/images/marketing-film/production/line-art/social-content-drafting.webp' },
      { title: 'Photography & post-production', body: 'Shoot for the layout. Finish motion and stills with a consistent grade, mix and asset list.', ...productionStill('06-post-production'), lineArt: '/images/marketing-film/production/line-art/post-production-drafting.webp' },
    ],
    campaigns: [
      { name: 'The people behind the precision', sector: 'Brand film', ...productionStill('07-campaign-precision'), value: 74, suffix: '%', result: 'illustrative completion rate', idea: 'Interviews and observed work turn a company’s technical promise into a short film about the people who keep it.' },
      { name: 'One shoot, a season of stories', sector: 'Social production', ...productionStill('08-campaign-season'), value: 420, suffix: 'K', result: 'illustrative video views', idea: 'A shot plan covers a hero edit, product demonstrations and vertical cutdowns in one production window.' },
    ],
    platforms: ['YouTube', 'Vimeo', 'Instagram', 'TikTok', 'Adobe'],
    faqs: [
      ['Can you take a film from idea to final delivery?', 'Yes. We can develop the treatment, produce the shoot and manage the edit, grade, sound and delivery. We agree review points before production.'],
      ['How do you budget a shoot?', 'We scope cast, locations, crew, shooting days, post-production and the versions you need. The estimate shows where choices in production or rights affect the total.'],
      ['Do you make vertical and short-form versions?', 'Yes. We plan framing and coverage for each format during pre-production, so shorter and vertical edits have their own composition and opening.'],
      ['Can you edit material we have already shot?', 'Yes. We review the footage, audio, permissions and delivery requirements first, then agree which versions and finishing work are feasible.'],
      ['Do you provide captions and usage rights?', 'We agree caption languages, music and talent rights, source files and master formats in the scope, including territory and duration where applicable.'],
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
