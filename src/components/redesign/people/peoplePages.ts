// What differs between the two People & Growth pages, which share one design
// (plain data, so the server route and the client page can both import it).

export type Page = {
  /** The giant cropped word under the hero, and its size so it fills the grid */
  wordmark: string; wordmarkSize: string;
  tile: string;
  statement: string;
  problems: { title: string; body: string }[];
  principle: { title: string; body: string };
  areas: { title: string; body: string; images: string[] };
  cases: { title: string; order: string[] };
  outputs: string;
  reading: { title: string; body: string; slugs: string[] };
};

/** What differs between the two People & Growth pages */
const PAGES: Record<string, Page> = {
  'people-strategy': {
    wordmark: 'people', wordmarkSize: '31.5vw',
    tile: '/images/advantage/client-centric.webp',
    statement: 'Your strategy is moving. Your structure isn’t.',
    problems: [
      { title: 'Roles that no longer fit', body: 'Responsibilities grew around people rather than around the work the plan now needs.' },
      { title: 'Skills the plan depends on', body: 'The capabilities the next phase needs are missing, or sit in the wrong places.' },
      { title: 'Structures built for the last phase', body: 'Teams and reporting lines were shaped for a business you have since outgrown.' },
      { title: 'Change that stops at the top', body: 'Decisions are made, but managers lack what they need to carry them through.' },
    ],
    principle: { title: 'People plans that follow the strategy.', body: 'We start from the business direction rather than HR processes, and connect each people decision to what the business needs to achieve.' },
    areas: {
      title: 'Six areas, one people plan.',
      body: 'From workforce planning to HR strategy, each part of the work connects back to where the business is going.',
      images: ['/images/about/strategy-notebook.webp', '/images/about/tower-crane.webp', '/images/about/architect-drawing.webp', '/images/scaling/spiral-staircase.webp', '/images/about/momentum-runner.webp', '/images/about/boardroom.webp'],
    },
    cases: { title: 'See what changes when people plans follow the strategy.', order: ['workforce-plan-for-growth', 'leaders-ready-for-whats-next'] },
    outputs: 'Every engagement leaves clear, written outputs that leaders, HR and managers can act on.',
    reading: { title: 'Ideas for your people plans.', body: 'Practical perspectives on capability, structure and change.', slugs: ['planning-for-adoption-before-launch', 'what-a-capability-map-helps-you-decide'] },
  },
  'leadership-development': {
    wordmark: 'leaders', wordmarkSize: '30.2vw',
    tile: '/images/advantage/bespoke-strategy.webp',
    statement: 'The business is moving on. Leadership habits haven’t.',
    problems: [
      { title: 'Promoted, not prepared', body: 'People step into management for their expertise, then lead without the support to do it well.' },
      { title: 'Training that stays in the room', body: 'Workshops are well received, but little changes back at work.' },
      { title: 'Expectations nobody wrote down', body: 'Leaders are unsure what good leadership looks like in this organisation.' },
      { title: 'No one ready for what comes next', body: 'Few people are being prepared for the roles the next phase will need.' },
    ],
    principle: { title: 'Leadership learning built around real work.', body: 'Programmes are shaped around the decisions and situations your leaders face, with time to practise and a way to review what changes.' },
    areas: {
      title: 'Six areas, one leadership plan.',
      body: 'From first-time managers to executives, each part of the programme connects to what the business needs from its leaders.',
      images: ['/images/about/momentum-runner.webp', '/images/about/boardroom.webp', '/images/about/strategy-notebook.webp', '/images/scaling/spiral-staircase.webp', '/images/advantage/client-centric.webp', '/images/about/high-speed-train.webp'],
    },
    cases: { title: 'See what changes when leaders are ready.', order: ['leaders-ready-for-whats-next', 'workforce-plan-for-growth'] },
    outputs: 'Every programme leaves clear, written outputs that leaders, HR and managers can act on.',
    reading: { title: 'Ideas for developing leaders.', body: 'Practical perspectives on capability, learning and change.', slugs: ['planning-for-adoption-before-launch', 'what-a-capability-map-helps-you-decide'] },
  },
};

/** The services that use this design */
export const PEOPLE_PAGES = Object.keys(PAGES);
export const pageFor = (slug: string) => PAGES[slug] ?? PAGES['people-strategy'];
