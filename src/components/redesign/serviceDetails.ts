// Extra content for the service page template (ServiceTemplate.tsx).
// The basics (title, headline, intro, steps, image…) live in
// src/data/redesign/services.json; this adds what the template needs on
// top. Every service has an entry, so every service page uses the template.
// The new copy (areas, deliverables, most FAQs, specialist steps) is written
// for client review before launch.

export interface ServiceDetails {
  /** Search title and description (default: "<title> — Gemstrat" and the intro) */
  metaTitle?: string;
  metaDescription?: string;
  /** The page's H1, where it differs from the service's headline (which the
   *  service cards still show; "Works well with" lists show this one) */
  heroHeadline?: string;
  /** The closing call to action's line under its heading */
  ctaText?: string;
  /** What we cover: the areas of work, each with one line (`links`: phrases in it that link to another page) */
  covers: { title: string; body: string; links?: { text: string; href: string }[] }[];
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
    metaTitle: 'Business Transformation Services | Gemstrat Consulting',
    metaDescription: 'Gemstrat’s business transformation services help you redesign operating models, build digital transformation strategies and execute plans that deliver.',
    heroHeadline: 'Business transformation services, built to deliver.',
    ctaText: 'Exploring new revenue streams or planning a market shift? Let’s build your plan.',
    covers: [
      { title: 'Transformation strategy', body: 'A clear transformation vision, priorities and success measures, so every investment supports one direction.' },
      { title: 'Operating model transformation', body: 'Target operating model design, covering structure, governance and decision rights, built to execute your strategy.' },
      { title: 'Process transformation', body: 'End-to-end workflow mapping and process re-engineering to cut cost, delay and duplication.' },
      { title: 'Digital transformation', body: 'Digital transformation strategies that connect channels, products and data into one digital business.', links: [{ text: 'digital business', href: '/services/digital-solutions' }] },
      { title: 'Technology transformation', body: 'Systems and platforms aligned with business priorities, guided by enterprise architecture and modernized without disruption.' },
      { title: 'Organizational change', body: 'Change management, leadership alignment and training that make new ways of working stick.' },
      { title: 'Transformation roadmap', body: 'Building execution plans with phased initiatives, clear owners, milestones and budgets.' },
      { title: 'Implementation support', body: 'Hands-on delivery support, from running the transformation office to resolving issues alongside your teams.' },
      { title: 'Performance improvement', body: 'Baselines and KPIs tracked after launch to protect and grow the value delivered.' },
    ],
    deliverables: [
      { title: 'Current-state assessment', body: 'A documented view of your current processes, capabilities, systems and constraints, agreed with your leadership team.' },
      { title: 'Future operating model', body: 'A target operating model showing how your business will be organized, governed and run.' },
      { title: 'Prioritized initiatives', body: 'A prioritized portfolio of initiatives, ranked by value, effort and dependency.' },
      { title: 'Transformation roadmap', body: 'A phased transformation roadmap with owners and checkpoints.' },
      { title: 'Measurement plan', body: 'Baselines, targets and KPIs to track value from every initiative.' },
    ],
    // The Fintech engagement on Theory by Gemstrat
    caseSlug: 'connected-operating-model',
    faqs: [
      { question: 'Where should business transformation begin?', answer: 'With the business problem and a clear baseline. From there, digital transformation strategies are focused where they create the most value.' },
      { question: 'How long does a business transformation take?', answer: 'It depends on scope. Defining direction and an actionable roadmap typically takes eight to twelve weeks, followed by three to six months of phased implementation.' },
      { question: 'Do we need to change everything at once?', answer: 'No, like any digital transformation in business, it works best in phases. The highest-impact changes come first, then scale.' },
      { question: 'How do you involve our teams?', answer: 'Through workshops, interviews and working sessions with the people who do the work. Teams involved in designing change are more committed to delivering it.' },
      { question: 'How will we know the transformation is working?', answer: 'Progress is measured against an agreed baseline and focused KPIs at every milestone, from cost savings to new revenue streams.' },
    ],
    connected: 'people-strategy',
    stepWords: ['Direction', 'Design', 'Delivery'],
  },

  // ---------- Transform ----------
  'enterprise-architecture': {
    metaTitle: 'Enterprise Architecture Services | Gemstrat Consulting',
    metaDescription: 'Enterprise architecture and business architecture consulting that aligns people, process and technology to streamline operations and help your business scale.',
    heroHeadline: 'Enterprise architecture. Built to scale.',
    ctaText: 'Bring us the complexity. Let’s map your next move together.',
    covers: [
      { title: 'Enterprise architecture assessment', body: 'An objective review of how well your current architecture supports business goals, growth and change.' },
      { title: 'Business architecture', body: 'A clear model of what your business does, how it creates value and where people and processes connect.' },
      { title: 'Technology architecture', body: 'Platforms, infrastructure and integrations assessed for resilience, cost and scalability.' },
      { title: 'Application and systems landscape', body: 'A complete inventory of your applications, what each supports and where overlap creates cost.' },
      { title: 'Business capability mapping', body: 'The capabilities your business needs to compete, rated for maturity, so investment goes where it matters most.' },
      { title: 'Process mapping', body: 'Critical workflows mapped end to end, exposing friction points, hand-offs and delays.' },
      { title: 'Technology–business alignment', body: 'Every technology decision is tied to business priorities, so systems serve strategy, not the other way around.' },
      { title: 'Current-state assessment', body: 'One shared, evidence-based view of how your business works today.' },
      { title: 'Future-state architecture', body: 'A target architecture that supports your strategy and prepares the business for digital growth.' },
      { title: 'Architecture roadmap', body: 'Changes sequenced by value, risk and dependency, ready for confident investment.' },
    ],
    deliverables: [
      { title: 'Capability map', body: 'What your business needs to do well, rated by maturity and importance.' },
      { title: 'Process maps', body: 'Critical workflows end to end, with hand-offs, owners and friction points.' },
      { title: 'Application landscape', body: 'Every system, what it supports and where it overlaps.' },
      { title: 'Current and future-state views', body: 'Where your architecture stands today and where it needs to be.' },
      { title: 'Architecture principles', body: 'Agreed rules that guide every technology investment decision.' },
      { title: 'Transition roadmap', body: 'The phased sequence of changes from today to target state.' },
    ],
    // The Fintech engagement on Theory by Gemstrat
    caseSlug: 'connected-operating-model',
    faqs: [
      { question: 'How is enterprise architecture different from an IT review?', answer: 'An IT review looks at technology in isolation. Enterprise architecture connects people, process and technology to business strategy, showing what to change and why.' },
      { question: 'Do we need detailed documentation already?', answer: 'No, the picture is built with your teams through workshops, interviews and system reviews, starting from what exists.' },
      { question: 'How long does an architecture engagement take?', answer: 'It depends on the size and complexity of your business. A full enterprise mapping exercise typically runs three to six months, delivered in agile sprints.' },
      { question: 'Will the roadmap tell us which systems to buy?', answer: 'It defines the capabilities and requirements first, so any system you choose fits your architecture rather than reshaping it.' },
      { question: 'How do we keep the architecture up to date?', answer: 'Through simple architecture management. Clear owners and regular review points keep your architecture current as the business grows and changes.' },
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
    metaTitle: 'Brand Strategy Services & Brand Positioning | Gemstrat',
    metaDescription: 'Work with a brand strategy consultant to sharpen your brand positioning, build brand awareness and connect every touchpoint with 360 branding.',
    heroHeadline: 'Know your place. Own your market.',
    ctaText: 'Your story deserves an audience. Let’s give it one.',
    covers: [
      { title: 'Brand positioning', body: 'A defined market position that differentiates your brand and guides every decision.' },
      { title: 'Brand purpose', body: 'Mission, vision and values that articulate why your business exists.' },
      { title: 'Brand architecture', body: 'A structured system for your brands, sub-brands and offerings, built for growth.' },
      { title: 'Market positioning', body: 'Market, competitor and customer research that identifies where your brand can lead.' },
      { title: 'Brand strategy', body: 'A complete brand platform aligning audience, proposition and narrative.' },
      { title: 'Competitive differentiation', body: 'Clear, provable advantages that set your business apart from competitors.' },
    ],
    deliverables: [
      { title: 'Audience insights', body: 'Customer personas, needs and buying drivers, based on primary research.' },
      { title: 'Positioning', body: 'A positioning statement defining your brand’s distinct place in the market.' },
      { title: 'Value proposition', body: 'A clear statement of why customers should choose you.' },
      { title: 'Brand architecture', body: 'A defined structure showing how your brands and offerings relate and scale.' },
      { title: 'Messaging framework', body: 'Core narrative, key messages and tone of voice for each audience.' },
    ],
    // The D2C lifestyle engagement on Theory by Gemstrat
    caseSlug: 'one-brand-every-touchpoint',
    faqs: [
      { question: 'Is a rebrand always necessary?', answer: 'No, a brand audit identifies the gaps first. In many cases, sharper positioning and messaging deliver more value than a full rebrand.' },
      { question: 'How is brand strategy different from marketing?', answer: 'Brand strategy defines what your business stands for and how it competes. Brand marketing communicates that strategy to build brand awareness and demand.' },
      { question: 'Who should be involved?', answer: 'Senior leadership and the teams closest to customers, such as sales, marketing and customer service.' },
      { question: 'How long does it take?', answer: 'A brand audit or refresh typically takes three to four weeks. Full brand development, from research to messaging, takes six to ten weeks.' },
      { question: 'What happens after the strategy?', answer: 'The strategy guides brand identity, campaigns and customer experience. With 360° branding, it is applied consistently across digital, print, retail and internal channels.' },
    ],
    connected: 'business-transformation',
    stepWords: ['Market', 'Position', 'Usable'],
  },
  'brand-identity': {
    metaTitle: 'Brand Identity Design & Visual Identity | Gemstrat',
    metaDescription: 'Brand identity design that gives your business a distinct look and voice, from logo brand design and visual identity to brand voice and guidelines.',
    heroHeadline: 'Recognized at first sight. Remembered long after.',
    ctaText: 'Bring us your vision. Let’s shape how the world sees it.',
    covers: [
      { title: 'Visual identity', body: 'Logo, color palette, typography, imagery and layout, designed to work as one.' },
      { title: 'Logo and identity systems', body: 'Logo brand design built as part of a flexible system that scales across every format.' },
      { title: 'Brand guidelines', body: 'Clear standards and examples so every team applies the identity correctly.' },
      { title: 'Visual language', body: 'Patterns, graphics, iconography and photography style that make your brand instantly recognizable.' },
      { title: 'Brand assets', body: 'Production-ready files and templates for everyday use.' },
      { title: 'Identity development', body: 'Building a brand identity from scratch, or evolving an existing one, grounded in your brand strategy.' },
    ],
    deliverables: [
      { title: 'Identity system', body: 'Logo, typography, color, imagery and layout working as one.' },
      { title: 'Asset library', body: 'Logos, graphics and files in every format your teams need.' },
      { title: 'Usage guidelines', body: 'Clear rules for applying the identity, with examples of correct and incorrect use.' },
      { title: 'Rollout templates', body: 'Presentation, document, social media and signage templates, ready to use.' },
    ],
    caseSlug: 'one-brand-every-touchpoint',
    faqs: [
      { question: 'Is brand identity just a logo?', answer: 'No, the identity of a brand is the full system of visual and verbal elements, including logo, color, typography, imagery and brand voice.' },
      { question: 'Do we need a brand strategy first?', answer: 'Ideally, yes. An identity should express clear brand positioning. Where none exists, the engagement starts with a focused strategy phase and runs through to execution.' },
      { question: 'Can you evolve our current identity?', answer: 'Yes, often the strongest approach keeps the recognizable elements people trust and modernizes the rest.' },
      { question: 'How do you test the identity?', answer: 'On real applications, including your website, documents, packaging, signage and social media, before final approval.' },
      { question: 'Will our team be able to use it?', answer: 'Yes, guidelines, templates and production-ready assets are designed for everyday use, so your team can apply the identity without specialist support.' },
    ],
    connected: 'digital-solutions',
    stepWords: ['System', 'Apply', 'Rollout'],
  },
  '360-branding': {
    metaTitle: '360 Branding Services | Branding and Identity | Gemstrat',
    metaDescription: 'Gemstrat offers 360 branding services, from brand identity and logo design to campaigns and brand management. Build one consistent brand.',
    ctaText: 'Bring us your brand. Let’s build its 360° presence together.',
    covers: [
      { title: 'Integrated brand development', body: 'Your strategy, naming, identity and communication are developed together, so every part of the brand fits.' },
      { title: 'Brand campaigns', body: 'Each launch and campaign is designed to express your brand with clarity and emotion.' },
      { title: 'Customer touchpoints', body: 'Every point where customers meet your brand, from website to store, is mapped and made consistent.' },
      { title: 'Digital and offline brand presence', body: 'Your brand looks and sounds the same on your website, social media, print, packaging, stores and internal channels.' },
      { title: 'Campaign communication', body: 'Messages and campaign materials are planned for every channel and released in the right order for maximum impact.' },
      { title: 'Brand experience', body: 'Customer experiences are designed to deliver on what your brand promises.' },
    ],
    deliverables: [
      { title: 'Integrated brand plan', body: 'One plan that connects your strategy, identity and communication.' },
      { title: 'Priority touchpoint map', body: 'The touchpoints that matter most, and what to fix first.' },
      { title: 'Campaign direction', body: 'The creative idea and how it runs across channels.' },
      { title: 'Rollout toolkit', body: 'Templates, assets and guidelines that help your teams stay consistent.' },
    ],
    caseSlug: 'one-brand-every-touchpoint',
    faqs: [
      { question: 'How does 360° branding differ from brand identity?', answer: 'Brand identity is how your brand looks and sounds. 360° branding makes sure it shows up the same way everywhere customers meet you.' },
      { question: 'Do we need to change everything at once?', answer: 'No, the touchpoints that matter most to your customers come first, and the rest follow in phases.' },
      { question: 'Can you work with our existing agencies?', answer: 'Yes, we can set the brand direction and brief your other agencies, so everyone works to the same standard.' },
      { question: 'How do we keep the brand consistent as we grow?', answer: 'Through brand management. Practical tools, clear owners and regular reviews keep the brand consistent as you grow.' },
      { question: 'Which touchpoints do you cover?', answer: 'Digital, print, packaging, physical spaces, campaigns, internal communication and the service your customers receive.' },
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
      { title: 'Understanding your brief', body: 'A private conversation to understand what matters to you.' },
      { title: 'Lifestyle requirements', body: 'Define the experiences and arrangements you are looking for.' },
      { title: 'Asset considerations', body: 'Clarify the requirements around significant personal assets.' },
      { title: 'Specialist coordination', body: 'Bring the right specialists into the conversation.' },
      { title: 'Discretion', body: 'Every conversation handled privately and with care.' },
      { title: 'A tailored next step', body: 'A clear, considered plan for what happens next.' },
    ],
    deliverables: [
      { title: 'Brief summary', body: 'Your requirements and priorities, in one place.' },
      { title: 'Specialist introductions', body: 'The relevant specialists, briefed and coordinated.' },
      { title: 'Tailored plan', body: 'A considered next step, shaped around you.' },
    ],
    faqs: [
      { question: 'What is Gemstrat Luxe?', answer: 'A considered starting point for private lifestyle and asset requirements, coordinated around what matters to you.' },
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
