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
  headline: string;
  subtext: string;
  description: string;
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
    headline: 'We connect the systems your business runs on',
    subtext: 'Connect your tools, data and workflows so teams spend less time chasing information.',
    description: 'GEMSTRAT connects CRM, ERP, cloud systems and data with integrations and automation designed around how your teams work.',
    shareImage: '/images/experience/digital-solutions.webp',
    statement: 'When sales, finance and operations see different versions of an order, work stalls. We connect the systems behind those handoffs so teams can find the right information and act on it.',
    illustration: {
      name: 'System network',
      origin: [66, 222],
      nodes: [[151, 135], [275, 92], [409, 142], [482, 240], [391, 333], [275, 285], [152, 330], [275, 207]],
      path: 'M 66 222 L 151 135 L 275 92 L 409 142 L 482 240 L 391 333 L 275 285 L 152 330 L 66 222 L 275 207 L 151 135 L 275 285 L 275 92 L 275 207 L 409 142 L 391 333 L 482 240 L 275 207 L 152 330 L 152 372 Q 152 392 132 392 H 60 Q 40 392 40 412 V 440',
      details: 'M 66 222 h -23 m 108 -87 v -23 m 124 -20 v -20 m 134 70 17 -17 m 56 115 h 19 m -110 93 14 14 m -253 -17 -16 15',
    },
    builds: [
      { title: 'CRM / ERP', body: 'Give sales, finance and operations a shared view of customers, orders and inventory. We configure the workflows, migrate the records you need and clarify who owns each field.', highlight: 'M 151 135 L 275 207 L 275 92 M 136 120 h 30 v 30 h -30 z M 260 77 h 30 v 30 h -30 z' },
      { title: 'Automation', body: 'Take repeatable approvals, reminders and checks out of inboxes. Every workflow has a clear exception path and an owner who can step in when it fails.', highlight: 'M 66 222 L 151 135 L 275 285 M 51 207 h 30 v 30 h -30 z M 136 120 h 30 v 30 h -30 z' },
      { title: 'Cloud', body: 'Move services in stages with clear cutover and recovery plans. We design the environments, backups and monitoring your team needs to keep them running.', highlight: 'M 275 92 L 409 142 L 482 240 M 394 127 h 30 v 30 h -30 z M 467 225 h 30 v 30 h -30 z' },
      { title: 'Data & AI', body: 'Bring records into a trusted reporting layer with agreed definitions. Where AI can help, we set a baseline, define human review and test it on a specific task.', highlight: 'M 275 207 L 391 333 L 482 240 M 260 192 h 30 v 30 h -30 z M 376 318 h 30 v 30 h -30 z' },
      { title: 'Integrations', body: 'Connect systems with documented APIs and events. We plan for retries, duplicates and reconciliation so a missed update can be traced and recovered.', highlight: 'M 66 222 L 275 207 L 409 142 M 51 207 h 30 v 30 h -30 z M 394 127 h 30 v 30 h -30 z' },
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
      ['Can you work with our existing systems?', 'Yes. We start by checking what each system exposes through APIs, events or exports. That helps us decide where to integrate, where to adapt and where replacement would solve a genuine constraint.'],
      ['Do we have to replace our CRM or ERP?', 'We assess how well the current platform supports the work, what it costs to maintain and how easily it connects to the rest of your systems. We recommend replacement when the evidence supports it.'],
      ['How do you handle data migration?', 'We map fields and owners, clean duplicates, run a trial migration and reconcile the results. Before cutover we agree what to validate, who signs off and how to roll back.'],
      ['Where does AI fit?', 'We look for bounded tasks with a measurable baseline, suitable data and someone who can review the output. A supervised pilot tests whether the improvement justifies a wider rollout.'],
      ['Who supports the system after launch?', 'We hand over integration documentation, monitoring and recovery procedures. We can also agree ongoing support for failures, vendor changes and enhancements.'],
    ],
  },
  'web-development': {
    title: 'Web Development',
    headline: 'Websites engineered to perform',
    subtext: 'Fast, accessible websites with a publishing setup your team can run.',
    description: 'GEMSTRAT designs and builds corporate sites, e-commerce stores, portals, content platforms and campaign landing pages.',
    shareImage: '/images/experience/web-development.webp',
    statement: 'A website has two jobs: help visitors find what they came for, and give your team a reliable way to publish. We design those journeys together and test speed, access and search visibility before launch.',
    illustration: {
      name: 'Browser frame',
      origin: [83, 313],
      path: 'M 83 313 V 111 Q 83 101 93 101 H 472 Q 482 101 482 111 V 313 Q 482 323 472 323 H 93 Q 83 323 83 313 V 145 H 482 V 323 H 170 V 371 Q 170 392 149 392 H 60 Q 40 392 40 412 V 440',
      details: 'M 112 123 h 4 m 12 0 h 4 m 12 0 h 4 M 120 173 H 444 V 230 H 120 Z M 120 252 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z M 140 192 h 86 m -86 12 h 58 m 152 -9 h 72 m -72 13 h 45',
    },
    builds: [
      { title: 'Corporate websites', body: 'Make services, expertise and contact routes easy to find. We build modular sites that give communications teams room to grow without losing the structure.', highlight: 'M 120 173 H 444 V 230 H 120 Z M 140 192 h 86 m -86 12 h 58' },
      { title: 'E-commerce', body: 'Build product discovery, checkout and account journeys around real buying decisions. We connect stock, payment and fulfilment so the store works through to delivery.', highlight: 'M 120 252 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z m 115 0 h 94 v 44 h -94 z' },
      { title: 'Portals', body: 'Give clients, partners or employees a secure place to complete tasks, track requests and find records. We design permissions and empty, error and success states together.', highlight: 'M 120 173 h 94 v 123 h -94 z M 235 173 h 209 v 57 h -209 z' },
      { title: 'Content management', body: 'Give editors reusable blocks, sensible publishing permissions and a content model built around what they actually publish. We migrate the content worth carrying forward.', highlight: 'M 235 173 v 123 M 254 192 h 146 m -146 19 h 118 m -118 57 h 55 m -55 13 h 36' },
      { title: 'Landing pages', body: 'Build focused pages for launches, campaigns and paid traffic. We wire the form and conversion events, then check the first view on typical phones and connections.', highlight: 'M 120 173 H 444 V 230 H 120 Z M 339 190 h 87 v 25 h -87 z' },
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
      ['Can our team update the site?', 'Yes. We configure editing roles, reusable page sections and previews around your publishing workflow. Handover includes training for editors and administrators.'],
      ['How do you protect search rankings during a rebuild?', 'We audit important URLs, map redirects and carry forward relevant metadata. After launch we check indexing, broken links and priority pages for unexpected changes.'],
      ['Can you work with our existing CMS?', 'Yes, if it meets your publishing, security and integration needs. We assess the content model and editor workflow first and explain the trade-offs of keeping or migrating it.'],
      ['How do you test accessibility and speed?', 'We agree targets early, then check keyboard use, contrast, screen reader behaviour and mobile loading on representative pages. We prioritise fixing barriers in the main journeys before release.'],
      ['Who provides the website content?', 'We can work with your copy and assets or help plan and write them. We identify content owners and gaps before design so approvals do not block launch.'],
    ],
  },
  'app-development': {
    title: 'App Development',
    headline: 'Apps people keep coming back to',
    subtext: 'iOS, Android and web apps built around the tasks people return to do.',
    description: 'GEMSTRAT designs, builds and supports native iOS and Android apps, cross-platform apps and browser-based products.',
    shareImage: '/images/experience/app-development.webp',
    statement: 'People return to an app when it makes a recurring task easier. We test that task with the people who do it and build for the conditions they use it in, from slow connections to interruptions.',
    illustration: {
      name: 'Phone frame',
      origin: [189, 326],
      path: 'M 189 326 V 103 Q 189 82 210 82 H 357 Q 378 82 378 103 V 339 Q 378 360 357 360 H 210 Q 189 360 189 339 V 116 H 378 V 326 H 189 V 372 Q 189 392 169 392 H 60 Q 40 392 40 412 V 440',
      details: 'M 264 101 h 39 M 266 343 h 35 M 212 139 h 143 v 60 h -143 z M 226 155 h 48 m -48 14 h 71 m -71 14 h 40 M 212 217 h 143 v 35 h -143 z m 0 49 h 143 v 35 h -143 z M 230 235 h 65 m -65 49 h 65 m 27 -49 h 14 m -14 49 h 14',
    },
    builds: [
      { title: 'iOS apps', body: 'Build for iPhone and iPad with platform-native navigation, permissions and accessibility. We prepare releases for TestFlight and the App Store.', highlight: 'M 189 116 H 378 M 264 101 h 39 M 212 139 h 143 v 60 h -143 z' },
      { title: 'Android apps', body: 'Design for a range of devices, screen sizes and connection speeds. We test key flows on representative hardware and prepare staged releases through Google Play.', highlight: 'M 189 326 H 378 M 266 343 h 35 M 212 266 h 143 v 35 h -143 z' },
      { title: 'Cross-platform apps', body: 'Share code across iOS and Android where it makes maintenance simpler. We keep platform-specific behaviour where it improves the experience or makes better use of the device.', highlight: 'M 212 139 h 143 v 60 h -143 z M 212 217 h 143 v 35 h -143 z M 283 199 v 18' },
      { title: 'Web apps', body: 'Build browser-based tools for customers and teams who need broad access. We design accounts, permissions and workflows around the tasks they need to finish.', highlight: 'M 212 217 h 143 v 35 h -143 z m 0 49 h 143 v 35 h -143 z' },
      { title: 'Maintenance', body: 'Stay on top of crashes, OS updates and store requirements. We use diagnostics and user feedback to decide what to fix, measure or improve next.', highlight: 'M 226 180 h 20 l 14 -13 17 9 17 -21 16 12 h 24 M 230 235 h 65 m -65 49 h 65' },
    ],
    process: [
      'Find the task people repeat and the friction they face today.',
      'Choose the platforms and agree what the first release needs to do.',
      'Prototype core flows and test them with representative users.',
      'Build the app and APIs, including offline and failure states.',
      'Test on devices, run a beta and roll out in stages.',
      'Track crashes and usage, then prioritise the next release.',
    ],
    work: ['connected-guest-experience', 'connected-operating-model'],
    stack: ['Swift', 'Kotlin', 'Flutter', 'React', 'TypeScript', 'Firebase'],
    faqs: [
      ['Should we build native, cross-platform or for the web?', 'We look at how people access the product, whether it needs device features or offline access, and who will maintain it. That evidence guides the choice before we commit to a stack.'],
      ['Can the app connect to our existing systems?', 'Yes, where the systems expose suitable integrations. We review access, data contracts and security first, then prototype any critical integration before relying on it.'],
      ['How do you handle app store releases?', 'We prepare builds, listing assets and submission details, then run a beta and agree the rollout plan. We can publish into accounts your organisation controls.'],
      ['Who owns the code and store accounts?', 'We agree ownership and access at the start. Handover covers the source repository, build instructions and permissions for the services and accounts your organisation owns.'],
      ['What happens when iOS or Android changes?', 'A support arrangement can cover compatibility checks, security updates and store policy changes. We use crash reports and release data to prioritise urgent fixes.'],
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
