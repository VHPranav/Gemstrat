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
    metaTitle: 'AI Consulting Services for Business Growth | Gemstrat',
    metaDescription: 'Gemstrat’s AI consulting helps businesses find high-value use cases, assess readiness and plan AI adoption that delivers measurable business results.',
    heroHeadline: 'Where AI meets real business.',
    ctaText: 'Bring us your business goals. Let’s map your AI opportunities together.',
    covers: [
      { title: 'AI opportunity assessment', body: 'Tasks, decisions and workflows are reviewed with the people who run them, pinpointing where AI can create the most value.' },
      { title: 'AI use-case identification', body: 'Promising ideas become specific, testable use cases, each ranked by business value, feasibility and risk.' },
      { title: 'AI readiness', body: 'Data, systems, skills and safeguards are reviewed, showing what is in place and what is needed before any investment.' },
      { title: 'AI adoption', body: 'A clear adoption plan shows how teams will use the solution day to day, with the training and change management to make it stick.' },
      { title: 'AI implementation advisory', body: 'Expert guidance keeps every pilot and rollout scoped, measured and on track, from vendor selection to go-live.' },
      { title: 'Business applications of AI', body: 'AI is put to work where it matters, from document processing and customer service to predictive analytics and smarter forecasting.' },
    ],
    deliverables: [
      { title: 'Opportunity assessment', body: 'A ranked map of AI opportunities, scored by business value, feasibility and risk.' },
      { title: 'Use-case shortlist', body: 'Few use cases worth taking forward, each with a clear business case and expected return.' },
      { title: 'Readiness review', body: 'A clear picture of your data, systems, skills and safeguards, showing what is ready and what needs work.' },
      { title: 'Pilot recommendation', body: 'A focused pilot plan with a baseline, evaluation criteria and clear next steps to scale.' },
    ],
    caseSlug: 'first-step-into-ai',
    faqs: [
      { question: 'Do we need to choose a model first?', answer: 'No, start with the business problem and how your team works today. The right model or tool becomes clear once the use case is defined.' },
      { question: 'What if our data is not ready?', answer: 'That’s completely fine, and most businesses start there. The readiness review shows exactly what’s missing and sets out a practical plan to close the gaps before any AI is built.' },
      { question: 'How do we judge whether a pilot worked?', answer: 'A baseline and evaluation criteria are agreed before the pilot begins, so success is measured against real numbers, not opinions.' },
      { question: 'Will AI replace people in our teams?', answer: 'No, AI is there to support people, not replace them. It takes on repetitive tasks, so teams can spend more time on judgment, customers and growth.' },
      { question: 'How quickly can we start?', answer: 'An AI opportunity assessment typically takes four to six weeks, and the strongest use case can move into a focused pilot straight after.' },
    ],
    connected: 'people-strategy',
    stepWords: ['Opportunity', 'Test', 'Adoption'],
  },
  'ai-strategy': {
    metaTitle: 'AI Strategy Consulting & AI Roadmap Services | Gemstrat',
    metaDescription: 'Gemstrat’s AI strategy consulting builds a clear AI roadmap, governance and operating model, so organizations scale AI with confidence and measurable returns.',
    heroHeadline: 'Turn AI ambition into advantage.',
    ctaText: 'Bring us your AI ambitions. Let’s build the roadmap together.',
    covers: [
      { title: 'AI roadmap', body: 'A phased AI roadmap sets out pilots, integration work and skills development in the right order, so every investment builds on the last.' },
      { title: 'Generative AI strategy', body: 'A clear generative AI strategy identifies where GenAI creates real value, where it doesn’t, and how to use it responsibly.' },
      { title: 'AI adoption strategy', body: 'An AI adoption strategy helps teams embrace new tools with confidence, backed by the right training, clear communication and change management.' },
      { title: 'AI governance', body: 'Practical AI governance sets ownership, review criteria and safeguards, so innovation moves fast without unmanaged risk.' },
      { title: 'AI operating model', body: 'Decision rights become clear with an AI operating model that defines who builds, runs and oversees AI across the organization.' },
      { title: 'AI transformation planning', body: 'With AI transformation planning, every AI initiative is tied to the bigger changes across processes, roles and systems, so the technology and the business grow together.' },
    ],
    deliverables: [
      { title: 'AI ambition', body: 'A clear statement of what AI should achieve for the business, linked to measurable goals.' },
      { title: 'Prioritized portfolio', body: 'The opportunities worth pursuing, ranked by business value, feasibility and risk.' },
      { title: 'Adoption roadmap', body: 'Pilots, integration and skills work, sequenced with clear owners and milestones.' },
      { title: 'Proposed governance', body: 'Ownership, review criteria, oversight and escalation routes that keep AI accountable and compliant.' },
      { title: 'Capability plan', body: 'The skills, roles and partners needed to deliver and sustain AI over the long term.' },
    ],
    caseSlug: 'first-step-into-ai',
    faqs: [
      { question: 'What makes an AI roadmap usable?', answer: 'A usable AI roadmap has clear dependencies, accountable owners, regular review points and agreed measures of success. It guides real decisions every quarter instead of sitting in a slide deck.' },
      { question: 'We already run AI experiments. Do we still need a strategy?', answer: 'Yes, a strategy gives those experiments a common direction, shows which ones deserve more investment and turns isolated wins into lasting business value.' },
      { question: 'How do you approach AI governance?', answer: 'With a practical, risk-based approach. The level of oversight matches the risk and impact of each use case, so low-risk tools move quickly while high-impact decisions get the scrutiny they need.' },
      { question: 'How often should the strategy be revisited?', answer: 'Typically every six months. These built-in review points keep the strategy in step with new technology, changing regulation and shifting business priorities.' },
      { question: 'Who should be involved?', answer: 'Business leaders, technology, data and risk teams, along with the people whose work AI will change. Involving them early builds alignment and speeds up adoption.' },
    ],
    connected: 'leadership-development',
    stepWords: ['Focus', 'Decisions', 'Roadmap'],
  },
  'ai-intelligent-automation': {
    metaTitle: 'AI and Automation Consulting Services | Gemstrat',
    metaDescription: 'Gemstrat offers AI and automation consulting, from AI workflow automation to intelligent automation, helping businesses cut manual work and scale faster.',
    heroHeadline: 'Streamlined workflows. Built for tomorrow.',
    ctaText: 'Bring us your most time-consuming process. Let’s automate it together.',
    covers: [
      { title: 'Intelligent automation', body: 'Rules, AI and your people work together, so routine tasks run on their own and your team steps in only where judgment matters.' },
      { title: 'Workflow automation', body: 'Repetitive steps such as approvals, data entry and reporting are automated end to end, cutting delays and manual errors.' },
      { title: 'AI-powered processes', body: 'Machine learning, natural language processing and predictive analytics take on the documents, requests and forecasts that once needed hours of manual effort.' },
      { title: 'Process optimization', body: 'Every process is simplified before it is automated, so technology speeds up good work instead of locking in old problems.' },
      { title: 'Generative AI applications', body: 'Generative AI drafts, summarizes and sorts content inside the tools your teams already use, freeing them for higher-value work.' },
      { title: 'Automation strategy', body: 'Our AI advisory services give you a clear roadmap showing which processes to automate first, what return to expect and how to scale safely across the business.' },
    ],
    deliverables: [
      { title: 'Workflow assessment', body: 'A detailed view of your current process, covering every input, hand-off, decision and exception.' },
      { title: 'Automation design', body: 'A clear blueprint showing where rules, AI and people each take on the work.' },
      { title: 'Pilot scope', body: 'A focused first workflow with a measurable baseline that proves value early.' },
      { title: 'Operating procedures', body: 'Approval, exception handling and monitoring procedures that keep automation reliable in live use.' },
      { title: 'Evaluation plan', body: 'Agreed KPIs, including completion time, error rates, rework and adoption, tracked from day one.' },
    ],
    caseSlug: 'first-step-into-ai',
    faqs: [
      { question: 'Can every step be automated?', answer: 'No, the right level of automation depends on your data, the risk involved and how much human judgment each step needs. Automation goes where it adds value, and people stay in control where it matters.' },
      { question: 'Rules-based automation or AI?', answer: 'Rules-based automation suits work with clear, stable logic. AI is the better fit when tasks involve language, documents or judgment. The most effective solutions combine both.' },
      { question: 'What does a good first process look like?', answer: 'One that runs often, is well understood and has a clear owner. Quick, measurable wins build the confidence to scale AI automation across the business.' },
      { question: 'How do you handle errors and exceptions?', answer: 'Exception handling is designed in from the start. Every workflow defines what gets flagged, who reviews it and how issues are resolved, so nothing slips through.' },
      { question: 'Will you build it or advise?', answer: 'Both our AI consulting services can design the automation for your in-house team or deliver complete artificial intelligence services, from strategy to deployment.' },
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
    metaTitle: 'People Strategy Consulting & Workforce Planning | Gemstrat',
    metaDescription: 'Gemstrat’s people strategy consulting aligns workforce planning, organizational design and HR strategy with business goals, so teams are ready to grow.',
    heroHeadline: 'Build the team for what comes next',
    ctaText: 'Bring us your growth plans. Let’s build the team to deliver them.',
    covers: [
      { title: 'People strategy', body: 'A clear people strategy connects the business plan to the roles, skills and talent strategy it needs.' },
      { title: 'Workforce planning', body: 'Strategic workforce planning forecasts the roles and skills the business will need, and when.' },
      { title: 'Organization design', body: 'Organizational design shapes structures, roles and responsibilities around how work actually gets done.' },
      { title: 'Employee development', body: 'Customized upskilling, leadership programs and tech bootcamps that build the capabilities the strategy needs.' },
      { title: 'People transformation', body: 'Change management that guides people through new ways of working, with care and clear communication.' },
      { title: 'HR strategy', body: 'An HR strategy that aligns priorities, policies and services with the direction of the business.' },
    ],
    deliverables: [
      { title: 'People priorities', body: 'The few people issues that matter most to the strategy, clearly ranked.' },
      { title: 'Organization recommendations', body: 'Structure, roles and responsibilities, redesigned where the business needs it.' },
      { title: 'Workforce capability plan', body: 'The skills and roles needed, with a practical plan to build or hire them.' },
      { title: 'Change roadmap', body: 'Communication, manager involvement and training, sequenced for lasting adoption.' },
    ],
    caseSlug: 'workforce-plan-for-growth',
    faqs: [
      { question: 'Where should a people strategy start?', answer: 'With the business direction. A review of current roles, skills and structures then shows where the gaps are and what to fix first.' },
      { question: 'How is this different from HR planning?', answer: 'HR planning focuses on processes. A people strategy starts from the business strategy and works back to the workforce, structure and skills needed to deliver it.' },
      { question: 'Do you work with our HR team?', answer: 'Closely. Our HR consulting services bring HR, leaders and managers together, so the plan reflects reality and has clear owners from day one.' },
      { question: 'Can you help with restructuring?', answer: 'Yes. Organizational changes are designed carefully, with clear reasoning, fair processes and open communication for everyone affected.' },
      { question: 'How do we know it is working?', answer: 'Through capability and adoption measures agreed at the start, such as skills coverage, manager confidence and engagement scores, tracked over time.' },
    ],
    connected: 'business-transformation',
    stepWords: ['Implications', 'Design', 'Adoption'],
  },
  'leadership-development': {
    metaTitle: 'Leadership Development Programs & Coaching | Gemstrat',
    metaDescription: 'Gemstrat’s leadership development programs combine workshops, executive coaching and real-world practice to build confident leaders at every level.',
    ctaText: 'Bring us your leadership goals. Let’s build leaders ready for what comes next.',
    covers: [
      { title: 'Leadership development', body: 'Leadership development programs built around the real decisions leaders face every day.' },
      { title: 'Executive development', body: 'Executive coaching and development that help senior leaders set direction and lead change.' },
      { title: 'Management development', body: 'Management training that equips managers to lead teams, give feedback, handle tough conversations and deliver results.' },
      { title: 'Leadership capability', body: 'A clear leadership framework that defines what good leadership looks like in the organization.' },
      { title: 'Coaching and mentoring', body: 'One-to-one leadership coaching and peer mentoring that turn new skills into everyday habits.' },
      { title: 'Future leadership', body: 'Succession planning that identifies and prepares the next generation of leaders.' },
    ],
    deliverables: [
      { title: 'Capability assessment', body: 'The leadership behaviors and skills needed, and where the gaps are today.' },
      { title: 'Program outline', body: 'Workshops, practice and coaching, customized for each group.' },
      { title: 'Learning materials', body: 'Practical tools and exercises built around real business situations.' },
      { title: 'Application review plan', body: 'How new skills are used on the job, and what to adjust next.' },
    ],
    caseSlug: 'leaders-ready-for-whats-next',
    faqs: [
      { question: 'Can a program be tailored?', answer: 'Yes, every program is customized, never off-the-shelf, starting with the participant group, business context and the skills that matter most.' },
      { question: 'Who are the programs for?', answer: 'First-time managers, experienced leaders and executives, each with a program shaped to their stage and challenges.' },
      { question: 'Is coaching included?', answer: 'Yes, executive coaching and mentoring can be built into any program to turn learning into lasting habits.' },
      { question: 'How do you measure impact?', answer: 'Through feedback from participants and their teams, plus agreed measures such as engagement, retention and how new skills show up on the job.' },
      { question: 'Online or in person?', answer: 'Either, or a blend. The format is chosen to fit how your leaders work, whether in one location or across several regions.' },
    ],
    connected: 'business-transformation',
    stepWords: ['Capability', 'Practise', 'Review'],
  },
  // ---------- Experience: specialist services ----------
  'brand-experience': {
    metaTitle: 'Brand Experience Design & Brand Building | Gemstrat',
    metaDescription: 'Looking for brand experience design? Gemstrat maps customer journeys and improves every touchpoint, so your brand delivers what it promises.',
    heroHeadline: 'Every experience shapes your brand.',
    ctaText: 'Bring us your customer journey. Let’s make every touchpoint count.',
    covers: [
      { title: 'Customer journeys', body: 'We trace every step your customers take, from discovering your brand to buying again, and pinpoint the moments that win or lose their loyalty.' },
      { title: 'Experience principles', body: 'Your brand promise is translated into simple principles that guide how every interaction should look, sound and feel.' },
      { title: 'Touchpoint design', body: 'Your website, app, store and customer service are designed to work as one connected experience that reflects your brand identity.' },
      { title: 'Service experience', body: 'Your teams receive clear service standards and training, so every conversation reflects the same brand personality and values.' },
      { title: 'Spaces and environments', body: 'Stores, offices and event spaces are designed to express your brand, giving customers the same experience in person as they get online.' },
      { title: 'Experience measurement', body: 'Customer feedback, satisfaction scores and repeat business are tracked to show where the experience strengthens your brand and where it needs attention.' },
    ],
    deliverables: [
      { title: 'Customer journey maps', body: 'A clear view of how customers experience your brand today, with the key moments and friction points highlighted.' },
      { title: 'Experience principles', body: 'A practical guide that defines how your brand should look, sound and feel at every point of contact.' },
      { title: 'Touchpoint improvements', body: 'A prioritized plan of improvements, ranked by their impact on customer satisfaction, conversion and retention.' },
      { title: 'Measurement plan', body: 'A defined set of measures, including customer satisfaction and repeat business, to track experience quality over time.' },
    ],
    caseSlug: 'connected-guest-experience',
    faqs: [
      { question: 'What is brand experience?', answer: 'Brand experience is how customers feel about your business every time they interact with it, whether online, in store or through your team. It is where your brand identity and strategy come to life.' },
      { question: 'Where do you start?', answer: 'With the customer journeys that matter most to your revenue and reputation. From there, we improve the touchpoints that will deliver results fastest.' },
      { question: 'Do you involve frontline teams?', answer: 'Yes, your frontline teams know where customers struggle, so they help shape the solutions and carry the brand experience forward.' },
      { question: 'How is it measured?', answer: 'Through customer satisfaction scores, Net Promoter Score, repeat purchases and retention, all measured against a clear starting point.' },
      { question: 'How does it connect to our brand strategy?', answer: 'Brand strategy defines what your brand stands for, and brand experience makes customers feel it. This is where brand building becomes real, as your identity, marketing and service tell one consistent story.' },
    ],
    connected: 'people-strategy',
    steps: [
      { title: 'Map the journeys', body: 'Every priority customer journey is mapped end to end, revealing where your brand delivers on its promise and where customers lose interest.' },
      { title: 'Set the principles', body: 'Your brand strategy becomes practical experience principles, giving every team, channel and partner one clear standard to follow.' },
      { title: 'Improve the touchpoints', body: 'Improvements are rolled out in order of impact, each with a clear owner, timeline and measure of success.' },
    ],
    stepWords: ['Journeys', 'Principles', 'Touchpoints'],
  },
  'gemstrat-luxe': {
    metaTitle: 'Gemstrat Luxe | Luxury Asset Acquisition for UHNW Clients',
    metaDescription: 'Gemstrat Luxe manages discreet luxury asset acquisition for ultra-high-net-worth clients, from private jets and superyachts to prime estates and fine art.',
    covers: [
      { title: 'Yachts & superyachts', body: 'Where will you sail, and for how long? Superyacht acquisition is shaped around your voyages, from sourcing to negotiation and closing.' },
      { title: 'Private aviation', body: 'Private jet acquisition begins with the routes you fly and the airfields you use, then secures the right aircraft on the right terms.' },
      { title: 'Exceptional properties', body: 'Luxury real estate, from marina-front estates to secluded coastal homes, matched to your setting, architecture and privacy.' },
      { title: 'Collector automobiles', body: 'A specific year, specification or provenance can define the search. Each collector car is sourced through a trusted private network.' },
      { title: 'Art & collectibles', body: 'Share the artist, period or work you have in mind. Every art advisory inquiry is handled in complete confidence.' },
      { title: 'Bespoke requests', body: 'For complex, multi-party or cross-border deals, one dedicated advisor coordinates every introduction and next step.' },
    ],
    deliverables: [
      { title: 'Brief summary', body: 'Your requirements, priorities and budget, captured in one confidential brief.' },
      { title: 'Specialist introductions', body: 'Vetted specialists and exclusive opportunities, introduced and coordinated for you.' },
      { title: 'Tailored plan', body: 'A clear acquisition plan, from shortlist to negotiation and closing.' },
    ],
    faqs: [
      { question: 'What is Gemstrat Luxe?', answer: 'Gemstrat Luxe is Gemstrat’s private luxury asset advisory vertical for ultra-high-net-worth individuals. It manages full-cycle acquisitions of yachts, jets, estates, collector cars and art, from sourcing to closing.' },
      { question: 'Is the service confidential?', answer: 'Yes, every conversation, search and transaction is handled with complete privacy and discretion.' },
      { question: 'Who will I work with?', answer: 'A single, dedicated point of contact who coordinates every specialist involved in your acquisition.' },
      { question: 'How do we begin?', answer: 'With a private conversation to understand your requirements, priorities and timeline.' },
      { question: 'Is there a cost for the first conversation?', answer: 'Fees are tailored to the scope of each engagement and agreed transparently before any work begins. Get in touch to discuss your requirements.' },
    ],
    steps: [
      { title: 'Understand your brief', body: 'A private conversation defines your requirements, priorities and the level of discretion you expect.' },
      { title: 'Coordinate the specialists', body: 'Trusted brokers and specialists from an exclusive private network are brought in and kept aligned across every market.' },
      { title: 'Shape the next step', body: 'Sourcing, negotiation and closing are managed end to end, with quiet efficiency and global fluency.' },
    ],
    stepWords: ['Brief', 'Specialists', 'Next'],
  },
};
