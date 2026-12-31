// What differs between the two People & Growth pages, which share one design
// (plain data, so the server route and the client page can both import it).

export type Page = {
  /** The oversized word under the hero and its responsive size */
  wordmark: string; wordmarkSize: string;
  statement: string;
  problems: { title: string; body: string }[];
  principle: { title: string; body: string };
  areas: { title: string; body: string };
  cases: { title: string; order: string[] };
  outputs: string;
  reading: { title: string; body: string; slugs: string[] };
};

/** What differs between the two People & Growth pages */
const PAGES: Record<string, Page> = {
  'people-strategy': {
    wordmark: 'people', wordmarkSize: '26vw',
    statement: 'Your strategy is moving. Your structure isn’t.',
    problems: [
      { title: 'Roles that no longer fit', body: 'Responsibilities have grown around people rather than the work, blurring accountability.' },
      { title: 'Skills the plan depends on', body: 'The capabilities the next growth phase needs are missing or sit in the wrong places.' },
      { title: 'Structures built for the last phase', body: 'Teams and reporting lines were designed for an earlier stage of the business.' },
      { title: 'Change that stops at the top', body: 'Leaders set the direction, but managers need more support to carry it through.' },
    ],
    principle: { title: 'People plans that follow the strategy.', body: 'Every person’s plan starts from the business direction, not HR processes, so workforce, structure and skills move with the strategy.' },
    areas: {
      title: 'Six areas, one people plan.',
      body: 'From workforce planning to HR strategy, each part of the work connects back to where the business is going.',
    },
    cases: { title: 'See what changes when people plans follow the strategy.', order: ['workforce-plan-for-growth', 'leaders-ready-for-whats-next'] },
    outputs: 'Every engagement leaves clear, written outputs that leaders, HR and managers can act on.',
    reading: { title: 'Ideas for your people plans.', body: 'Practical perspectives on capability, structure and change.', slugs: ['planning-for-adoption-before-launch', 'what-a-capability-map-helps-you-decide'] },
  },
  'leadership-development': {
    wordmark: 'leaders', wordmarkSize: '25vw',
    statement: 'The business is moving on. Leadership habits haven’t.',
    problems: [
      { title: 'Promoted, not prepared', body: 'Skilled specialists step into management roles before they have the leadership skills to match.' },
      { title: 'Training that stays in the room', body: 'Workshops inspire, but the new skills rarely make it back to the job.' },
      { title: 'Expectations nobody wrote down', body: 'Leaders aren’t sure what good leadership looks like in the organization.' },
      { title: 'No one ready for what comes next', body: 'Too few people are being prepared for the leadership roles that growth will demand.' },
    ],
    principle: { title: 'Leadership learning built around real work.', body: 'Every program is built around the real decisions leaders face, using behavioral science and adult learning principles to make training stick.' },
    areas: {
      title: 'Six areas, one leadership plan.',
      body: 'From first-time managers to executives, every leadership program is customized, never off-the-shelf.',
    },
    cases: { title: 'See what changes when leaders are ready.', order: ['leaders-ready-for-whats-next', 'workforce-plan-for-growth'] },
    outputs: 'Every program leaves clear, written outputs that leaders, HR and managers can keep using.',
    reading: { title: 'Ideas for developing leaders.', body: 'Practical perspectives on capability, learning and change.', slugs: ['planning-for-adoption-before-launch', 'what-a-capability-map-helps-you-decide'] },
  },
};

/** The services that use this design */
export const PEOPLE_PAGES = Object.keys(PAGES);
export const pageFor = (slug: string) => PAGES[slug] ?? PAGES['people-strategy'];
