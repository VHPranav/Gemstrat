export const digitalProcess = ['Discover', 'Plan', 'Design', 'Build', 'Launch', 'Support'] as const;

export const digitalReasons = [
  ['We work from the task backwards', 'We observe how people work and where they get stuck. That gives us a concrete way to decide what the product needs to do first.'],
  ['Design and engineering stay together', 'The people designing the experience and the people building it make decisions together, while changes are still inexpensive.'],
  ['We test the parts that could fail', 'We agree how to check accessibility, speed and reliability up front, then test the critical journeys before release.'],
  ['Your team can take it forward', 'We agree ownership early and hand over the code, accounts and documentation your team needs to run the product.'],
] as const;

type Pair = readonly [string, string];
type Five<T> = readonly [T, T, T, T, T];

export type Technology = 'PostgreSQL' | 'Node.js' | 'Azure' | 'Docker' | 'Python' | 'GraphQL' |
  'Next.js' | 'React' | 'TypeScript' | 'Shopify' | 'WordPress' | 'Figma' |
  'Swift' | 'Kotlin' | 'Flutter' | 'Firebase';

export interface DigitalProduct {
  title: string;
  /** The page's <title>, where it differs from "Title — GEMSTRAT" */
  metaTitle?: string;
  headline: string;
  subtext: string;
  /** The page's meta description */
  description: string;
  /** Replaces the shared "Why GEMSTRAT" lines (digitalReasons) on this page */
  reasons?: readonly (readonly [string, string])[];
  /** The closing heading (default: "Let’s build yours") */
  closing?: string;
  shareImage: string;
  statement: string;
  illustration: {
    name: string;
    path: string;
    details: string;
    origin: readonly [number, number];
    nodes?: readonly (readonly [number, number])[];
  };
  builds: Five<{ title: string; body: string; highlight: string }>;
  process: readonly [string, string, string, string, string, string];
  work: readonly [string, string] | readonly [string, string, string];
  stack: readonly Technology[];
  faqs: Five<Pair>;
}

