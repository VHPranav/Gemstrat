// Extra content for the service page template (ServiceTemplate.tsx).
// The basics (title, headline, intro, steps, image…) live in
// src/data/redesign/services.json; this adds what the template needs on
// top. Every service has an entry, so every service page uses the template.
// The new copy (areas, deliverables, most FAQs, specialist steps) is written
// for client review before launch.

export interface ServiceDetails {
  /** What we cover: the areas of work, each with one line */
  covers: { title: string; body: string }[];
  /** What you get: each deliverable and what it contains */
  deliverables: { title: string; body: string }[];
  /** A Theory by Gemstrat case to show as the result (its slug) */
  caseSlug?: string;
  faqs: { question: string; answer: string }[];
  /** One related service from another practice, to show the connection */
  connected?: string;
  /** How we work: one key word per step (in order), zoomed through on scroll */
  stepWords?: string[];
  /** Replaces the steps in services.json (used where those are placeholders) */
  steps?: { title: string; body: string }[];
}

export const serviceDetails: Record<string, ServiceDetails> = {
  'business-transformation': {
    covers: [
      { title: 'Transformation strategy', body: 'Agree where the business needs to go, why it matters now and what success looks like.' },
      { title: 'Operating model transformation', body: 'Redesign how the organisation is structured, governed and run to deliver its strategy.' },
      { title: 'Process transformation', body: 'Map how work really flows, remove friction and redesign the processes that matter most.' },
      { title: 'Digital transformation', body: 'Connect digital channels, products and data with the way the business operates.' },
      { title: 'Technology transformation', body: 'Align systems and platforms with business priorities, and plan the changes in a practical order.' },
      { title: 'Organisational change', body: 'Prepare people, roles and responsibilities for new ways of working.' },
      { title: 'Transformation roadmap', body: 'Sequence initiatives with owners, milestones and measures, so change can be delivered and tracked.' },
      { title: 'Implementation support', body: 'Stay alongside your teams as plans become work, adjusting to what delivery reveals.' },
      { title: 'Performance improvement', body: 'Set baselines, track the measures that matter and keep improving after launch.' },
    ],
    deliverables: [
      { title: 'Current-state assessment', body: 'How the business works today: processes, capabilities, systems and pain points, in one shared picture.' },
      { title: 'Future operating model', body: 'How the business will be organised, governed and run, with clear responsibilities.' },
      { title: 'Prioritised initiatives', body: 'The changes that matter most, ranked by value, effort and dependency.' },
      { title: 'Transformation roadmap', body: 'A sequenced plan with owners, milestones and checkpoints.' },
      { title: 'Measurement plan', body: 'Baselines, targets and the measures that show whether the change is working.' },
    ],
    caseSlug: 'connected-operating-model',
    faqs: [
      { question: 'Where should transformation begin?', answer: 'Start with the business problem, its baseline and the decisions that need to change. A clear starting point makes every later choice easier to make and to explain.' },
      { question: 'How long does a business transformation take?', answer: 'Defining the direction and roadmap usually takes eight to twelve weeks. Delivery then runs in phases, so the business sees progress early rather than waiting for one large launch.' },
      { question: 'Do we need to change everything at once?', answer: 'No. We help you choose the few changes that matter most, sequence them sensibly and build from the results.' },
      { question: 'How do you involve our teams?', answer: 'Through workshops, interviews and shared working sessions with the people who do the work. Plans built with teams are easier to deliver and more likely to last.' },
      { question: 'How will we know the transformation is working?', answer: 'We agree a baseline and a small set of measures at the start, then review them at each checkpoint, adjusting the plan where the evidence suggests.' },
    ],
    connected: 'people-strategy',
    stepWords: ['Direction', 'Design', 'Delivery'],
  },

  // ---------- Transform ----------
  'enterprise-architecture': {
    covers: [
      { title: 'Enterprise architecture assessment', body: 'Review how well today’s architecture supports the business, and where it holds it back.' },
      { title: 'Business architecture', body: 'Describe what the business does, how it creates value and how it is organised to deliver.' },
      { title: 'Technology architecture', body: 'Understand the platforms, infrastructure and integrations the business depends on.' },
      { title: 'Application and systems landscape', body: 'See every application, what it supports and where systems overlap or leave gaps.' },
      { title: 'Business capability mapping', body: 'Name what the business needs to be able to do, and how well it does each today.' },
      { title: 'Process mapping', body: 'Follow critical workflows end to end, including the hand-offs between teams and systems.' },
      { title: 'Technology–business alignment', body: 'Connect technology decisions to the priorities and capabilities they are meant to serve.' },
      { title: 'Current-state assessment', body: 'One shared, evidence-based picture of how things work now.' },
      { title: 'Future-state architecture', body: 'A practical target that supports the strategy, with the principles that guide it.' },
      { title: 'Architecture roadmap', body: 'The changes in a sensible order, by value, feasibility and dependency.' },
    ],
    deliverables: [
      { title: 'Capability map', body: 'What the business needs to do, rated by importance and current strength.' },
      { title: 'Process maps', body: 'Critical workflows end to end, with hand-offs and pain points marked.' },
      { title: 'Application landscape', body: 'Every system, what it supports and where it overlaps.' },
      { title: 'Current and future-state views', body: 'Where the architecture is today, and where it needs to be.' },
      { title: 'Architecture principles', body: 'The agreed rules that guide technology investment decisions.' },
      { title: 'Transition roadmap', body: 'The sequence of changes from today to the target state.' },
    ],
    caseSlug: 'connected-operating-model',
    faqs: [
      { question: 'How is this different from an IT review?', answer: 'An IT review looks at technology on its own. Enterprise architecture connects technology decisions to business capabilities, processes and operating needs, so investment follows business priorities.' },
      { question: 'Do we need detailed documentation already?', answer: 'No. We build the picture with your teams through workshops, interviews and the systems information you already have.' },
      { question: 'How long does an architecture engagement take?', answer: 'A current-state view and target architecture typically take eight to twelve weeks, depending on the size of the business and the number of systems involved.' },
      { question: 'Will the roadmap tell us which systems to buy?', answer: 'It sets out the capabilities and requirements each change must meet. Product selection can follow as a separate, better-informed decision.' },
      { question: 'How do we keep the architecture up to date?', answer: 'We agree simple ownership and review points, so the maps are maintained as part of planning rather than as a one-off exercise.' },
    ],
    connected: 'ai-strategy',
    stepWords: ['Landscape', 'Target', 'Roadmap'],
  },

  // ---------- Intelligence ----------
  'ai-consulting': {
    covers: [
      { title: 'AI opportunity assessment', body: 'Review tasks and decisions with the people doing them to find where AI could genuinely help.' },
      { title: 'AI use-case identification', body: 'Turn opportunities into specific, testable use cases with clear owners.' },
      { title: 'AI readiness', body: 'Check the data, systems, skills and safeguards each use case depends on.' },
      { title: 'AI adoption', body: 'Plan how people will use the solution day to day, and what changes for them.' },
      { title: 'AI implementation advisory', body: 'Guide pilots and rollouts so they are scoped, evaluated and integrated properly.' },
      { title: 'Business applications of AI', body: 'Apply AI to real work: documents, service, analysis, planning and operations.' },
    ],
    deliverables: [
      { title: 'Opportunity assessment', body: 'Where AI could help, rated by value, feasibility and risk.' },
      { title: 'Use-case shortlist', body: 'The few use cases worth taking forward, each with an owner.' },
      { title: 'Readiness review', body: 'Data, systems, skills and safeguards: what is in place and what is missing.' },
      { title: 'Pilot recommendation', body: 'A focused pilot with a baseline, evaluation criteria and human review.' },
    ],
    caseSlug: 'first-step-into-ai',
    faqs: [
      { question: 'Do we need to choose a model first?', answer: 'No. Begin with the task and how you will judge the result. The choice of tool or model follows from those needs.' },
      { question: 'What if our data is not ready?', answer: 'The readiness review shows exactly what is missing. Many useful first steps need less data than expected, and some data work can run alongside a pilot.' },
      { question: 'How do we judge whether a pilot worked?', answer: 'We agree a baseline and evaluation criteria before the pilot starts, covering quality and errors as well as time saved.' },
      { question: 'Will AI replace people in our teams?', answer: 'The focus is on making work better. We design where people review, decide and handle exceptions, and plan how roles change.' },
      { question: 'How quickly can we start?', answer: 'An opportunity assessment typically takes four to six weeks, and a focused pilot can follow straight after.' },
    ],
    connected: 'people-strategy',
    stepWords: ['Opportunity', 'Test', 'Adoption'],
  },
  'ai-strategy': {
    covers: [
      { title: 'AI roadmap', body: 'Sequence pilots, integration work and skills development into a practical plan.' },
      { title: 'Generative AI strategy', body: 'Decide where generative AI fits the business, and where it does not.' },
      { title: 'AI adoption strategy', body: 'Plan how teams will take up AI, with the support and change they need.' },
      { title: 'AI governance', body: 'Set ownership, review criteria and safeguards for how AI is used.' },
      { title: 'AI operating model', body: 'Define who builds, runs and oversees AI across the organisation.' },
      { title: 'AI transformation planning', body: 'Connect AI to the wider changes in processes, systems and roles.' },
    ],
    deliverables: [
      { title: 'AI ambition', body: 'What AI should achieve for the business, in plain terms.' },
      { title: 'Prioritised portfolio', body: 'The opportunities to pursue, ranked by value and readiness.' },
      { title: 'Adoption roadmap', body: 'Pilots, integration and skills work, sequenced with owners.' },
      { title: 'Proposed governance', body: 'Ownership, review criteria, oversight and escalation routes.' },
      { title: 'Capability plan', body: 'The skills and roles needed to deliver and sustain the strategy.' },
    ],
    caseSlug: 'first-step-into-ai',
    faqs: [
      { question: 'What makes an AI roadmap usable?', answer: 'Clear dependencies, accountable owners, review points and agreed measures, so teams can plan delivery from it.' },
      { question: 'We already run AI experiments. Do we still need a strategy?', answer: 'A strategy gives those experiments a common direction, shared safeguards and a way to decide which to scale.' },
      { question: 'How do you approach AI governance?', answer: 'Proportionately. We match oversight to the consequences of each use, rather than slowing every idea down with the same process.' },
      { question: 'How often should the strategy be revisited?', answer: 'We build in review points, typically every six to twelve months, as the technology and your results evolve.' },
      { question: 'Who should be involved?', answer: 'Business leaders, technology, data, risk and the teams whose work will change. Strategy works best when it is shaped together.' },
    ],
    connected: 'leadership-development',
    stepWords: ['Focus', 'Decisions', 'Roadmap'],
  },
  'ai-intelligent-automation': {
    covers: [
      { title: 'Intelligent automation', body: 'Combine rules, AI and people so routine work runs reliably.' },
      { title: 'Workflow automation', body: 'Automate the repeatable steps of a process, end to end.' },
      { title: 'AI-powered processes', body: 'Use AI where judgement, language or documents are involved.' },
      { title: 'Process optimisation', body: 'Simplify the process first, so automation does not lock in waste.' },
      { title: 'Generative AI applications', body: 'Draft, summarise and classify content inside real workflows, with review.' },
      { title: 'Automation strategy', body: 'Decide which processes to automate first, and how to scale what works.' },
    ],
    deliverables: [
      { title: 'Workflow assessment', body: 'Inputs, hand-offs, decisions and exceptions, documented.' },
      { title: 'Automation design', body: 'Where rules, AI and people each do the work, and how they connect.' },
      { title: 'Pilot scope', body: 'A focused first workflow with a baseline to measure against.' },
      { title: 'Operating procedures', body: 'Approvals, exception handling and monitoring for live use.' },
      { title: 'Evaluation plan', body: 'Completion time, error rates, rework and adoption, tracked.' },
    ],
    caseSlug: 'first-step-into-ai',
    faqs: [
      { question: 'Can every step be automated?', answer: 'No. It depends on the data, the consequences of mistakes and the need for judgement. We design human review where it matters.' },
      { question: 'Rules-based automation or AI?', answer: 'Use rules where the logic is clear and stable, and AI where the work involves language, documents or variation. Most workflows combine both.' },
      { question: 'What does a good first process look like?', answer: 'Frequent, well understood, with a clear owner and a result you can measure. That makes the pilot easier to judge.' },
      { question: 'How do you handle errors and exceptions?', answer: 'They are designed in from the start: what triggers a review, who handles it and how failures are monitored.' },
      { question: 'Will you build it or advise?', answer: 'Either. We can design the automation for your team to build, or design and deliver it with you.' },
    ],
    connected: 'people-strategy',
    stepWords: ['Workflow', 'Design', 'Pilot'],
  },

  // ---------- Experience ----------
  'brand-strategy': {
    covers: [
      { title: 'Brand positioning', body: 'Define the distinct place the brand should hold in people’s minds.' },
      { title: 'Brand purpose', body: 'Articulate why the business exists beyond what it sells.' },
      { title: 'Brand architecture', body: 'Organise brands, sub-brands and offerings so they work together.' },
      { title: 'Market positioning', body: 'Understand the market and where the brand can win within it.' },
      { title: 'Brand strategy', body: 'Bring audience, proposition and narrative into one clear direction.' },
      { title: 'Competitive differentiation', body: 'Find what genuinely sets the business apart, and prove it.' },
    ],
    deliverables: [
      { title: 'Audience insights', body: 'Who the brand serves, what they need and how they decide.' },
      { title: 'Positioning', body: 'The brand’s distinct place in the market, in one clear statement.' },
      { title: 'Value proposition', body: 'Why people should choose this business over the alternatives.' },
      { title: 'Brand architecture', body: 'How brands and offerings relate, where several need to work together.' },
      { title: 'Messaging framework', body: 'The core narrative and priority messages for each audience.' },
    ],
    caseSlug: 'one-brand-every-touchpoint',
    faqs: [
      { question: 'Is a rebrand always necessary?', answer: 'No. First we establish the gap. Often the answer is clearer positioning or more consistent delivery rather than a new look.' },
      { question: 'How is brand strategy different from marketing?', answer: 'Brand strategy decides what the business stands for and why people should choose it. Marketing then communicates that to drive action.' },
      { question: 'Who should be involved?', answer: 'Leadership, plus the teams closest to customers. Customer and market research grounds the decisions in evidence.' },
      { question: 'How long does it take?', answer: 'Typically six to ten weeks, from research through to a positioning and messaging framework your teams can use.' },
      { question: 'What happens after the strategy?', answer: 'It guides identity, campaigns and customer experience. We can help with each of those, or brief your existing partners.' },
    ],
    connected: 'business-transformation',
    stepWords: ['Market', 'Position', 'Usable'],
  },
  'brand-identity': {
    covers: [
      { title: 'Visual identity', body: 'The look of the brand: logo, colour, type, imagery and layout.' },
      { title: 'Logo and identity systems', body: 'A logo designed as part of a flexible system, not on its own.' },
      { title: 'Brand guidelines', body: 'Clear rules and examples so anyone can use the identity well.' },
      { title: 'Visual language', body: 'The patterns, graphics and imagery style that make the brand recognisable.' },
      { title: 'Brand assets', body: 'Ready-to-use files and templates for everyday work.' },
      { title: 'Identity development', body: 'Evolve an existing identity or create a new one from the strategy.' },
    ],
    deliverables: [
      { title: 'Identity system', body: 'Logo, typography, colour, imagery and layout working together.' },
      { title: 'Asset library', body: 'Logos, graphics and files in every format teams need.' },
      { title: 'Usage guidelines', body: 'How to apply the identity, with examples of what to do and avoid.' },
      { title: 'Rollout templates', body: 'Presentations, documents, social and signage, ready to use.' },
    ],
    caseSlug: 'one-brand-every-touchpoint',
    faqs: [
      { question: 'Is identity just a logo?', answer: 'No. The identity is the whole system of visual and verbal choices that make the brand recognisable across touchpoints.' },
      { question: 'Do we need a brand strategy first?', answer: 'It helps. An identity expresses a strategy, so if the positioning is unclear we start there.' },
      { question: 'Can you evolve our current identity?', answer: 'Yes. Often the best answer keeps what people already recognise and fixes what is not working.' },
      { question: 'How do you test the identity?', answer: 'On real applications, such as the website, documents, signage and social, before it is finalised.' },
      { question: 'Will our team be able to use it?', answer: 'That is the aim. Guidelines, templates and assets are designed so teams can apply the identity without specialist help.' },
    ],
    connected: 'digital-solutions',
    stepWords: ['System', 'Apply', 'Rollout'],
  },
  '360-branding': {
    covers: [
      { title: 'Integrated brand development', body: 'Develop strategy, identity and communication as one connected piece of work.' },
      { title: 'Brand campaigns', body: 'Launch and campaign ideas that express the brand clearly.' },
      { title: 'Customer touchpoints', body: 'Map and improve the moments where customers meet the brand.' },
      { title: 'Digital and offline brand presence', body: 'Keep the brand consistent across web, social, print and physical spaces.' },
      { title: 'Campaign communication', body: 'Plan messages and materials across channels, in the right order.' },
      { title: 'Brand experience', body: 'Make sure what people experience matches what the brand promises.' },
    ],
    deliverables: [
      { title: 'Integrated brand plan', body: 'Strategy, identity and communication, connected in one plan.' },
      { title: 'Priority touchpoint map', body: 'The moments that matter most, and the gaps to close.' },
      { title: 'Campaign direction', body: 'The creative idea and how it runs across channels.' },
      { title: 'Rollout toolkit', body: 'Templates, assets and guidance so teams stay consistent.' },
    ],
    caseSlug: 'one-brand-every-touchpoint',
    faqs: [
      { question: 'How does this differ from brand identity?', answer: 'Identity defines how the brand looks and sounds. 360° branding connects that expression to strategy, campaigns and the customer experience.' },
      { question: 'Do we need to change everything at once?', answer: 'No. We prioritise the touchpoints that matter most to customers and roll out in phases.' },
      { question: 'Can you work with our existing agencies?', answer: 'Yes. We can lead the brand direction and brief other partners so everyone works from the same plan.' },
      { question: 'How do we keep the brand consistent as we grow?', answer: 'With practical tools, clear ownership and simple review points, so consistency does not depend on one person.' },
      { question: 'Which touchpoints do you cover?', answer: 'Digital, print, physical spaces, campaigns and the service people receive. We focus on the ones customers notice most.' },
    ],
    connected: 'people-strategy',
    stepWords: ['Foundations', 'Experience', 'Activate'],
  },

  // ---------- People & Growth ----------
  'people-strategy': {
    covers: [
      { title: 'People strategy', body: 'Connect the business plan to the people, skills and culture it depends on.' },
      { title: 'Workforce planning', body: 'Forecast the roles and skills the business will need, and when.' },
      { title: 'Organisation design', body: 'Shape structures, roles and responsibilities around how work flows.' },
      { title: 'Employee development', body: 'Grow the capabilities the strategy needs from within, from role-based and technical skills to digital and AI skills, built through hands-on practice.' },
      { title: 'People transformation', body: 'Lead people through new ways of working, with care and clarity.' },
      { title: 'HR strategy', body: 'Align HR priorities, policies and services with the business direction, and build the HR team’s own capability.' },
    ],
    deliverables: [
      { title: 'People priorities', body: 'The few people issues that matter most to the strategy.' },
      { title: 'Organisation recommendations', body: 'Structure, roles and responsibilities, redesigned where needed.' },
      { title: 'Workforce capability plan', body: 'The skills and roles needed, and how to build or hire them.' },
      { title: 'Change roadmap', body: 'Communication, manager involvement and learning, sequenced.' },
    ],
    caseSlug: 'workforce-plan-for-growth',
    faqs: [
      { question: 'Where should a people strategy start?', answer: 'With the business direction and evidence about the capabilities needed to deliver it.' },
      { question: 'How is this different from HR planning?', answer: 'It starts from the business strategy rather than HR processes, and connects people decisions to what the business needs to achieve.' },
      { question: 'Do you work with our HR team?', answer: 'Closely. HR, leaders and managers shape the work together, so the recommendations are practical to deliver.' },
      { question: 'Can you help with restructuring?', answer: 'We help design organisation changes thoughtfully, with clear reasoning and attention to the people affected.' },
      { question: 'How do we know it is working?', answer: 'We agree capability and adoption measures at the start and review them over time.' },
    ],
    connected: 'business-transformation',
    stepWords: ['Implications', 'Design', 'Adoption'],
  },
  'leadership-development': {
    covers: [
      { title: 'Leadership development', body: 'Programmes built around the real decisions leaders face.' },
      { title: 'Executive development', body: 'Support senior leaders in setting direction and leading change.' },
      { title: 'Management development', body: 'Equip managers to lead teams, give feedback, handle difficult conversations and deliver results.' },
      { title: 'Leadership capability', body: 'Define what good leadership looks like in your organisation.' },
      { title: 'Coaching and mentoring', body: 'One-to-one and peer support that turns learning into habit.' },
      { title: 'Future leadership', body: 'Identify and prepare the next generation of leaders.' },
    ],
    deliverables: [
      { title: 'Capability assessment', body: 'The leadership behaviours and skills needed, and the gaps today.' },
      { title: 'Programme outline', body: 'Workshops, practice and coaching, shaped for each group.' },
      { title: 'Learning materials', body: 'Practical tools and exercises built around real work.' },
      { title: 'Application review plan', body: 'How learning is used in the role, and what to adjust.' },
    ],
    caseSlug: 'leaders-ready-for-whats-next',
    faqs: [
      { question: 'Can a programme be tailored?', answer: 'Yes. We define the participant group, business context and desired changes before choosing the content.' },
      { question: 'Who are the programmes for?', answer: 'Emerging managers, experienced leaders and executives, each with a different focus.' },
      { question: 'Is coaching included?', answer: 'Coaching and mentoring can be part of the programme where they are agreed in the scope.' },
      { question: 'How do you measure impact?', answer: 'Through feedback from participants and their teams, and by reviewing how the learning shows up in day-to-day work.' },
      { question: 'Online or in person?', answer: 'Either, or a mix. We choose the format that suits the group and the skills being practised.' },
    ],
    connected: 'business-transformation',
    stepWords: ['Capability', 'Practise', 'Review'],
  },
  // ---------- Experience: specialist services ----------
  'brand-experience': {
    covers: [
      { title: 'Customer journeys', body: 'Map how customers move from first contact to loyal use.' },
      { title: 'Experience principles', body: 'Turn the brand promise into rules for how experiences should feel.' },
      { title: 'Touchpoint design', body: 'Improve the moments that matter most, digital and physical.' },
      { title: 'Service experience', body: 'Help teams deliver the brand in every conversation.' },
      { title: 'Spaces and environments', body: 'Make physical spaces express the brand.' },
      { title: 'Experience measurement', body: 'Track how customers feel and where the experience falls short.' },
    ],
    deliverables: [
      { title: 'Customer journey maps', body: 'Priority journeys, with moments of truth and pain points marked.' },
      { title: 'Experience principles', body: 'Clear principles that guide how every touchpoint should work.' },
      { title: 'Touchpoint improvements', body: 'The changes to make, prioritised by impact.' },
      { title: 'Measurement plan', body: 'How experience quality will be tracked over time.' },
    ],
    caseSlug: 'digital-customer-journey',
    faqs: [
      { question: 'What is brand experience?', answer: 'It is how the brand feels in practice: every interaction a customer has, digital, physical and human.' },
      { question: 'Where do you start?', answer: 'With the journeys that matter most to customers and the business, rather than every touchpoint at once.' },
      { question: 'Do you involve frontline teams?', answer: 'Yes. The people who serve customers know where experiences break, and they make the improvements stick.' },
      { question: 'How is it measured?', answer: 'Through customer feedback, behaviour and a few agreed measures for each priority journey.' },
      { question: 'How does it connect to our brand strategy?', answer: 'Experience principles translate the brand promise into how each touchpoint should work, so strategy shows up in practice.' },
    ],
    connected: 'people-strategy',
    steps: [
      { title: 'Map the journeys', body: 'Follow priority customer journeys end to end and find where the experience falls short of the brand promise.' },
      { title: 'Set the principles', body: 'Turn the brand promise into experience principles that guide how every touchpoint should work.' },
      { title: 'Improve the touchpoints', body: 'Prioritise and deliver the changes that matter most, with owners and measures.' },
    ],
    stepWords: ['Journeys', 'Principles', 'Touchpoints'],
  },
  'gemstrat-luxe': {
    covers: [
      { title: 'Yachts & superyachts', body: 'Where will you sail, and for how long? We shape the search around your cruising grounds, guest list and time aboard.' },
      { title: 'Private aviation', body: 'We start with the routes you fly, the airfields you use and who travels with you, then introduce aviation specialists.' },
      { title: 'Exceptional properties', body: 'Tell us about the setting, architecture and degree of privacy you want in a residence.' },
      { title: 'Collector automobiles', body: 'A particular year, specification or ownership history can define the search for a collector car.' },
      { title: 'Art & collectibles', body: 'Share the artist, period or individual work you have in mind for a confidential enquiry.' },
      { title: 'Bespoke requests', body: 'For a brief that crosses categories, one person coordinates your introductions and next steps.' },
    ],
    deliverables: [
      { title: 'Brief summary', body: 'Your requirements and priorities, in one place.' },
      { title: 'Specialist introductions', body: 'The relevant specialists, briefed and coordinated.' },
      { title: 'Tailored plan', body: 'A considered next step, shaped around you.' },
    ],
    faqs: [
      { question: 'What is Gemstrat Luxe?', answer: 'Gemstrat Luxe helps private clients define a search for assets such as yachts and aircraft and coordinates introductions to relevant specialists.' },
      { question: 'Is the service confidential?', answer: 'Yes. Every conversation is handled privately and with discretion.' },
      { question: 'Who will I work with?', answer: 'A single point of contact, who coordinates the relevant specialists for your brief.' },
      { question: 'How do we begin?', answer: 'With a private conversation to understand your requirements and priorities.' },
      { question: 'Is there a cost for the first conversation?', answer: 'Please get in touch to discuss your requirements and how the service works.' },
    ],
    steps: [
      { title: 'Understand your brief', body: 'Begin with a private conversation about your requirements, priorities and preferences.' },
      { title: 'Coordinate the specialists', body: 'Bring the relevant specialists into the conversation and keep everything connected.' },
      { title: 'Shape the next step', body: 'Agree a considered, tailored plan for what happens next.' },
    ],
    stepWords: ['Brief', 'Specialists', 'Next'],
  },
};