export const digitalProducts = {
  'digital-solutions': {
    title: 'Digital Solutions',
    metaTitle: 'Digital Transformation Solutions | CRM, ERP & Cloud | Gemstrat',
    headline: 'We connect the systems your business runs on',
    subtext: 'Gemstrat’s digital transformation solutions connect CRM, ERP, cloud and data, so teams spend less time chasing information and more time growing the business.',
    description: 'Gemstrat’s digital transformation solutions connect CRM, ERP, cloud and data through system integration and automation, giving teams one source of truth.',
    reasons: [
      ['We work from the task backwards', 'Every solution starts with how people actually work and where they get stuck. The technology follows.'],
      ['Design and engineering stay together', 'Designers and engineers work as one team from day one, so what gets designed is what gets built.'],
      ['We test the parts that could fail', 'Accessibility, speed and reliability are tested up front, so issues are caught before launch, not after.'],
      ['Your team can take it forward', 'Ownership is agreed early, and your team receives the code, documentation and runbooks to run it with confidence.'],
    ],
    closing: 'Let’s build your connected business.',
    shareImage: '/images/experience/digital-solutions.webp',
    statement: 'When teams work from different versions of the same data, decisions slow down. System integration services bring every tool onto one reliable source of truth.',
    illustration: {
      name: 'System network',
      origin: [66, 222],
      nodes: [[151, 135], [275, 92], [409, 142], [482, 240], [391, 333], [275, 285], [152, 330], [275, 207]],
      path: 'M 66 222 L 151 135 L 275 92 L 409 142 L 482 240 L 391 333 L 275 285 L 152 330 L 66 222 L 275 207 L 151 135 L 275 285 L 275 92 L 275 207 L 409 142 L 391 333 L 482 240 L 275 207 L 152 330 L 152 372 Q 152 392 132 392 H 60 Q 40 392 40 412 V 440',
      details: 'M 66 222 h -23 m 108 -87 v -23 m 124 -20 v -20 m 134 70 17 -17 m 56 115 h 19 m -110 93 14 14 m -253 -17 -16 15',
    },
    builds: [
      { title: 'CRM / ERP', body: 'CRM and ERP integration that gives sales, finance and operations one view of customers, orders and inventory.', highlight: 'M 151 135 L 275 207 L 275 92 M 136 120 h 30 v 30 h -30 z M 260 77 h 30 v 30 h -30 z' },
      { title: 'Automation', body: 'Business process automation for approvals, reminders and checks, with clear ownership when something fails.', highlight: 'M 66 222 L 151 135 L 275 285 M 51 207 h 30 v 30 h -30 z M 136 120 h 30 v 30 h -30 z' },
      { title: 'Cloud', body: 'Cloud migration services delivered in stages, with a cutover plan, backups and monitoring.', highlight: 'M 275 92 L 409 142 L 482 240 M 394 127 h 30 v 30 h -30 z M 467 225 h 30 v 30 h -30 z' },
      { title: 'Data & AI', body: 'Data and AI solutions that unify reporting and test AI on specific tasks, with human review.', highlight: 'M 275 207 L 391 333 L 482 240 M 260 192 h 30 v 30 h -30 z M 376 318 h 30 v 30 h -30 z' },
      { title: 'Integrations', body: 'API integration that links every system through documented APIs and recovers missed updates.', highlight: 'M 66 222 L 275 207 L 409 142 M 51 207 h 30 v 30 h -30 z M 394 127 h 30 v 30 h -30 z' },
    ],
    process: [
      'Map the systems, owners and handoffs that slow work down.',
      'Choose the first workflow and agree what improvement to measure.',
      'Define how data moves, who can access it and how exceptions are handled.',
      'Build integrations and test them against real workflow scenarios.',
      'Switch over in stages and reconcile records after each release.',
      'Monitor failures and give your team a runbook for recovery.',
    ],
    work: ['connected-operating-model', 'connected-guest-experience'],
    stack: ['PostgreSQL', 'Node.js', 'Azure', 'Docker', 'Python', 'GraphQL'],
    faqs: [
      ['Can you work with our existing systems?', 'Yes, every project starts by checking what each system can share through its APIs, then connecting them without disrupting daily work.'],
      ['Do we have to replace our CRM or ERP?', 'Not always, the current platform is assessed first, and better integration often delivers more value than a costly replacement.'],
      ['How do you handle data migration?', 'Step by step. Fields and owners are mapped, duplicates cleaned and a trial migration run before the final switch, with records checked after each release.'],
      ['Where does AI fit?', 'In clear, measurable tasks. AI is tested against a baseline on focused work, always with human review, before it scales.'],
      ['Who supports the system after launch?', 'Your team, fully equipped. Integration documentation, monitoring and recovery procedures are handed over, and Gemstrat can stay on for ongoing support.'],
    ],
  },
  'web-development': {
    title: 'Web Development',
    metaTitle: 'Web Development & Custom Website Design | Gemstrat',
    headline: 'Websites engineered to perform',
    subtext: 'Gemstrat’s web development delivers fast, secure custom websites with a publishing setup your team can run.',
    description: 'Gemstrat’s web development team builds fast, secure custom websites, Shopify stores and CMS websites, from custom web design to launch and support.',
    reasons: [
      ['We work from the task backwards', 'Every website starts with how visitors actually behave and where they get stuck. The design follows.'],
      ['Design and engineering stay together', 'Designers and engineers work as one team, so the site you approve is the site that launches.'],
      ['We test the parts that could fail', 'Accessibility, speed and reliability are tested up front, so issues are fixed before launch, not after.'],
      ['Your team can take it forward', 'Ownership is agreed early, and your team receives the code, accounts and documentation to run the site.'],
    ],
    closing: 'Let’s build your next website.',
    shareImage: '/images/experience/web-development.webp',
    statement: 'A website should help visitors find what they need and help the business grow. Our website development services combine clean code, clean design and a clear business goal.',
    illustration: {
      name: 'Browser frame',
      origin: [83, 313],
      path: 'M 83 313 V 111 Q 83 101 93 101 H 472 Q 482 101 482 111 V 313 Q 482 323 472 323 H 93 Q 83 323 83 313 V 145 H 482 V 323 H 170 V 371 Q 170 392 149 392 H 60 Q 40 392 40 412 V 440',
      details: 'M 112 123 h 4 m 12 0 h 4 m 12 0 h 4 M 120 173 H 444 V 230 H 120 Z M 120 252 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z M 140 192 h 86 m -86 12 h 58 m 152 -9 h 72 m -72 13 h 45',
    },
    builds: [
      { title: 'Corporate websites', body: 'Custom websites with a modular design that makes services easy to find and grows with your team.', highlight: 'M 120 173 H 444 V 230 H 120 Z M 140 192 h 86 m -86 12 h 58' },
      { title: 'E-commerce', body: 'Shopify store builds that connect product discovery, checkout, inventory and fulfillment.', highlight: 'M 120 252 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z' },
      { title: 'Portals', body: 'Secure enterprise portals where clients and teams can track requests and find records.', highlight: 'M 120 173 h 94 v 123 h -94 z M 235 173 h 209 v 57 h -209 z' },
      { title: 'Content management', body: 'CMS websites with a WordPress website builder, reusable blocks and clear publishing permissions.', highlight: 'M 235 173 v 123 M 254 192 h 146 m -146 19 h 118 m -118 57 h 55 m -55 13 h 36' },
      { title: 'Landing pages', body: 'Custom web design for focused campaign pages, with mobile-friendly forms and conversion tracking.', highlight: 'M 120 173 H 444 V 230 H 120 Z M 339 190 h 87 v 25 h -87 z' },
    ],
    process: [
      'Audit traffic, content and the journeys that matter to visitors.',
      'Agree the sitemap, content owners and performance targets.',
      'Prototype key templates and check them at real screen sizes.',
      'Build components, connect the CMS and migrate priority content.',
      'Test redirects, forms, analytics, accessibility and mobile speed.',
      'Train editors and review site health after launch.',
    ],
    work: ['connected-guest-experience', 'one-brand-every-touchpoint'],
    stack: ['Next.js', 'React', 'TypeScript', 'Shopify', 'WordPress', 'Figma'],
    faqs: [
      ['Can our team update the site?', 'Yes, editing roles, reusable page sections and previews are set up, so your team can publish without a developer.'],
      ['How do you protect search rankings during a rebuild?', 'Carefully, every important URL is audited, redirects are mapped and key metadata is carried forward, so rankings stay protected.'],
      ['Can you work with our existing CMS?', 'Yes, if it meets your publishing, security and integration needs. If not, a move to a better platform is planned with no loss of content.'],
      ['How do you test accessibility and speed?', 'Targets are agreed early, then keyboard use, contrast, screen readers and mobile speed are tested before every launch.'],
      ['Who provides the website content?', 'Either, existing copy and assets can be used, or Gemstrat can create new content written for search and conversion.'],
    ],
  },
  'app-development': {
    title: 'App Development',
    headline: 'Apps people keep coming back to',
    metaTitle: 'Mobile & Web App Development Services | Gemstrat',
    subtext: 'Mobile app development for iOS and Android, plus web apps, built around the tasks people return to every day.',
    description: 'Gemstrat’s app development team builds fast, secure iOS, Android, cross-platform and web apps, from first release to ongoing support.',
    shareImage: '/images/experience/app-development.webp',
    statement: 'People return to an app that makes a daily task easier. Gemstrat’s app development brings engineers and UI/UX experts together to build apps that are fast, secure and genuinely useful.',
    illustration: {
      name: 'Phone frame',
      origin: [189, 326],
      path: 'M 189 326 V 103 Q 189 82 210 82 H 357 Q 378 82 378 103 V 339 Q 378 360 357 360 H 210 Q 189 360 189 339 V 116 H 378 V 326 H 189 V 372 Q 189 392 169 392 H 60 Q 40 392 40 412 V 440',
      details: 'M 264 101 h 39 M 266 343 h 35 M 212 139 h 143 v 60 h -143 z M 226 155 h 48 m -48 14 h 71 m -71 14 h 40 M 212 217 h 143 v 35 h -143 z m 0 49 h 143 v 35 h -143 z M 230 235 h 65 m -65 49 h 65 m 27 -49 h 14 m -14 49 h 14',
    },
    builds: [
      { title: 'iOS apps', body: 'Native iPhone and iPad apps with accessible design, native navigation and App Store release support.', highlight: 'M 189 116 H 378 M 264 101 h 39 M 212 139 h 143 v 60 h -143 z' },
      { title: 'Android apps', body: 'Mobile application development for a wide range of Android devices, tested on real hardware.', highlight: 'M 189 326 H 378 M 266 343 h 35 M 212 266 h 143 v 35 h -143 z' },
      { title: 'Cross-platform apps', body: 'One shared codebase for iOS and Android, keeping native features where they matter.', highlight: 'M 212 139 h 143 v 60 h -143 z M 212 217 h 143 v 35 h -143 z M 283 199 v 18' },
      { title: 'Web apps', body: 'Web application development for browser-based tools with clear permissions and workflows.', highlight: 'M 212 217 h 143 v 35 h -143 z m 0 49 h 143 v 35 h -143 z' },
      { title: 'Maintenance', body: 'Ongoing support that fixes crashes, handles updates and keeps improving the app.', highlight: 'M 226 180 h 20 l 14 -13 17 9 17 -21 16 12 h 24 M 230 235 h 65 m -65 49 h 65' },
    ],
    process: [
      'Find the task people repeat and the friction they face today.',
      'Choose the platforms and agree what the first release needs to do.',
      'Prototype core flows and test them with representative users.',
      'Build the app and APIs, including offline and failure states.',
      'Test on devices, run a beta and roll out in stages.',
      'Track crashes and usage, then prioritize the next release.',
    ],
    reasons: [
      ['We work from the task backwards', 'Every app starts with the task people repeat most and where they get stuck. The features follow.'],
      ['Design and engineering stay together', 'Designers and engineers build side by side, so the app people test is the app that ships.'],
      ['We test the parts that could fail', 'Accessibility, speed and reliability are checked on real devices before release, not after.'],
      ['Your team can take it forward', 'Ownership is agreed early, and your team receives the code, store accounts and documentation.'],
    ],
    closing: 'Let’s build your app.',
    work: ['connected-guest-experience', 'connected-operating-model'],
    stack: ['Swift', 'Kotlin', 'Flutter', 'React', 'TypeScript', 'Firebase'],
    faqs: [
      ['Should we build native, cross-platform or for the web?', 'It depends on how people will use it. Native suits apps that need device features, cross-platform saves time across iOS and Android, and web app development fits browser-based tools. Every app is custom-built, not assembled from generic app building software.'],
      ['Can the app connect to our existing systems?', 'Yes, where your systems offer suitable integrations. Access and security are reviewed first, then the app connects through secure APIs.'],
      ['How do you handle app store releases?', 'End to end. Builds, store listings and submission details are prepared, then a beta runs before a staged rollout.'],
      ['Who owns the code and store accounts?', 'That’s agreed at the start. Handover covers the code, store accounts and documentation, so your team stays in control.'],
      ['What happens when iOS or Android changes?', 'A support plan can cover compatibility checks, security updates and store requirements, so the app keeps working with every new iOS and Android release.'],
    ],
  },
} satisfies Record<string, DigitalProduct>;

export function getDigitalProduct(slug: string) {
  const slugs = Object.keys(digitalProducts) as (keyof typeof digitalProducts)[];
  const index = slugs.findIndex((key) => key === slug);
  if (index < 0) return;

  const nextSlug = slugs[(index + 1) % slugs.length];
  return {
    slug: slugs[index],
    product: digitalProducts[slugs[index]] as DigitalProduct,
    number: String(index + 1).padStart(2, '0'),
    next: { slug: nextSlug, title: digitalProducts[nextSlug].title },
  };
}
