import { clarifyVat } from './pricingPolicy';
import { courseRoutes } from './courseRoutes';
import { consultancyRoutes } from './serviceOffers';
import { contentMetadata } from './contentMetadata';
import { freeTrainingRoute } from './regional';
import { buyerFaqs } from './buyerFaqs';
import { claireQuote, hiltonClient, type ClientQuote } from './caseStudies';

export const SITE_URL = 'https://aivisionconsulting.co.uk';

export type ContentSection = {
  // A short, fixed anchor for links shared in videos, such as /books/#free. Without it the
  // anchor is made from the heading.
  id?: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
  // Free files kept in public/downloads. Shown as buttons, the first one as the main button.
  downloads?: { href: string; label: string }[];
  // A named client's logo and their own words, for training that was actually delivered.
  client?: { website: string; logo: string; logoAlt: string };
  quote?: ClientQuote;
  // Artwork shown beside the copy, such as a book cover. Width and height are the
  // real pixel dimensions so the browser reserves the space and the page does not
  // jump while the image loads.
  image?: { src: string; alt: string; width: number; height: number };
};

export type FaqItem = { question: string; answer: string };

export type RouteKind = 'home' | 'service' | 'course' | 'company' | 'pricing' | 'contact' | 'legal' | 'not-found';

export type SiteRoute = {
  path: string;
  kind: RouteKind;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  sections: ContentSection[];
  // Where the hero 'View pricing' button goes. Defaults to /pricing/, which is the course
  // catalogue. A service that publishes its own figures on the page should point at that
  // section instead, or the button sends a buyer to prices for a different product.
  pricingHref?: string;
  // The page this one sits inside, for the breadcrumb.
  parent?: { path: string; label: string };
  // Replaces the enquiry and pricing buttons at the top, for a page that is not selling a service.
  heroLinks?: { href: string; label: string }[];
  faqs?: FaqItem[];
  noindex?: boolean;
  lastReviewed?: string;
  course?: { corporateOnly: boolean; price?: number };
  relatedLinks?: { href: string; label: string }[];
  // Other sessions in the same training track. Course pages were reachable from one
  // place each, which left Google discovering them and then not bothering to crawl.
  relatedCourses?: { href: string; label: string }[];
  serviceOffer?: { name: string; price: string; href: string };
  // Clips filmed at completed training only. Each clip needs a poster and an ISO 8601 duration
  // because the prerenderer turns them into VideoObject structured data.
  videos?: RouteVideo[];
  videosHeading?: string;
  // Books published, or being written, by AI Vision Consulting. The prerenderer turns these
  // into Book structured data. Only add url, isbn, datePublished and numberOfPages once the
  // book is actually live on Amazon, or the page claims something that is not true yet.
  books?: RouteBook[];
};

export type RouteBook = {
  slug: string;
  image?: string;
  name: string;
  subtitle?: string;
  description: string;
  about: string[];
  series?: string;
  url?: string;
  isbn?: string;
  datePublished?: string;
  bookFormat?: BookFormat;
  numberOfPages?: number;
  // One entry per edition that is on sale, each with its own Amazon page. The prerenderer
  // emits these as workExample with an Offer, so only add an edition once it is live.
  editions?: RouteBookEdition[];
};

type BookFormat = 'https://schema.org/EBook' | 'https://schema.org/Paperback';

export type RouteBookEdition = {
  bookFormat: BookFormat;
  url: string;
  price: string;
  isbn?: string;
  datePublished?: string;
  numberOfPages?: number;
};

export type RouteVideo = {
  src: string;
  poster: string;
  title: string;
  description: string;
  duration: string;
  uploadDate: string;
  width: number;
  height: number;
};

const routes = [
  {
    path: '/', kind: 'home',
    // Aimed at local and branded intent, not the generic "ai consulting" term. On that
    // query the results page is four paid ads, an AI Overview citing McKinsey and EY, and
    // big brands above us at position seven; no title wins that. On the "near me" searches
    // we already rank one to two, so the job of these tags is to be the obvious local
    // choice for someone who has decided to hire somebody nearby.
    title: 'AI Consultant Newcastle | Copilot Training and AI Automation',
    description: 'Newcastle AI consultancy for UK teams: Microsoft 365 Copilot training, AI policy and automation that saves hours. Book a free 20 minute discovery call.',
    eyebrow: 'Newcastle-based · Serving organisations across the UK',
    h1: 'Practical AI training and automation for Newcastle organisations and UK businesses',
    intro: 'Build useful AI capability, identify sensible automation opportunities and give your people the confidence to use modern tools responsibly.',
    sections: [],
  },
  {
    path: '/ai-training-newcastle/', kind: 'service', eyebrow: 'Local, practical AI learning',
    title: 'AI Training Newcastle | Practical Workshops for Your Team',
    description: 'In person and online AI training for Newcastle teams. Practical sessions on AI tools, prompting and safe adoption. Team workshops from £995.',
    h1: 'Practical AI training for Newcastle teams and organisations',
    intro: 'AI Vision Consulting provides practical AI and Microsoft 365 Copilot training for teams in Newcastle upon Tyne and across the North East, in person or online. Team workshops for up to 15 people start at £995 for 90 minutes, and every session uses real tasks such as drafting documents, summarising meetings and researching with source checks.',
    sections: [
      { heading: 'Training built around real work', paragraphs: ['Workshops can focus on everyday uses such as research, drafting, meeting preparation, document summarisation and process improvement. The aim is to help participants understand where AI is useful, where it is unreliable and how to review outputs with human judgement.', 'Content is scoped to the audience, existing confidence level and organisational context. Newcastle delivery can be discussed alongside remote options for teams elsewhere in the UK.'] },
      { heading: 'What a session can cover', paragraphs: ['A discovery conversation identifies the tasks and questions that matter to your group. From there, training can combine demonstrations, guided exercises and reusable working practices. Individuals can choose from thirteen Practical AI topics in one-hour sessions, or a separate Microsoft 365 Copilot for Work route, while organisations can select a focused workshop or a multi-session team programme.'], bullets: ['Choosing and using AI assistants effectively', 'Writing clearer prompts and providing useful context', 'Research, video, image and app-creation tools', 'AI agents, content systems, digital products and freelance services'], links: [{ href: '/copilot-training-newcastle/', label: 'Microsoft 365 Copilot training for Newcastle teams' }] },
      { heading: 'Training already delivered', paragraphs: ['In September 2026, Eric Nwankwo delivered a 90 minute Microsoft 365 Copilot workshop for FDQ Limited (Food and Drink Qualifications) in Leeds, combining live demonstrations, guided exercises and reusable prompt resources. He has also delivered a complete 12 week AI training course for the AI Vision Community.'], links: [{ href: '/case-studies/', label: 'Read about the completed training' }] },
      { heading: 'Who this training is for', paragraphs: ['Training is suitable for businesses, public-facing teams, charities, community organisations and professionals who want a grounded introduction or a more focused practical session.', 'If your requirement spans several teams, the programme can be scoped in stages so that the material reflects different roles without cloning the same session for everyone.'] },
    ],
    faqs: [
      { question: 'Can AI training be delivered in Newcastle?', answer: 'Yes. In-person delivery in Newcastle can be discussed, alongside remote delivery for organisations elsewhere in the UK.' },
      { question: 'Do participants need technical experience?', answer: 'No. Sessions can start with the fundamentals and are scoped around the participants’ current confidence and work.' },
      { question: 'How much does AI training cost?', answer: 'A personal one-hour session is £95. Three sessions are £270, six are £510 and twelve are £900. Private small-group sessions start at £395, and corporate team workshops start at £995. Multi-session bundles are also available.' },
      { question: 'How many people can join a team workshop?', answer: 'A 90 minute team workshop and the six workshop programme take up to 15 people. Half day and full day workshops take up to 20 people. Larger organisations can book additional cohorts.' },
    ],
  },
  {
    path: '/copilot-training-newcastle/', kind: 'service', eyebrow: 'Microsoft 365 Copilot for teams',
    pricingHref: '#workshop-formats-and-prices',
    title: "Microsoft 365 Copilot Training UK | Newcastle Team Workshops",
    description: "Microsoft 365 Copilot training for UK teams, based in Newcastle. Hands on workshops for up to 15 people from £995, in person in the North East or online.",
    h1: "Microsoft 365 Copilot training for teams in Newcastle and across the UK",
    intro: 'AI Vision Consulting runs practical Microsoft 365 Copilot training for teams in Newcastle upon Tyne and across the North East in person, and live online for teams across the UK. A 90 minute team workshop for up to 15 people starts at £995, and every session uses the real tasks your staff already do in Outlook, Teams, Word, Excel and PowerPoint.',
    sections: [
      { heading: 'What Copilot training covers', paragraphs: ['Sessions teach staff to hand Copilot clear, checkable work rather than simply chatting with it. Participants practise a four part brief built on goal, context, sources and expectations, then check the answer against the source before they use it.', 'Exercises are built around the Copilot apps your organisation has approved. We check your licences and employer approved access before the workshop, so nobody is shown a feature they cannot open.'], bullets: ['Writing briefs with goal, context, sources and expectations', 'Custom instructions and a reusable prompt writing agent', 'Email threads in Outlook and meeting actions in Teams', 'Copilot Notebooks grounded in your own documents', 'Checking figures, spotting missing information and handling data safely'] },
      { heading: "Copilot training by role", paragraphs: ["Exercises are built around the work of the people in the room. These are typical starting points, agreed with you before the session."], bullets: ["Executive and personal assistants: triaging Outlook threads, turning Teams meetings into action lists and drafting briefing notes", "Finance and accounting teams: checking Excel data, explaining variances and drafting monthly report commentary, with every figure checked against the source", "Legal and professional services: summarising long documents and correspondence inside approved tools, with confidentiality rules agreed first", "HR teams: drafting policies, job adverts and staff communications without putting personal data into prompts", "Project managers: status updates from meeting notes, risk lists and stakeholder summaries", "Beginners: a first session on writing a clear brief and checking the answer, for staff who have barely opened Copilot"] },
      { heading: 'Delivered for Hilton EMEA in December 2026', client: hiltonClient, paragraphs: ['On 10 December 2026, Eric Nwankwo delivered a full day of Microsoft 365 Copilot training in London for Hilton’s EMEA Marketing & Loyalty team. A team of 15 worked along with laptops open, using fictional data shaped like a weekly marketing report.', 'The team went from writing better prompts to building reusable skills in Excel and PowerPoint, then an agent in Copilot that uses them.'], bullets: ['Complete prompts with role, goal, context, sources and expectations', 'A prompt coach agent that improves a rough request', 'Reusable skills that check, analyse and explain a report in Excel', 'A second skill that turns the analysis into a PowerPoint report', 'A Copilot agent that uses both skills', 'Clarifying questions and an approved plan before Copilot starts'], quote: claireQuote, links: [{ href: '/case-studies/#hilton-emea-marketing-loyalty-ai-day', label: 'Read the full Hilton EMEA case study' }] },
      { heading: 'Delivered for FDQ Limited in September 2026', paragraphs: ['On 3 September 2026, Eric Nwankwo delivered a 90 minute Microsoft 365 Copilot workshop for FDQ Limited (Food and Drink Qualifications), a Leeds based awarding and end point assessment organisation. The session combined live demonstrations with guided practice using workplace examples from qualifications and assessment.', 'Participants received a follow along pack, a prompt pack and a prompt builder guide. The two clips below were filmed during that workshop.'], links: [{ href: '/case-studies/', label: 'Read the FDQ workshop overview' }] },
      { heading: 'Workshop formats and prices', paragraphs: ['A 90 minute Team essentials workshop for up to 15 people starts at £995. A half day workshop for up to 20 people starts at £1,450, and a full day workshop for up to 20 people starts at £2,450. A committed programme of six 90 minute workshops for up to 15 people starts at £4,800, which is £800 per workshop.', 'Prices are per workshop, not per person, and are final because AI Vision Consulting is not VAT registered. Microsoft licences, travel outside Tyne and Wear and venue hire are separate.'] },
      { heading: 'In person in Newcastle or live online', paragraphs: ['Workshops can run at your premises in Newcastle, Gateshead, Sunderland and elsewhere in the North East, or live online for teams anywhere in the UK.', 'A free 20 minute discovery call confirms your team size, the Copilot apps your staff can open and the tasks that matter most, before a format and price are agreed.'] },
    ],
    videosHeading: 'Filmed at the FDQ Copilot workshop',
    videos: [
      { src: '/videos/copilot-workshop-definition-of-done.mp4', poster: '/videos/copilot-workshop-definition-of-done.webp', title: 'Tell Copilot what done looks like.', description: 'Why a vague request such as “summarise this spreadsheet” skips vital rows, and what to say instead.', duration: 'PT28S', uploadDate: '2026-09-15', width: 1280, height: 720 },
      { src: '/videos/copilot-workshop-goal-context-sources.mp4', poster: '/videos/copilot-workshop-goal-context-sources.webp', title: 'Goal and context come first.', description: 'Why giving Copilot enough context now matters more than clever prompt wording.', duration: 'PT26S', uploadDate: '2026-09-15', width: 1280, height: 720 },
    ],
    faqs: [
      { question: 'How much does Copilot training cost in Newcastle?', answer: 'A 90 minute team workshop for up to 15 people starts at £995. Half day workshops start at £1,450 and full day workshops at £2,450, each for up to 20 people. Individual Copilot sessions are £95 for one hour. Prices are per workshop, not per person.' },
      { question: 'How many people can join a Copilot workshop?', answer: 'Up to 15 people for a 90 minute workshop or the six workshop programme, and up to 20 people for a half day or full day workshop. Larger organisations can book additional cohorts.' },
      { question: 'Do staff need a Microsoft 365 Copilot licence?', answer: 'Staff need access to the Copilot apps the session covers. We check which licences and employer approved tools your team can use before the workshop and build the exercises around them. Licences are not included in the price.' },
      { question: 'Can Copilot training be delivered in person in Newcastle?', answer: 'Yes. Workshops can be delivered at your premises in Newcastle and across the North East, or live online for teams elsewhere in the UK.' },
      { question: 'What will staff be able to do after the workshop?', answer: 'Write a clear brief using goal, context, sources and expectations, reuse instructions instead of retyping them, work with Outlook threads and Teams meeting actions, ground answers in their own documents with Notebooks, and check the output before it is shared.' },
      { question: 'Do you offer AI training beyond Copilot?', answer: 'Yes. Practical AI training covers ChatGPT, Claude and other tools across 13 one hour topics, and corporate workshops can combine Copilot with Practical AI content.' },
      { question: "Is there free Copilot training?", answer: "Yes. Microsoft publishes free Copilot learning material on Microsoft Learn, and it is a sensible starting point. A paid workshop adds practice on your own team’s tasks and approved files, live feedback, and clear rules on what data goes into Copilot and how answers are checked." },
      { question: "Do you run Copilot training for specific roles, such as finance or legal teams?", answer: "Yes. Exercises are built around the tasks of the people attending, for example Excel checks and report commentary for finance teams, or document summaries under agreed confidentiality rules for legal and professional services teams." },
      { question: "Is this a Microsoft certification course?", answer: "No. AI Vision Consulting is an independent training provider and is not part of Microsoft. Workshops focus on practical use of Copilot at work rather than preparation for a Microsoft certification exam." },
    ],
  },
  {
    path: '/ai-automation-consultant-newcastle/', kind: 'service', eyebrow: 'Workflow-first automation advice',
    title: "AI Workflow Automation Consultant | Newcastle & North East",
    description: "AI automation and workflow consultant in Newcastle for North East and UK teams. Find where hours go, then automate with human checks. Audits from £950.",
    h1: "AI automation and workflow consulting in Newcastle and the North East",
    intro: "AI Vision Consulting is an AI automation and workflow consultant based in Newcastle upon Tyne, working with organisations across the North East and remotely across the UK. Most projects start with an AI readiness and workflow audit from £950: half a day with the people who do the work, then a written report with costed options. Building the chosen workflow is scoped and priced separately.",
    sections: [
      { heading: "What an AI workflow consultant does", paragraphs: ["The first step is to map how a task works today: who starts it, what information is needed, where decisions happen and what can go wrong. This makes it easier to distinguish a genuine automation opportunity from a task that still needs human attention.", "Recommendations can cover simple rule based automation, AI assisted steps or a combination of both. Some tasks should stay with people, and the review says so."] },
      { heading: "Start with an audit, from £950", paragraphs: ["The AI readiness and workflow audit is the usual first step. The fee is credited in full against any workshop or programme booked within 60 days of the audit."], bullets: ["Half a day on site or online with the people doing the work", "An inventory of repetitive tasks with estimated weekly time costs", "A shortlist scored by potential time saved, error risk and implementation effort", "A recommended first workflow with human checkpoints marked", "A written report with costed options, assumptions and a realistic sequence"], links: [{ href: "/services/ai-workflow-audit/", label: "AI readiness and workflow audit" }] },
      { heading: "A measured route to implementation", paragraphs: ["Small, testable improvements are usually easier to review than a large system introduced all at once. A scoped engagement can document requirements, identify risks and define a pilot before further implementation."], bullets: ["Process and bottleneck review", "Data, privacy and human approval considerations", "Tool and integration options", "Pilot scope and practical handover documentation"] },
      { heading: "A working example you can try", paragraphs: ["The assistant on the AI voice assistant page is a live automation built by AI Vision Consulting. It answers questions using the prices published on this site, checks a real calendar and books real appointments."], links: [{ href: "/ai-voice-assistant/", label: "Try the AI voice assistant" }] },
      { heading: "Newcastle and the North East, and UK wide", paragraphs: ["Work can take place in person in Newcastle, Gateshead, Sunderland, Durham, North Tyneside and South Tyneside, or remotely for organisations anywhere in the UK. Travel outside Tyne and Wear is quoted separately.", "Every project is scoped to the systems and constraints already in place. No outcome is assumed before the process has been reviewed, and estimated savings are recorded as estimates, not results."] },
    ],
    faqs: [
      { question: "What does an AI automation consultant do?", answer: "An AI automation consultant maps how a task is done today, finds the repetitive steps that cost time, and recommends which to automate, which to support with AI and which to leave with people. AI Vision Consulting then scopes a small pilot with human checkpoints before anything larger is built." },
      { question: "How much does AI automation consulting cost?", answer: "Most work starts with an AI readiness and workflow audit from £950, which includes half a day with your team and a written report with costed options. The fee is credited in full against a workshop or programme booked within 60 days. Building a workflow is quoted separately once the scope is agreed." },
      { question: "Do you work with organisations across the North East?", answer: "Yes. AI Vision Consulting is based in Newcastle upon Tyne and works in person across Tyne and Wear and County Durham, and remotely with organisations anywhere in the UK." },
      { question: "Which tools do you use for automation?", answer: "Recommendations start from the systems you already use, such as Microsoft 365, and only add a new tool where it clearly earns its place. The audit report compares costed options, including ongoing costs, before anything is bought." },
      { question: "How do you keep automated work safe?", answer: "Every recommended workflow marks where a person checks the output before it is sent, saved or acted on. Data, privacy and approval requirements are reviewed before a pilot, and personal or confidential data is only used in tools your organisation has approved." },
    ],
  },
  {
    path: '/corporate-ai-training-uk/', kind: 'service', eyebrow: 'Practical capability for UK teams',
    title: "Corporate AI Training UK | AI Workshops for Teams",
    description: "Corporate AI and Microsoft 365 Copilot workshops for UK teams, priced per workshop from £995. Half day, full day and six workshop programmes, online or in person.",
    h1: 'Corporate AI training for UK teams',
    intro: 'Corporate AI training from AI Vision Consulting gives UK teams practical, role specific skills with Microsoft 365 Copilot, ChatGPT and Claude. Workshops are priced per workshop, not per person: £995 for 90 minutes with up to 15 people, or £1,450 for a half day and £2,450 for a full day with up to 20 people.',
    sections: [
      { heading: 'From awareness to useful practice', paragraphs: ['Corporate sessions can begin with a common foundation and move into examples that reflect the work of the people in the room. Participants learn how to give AI useful context, review results and recognise tasks where it should not be relied upon.', 'The content can support an initial awareness session or a more focused programme for particular functions.'] },
      { heading: 'Topics shaped around your organisation', paragraphs: ['A scoping conversation establishes the audience, available tools and internal expectations. Training can then address relevant workflows without asking staff to share confidential information in unsuitable systems.'], bullets: ['Generative AI foundations in plain English', 'Prompting and structured review', 'Responsible use, privacy and human oversight', 'Role-specific exercises and reusable workflows'] },
      { heading: 'Delivered for Hilton EMEA in December 2026', client: hiltonClient, paragraphs: ['Hilton’s EMEA Marketing & Loyalty team spent a full day with Eric Nwankwo in London on 10 December 2026. The training was built around the team’s weekly marketing reporting, from checking the data to presenting the result, with fictional data for all the practice.', 'A team of 15 took part, with hands-on work on prompts, skills and an agent in Microsoft 365 Copilot.'], bullets: ['Prompting with role, goal, context, sources and expectations', 'A prompt coach agent and short command prompts for busy days', 'Reusable skills for analysis in Excel and reports in PowerPoint', 'A Copilot agent that follows those skills', 'Plugins as a bridge to data sources such as Power BI', 'Checking the plan before Copilot does the work'], quote: claireQuote, links: [{ href: '/case-studies/#hilton-emea-marketing-loyalty-ai-day', label: 'Read the full Hilton EMEA case study' }] },
      { heading: 'Delivery, formats and starting prices', paragraphs: ['Sessions can be delivered remotely across the UK, with in-person delivery discussed where suitable. A 90-minute team workshop for up to 15 people starts at £995, a half-day workshop for up to 20 people at £1,450 and a full-day workshop for up to 20 people at £2,450.', 'Committed multi-session rates: six-workshop capability programmes for up to 15 people start at £4,800 (£800 per workshop). These require booking the full programme. Final pricing reflects group size, preparation, location, additional cohorts and any custom requirements.'], links: [{ href: '/copilot-training-newcastle/', label: 'Microsoft 365 Copilot training for teams' }] },
    ],
    faqs: [
      { question: 'How much does corporate AI training cost?', answer: 'A 90 minute team workshop starts at £995, a half day workshop at £1,450 and a full day workshop at £2,450. A committed programme of six 90 minute workshops starts at £4,800. Prices are per workshop, not per person.' },
      { question: 'How many people can attend a corporate workshop?', answer: 'Up to 15 people for a 90 minute workshop or the six workshop programme, and up to 20 people for a half day or full day workshop. Additional cohorts can be booked for larger teams.' },
      { question: 'Can corporate training focus on Microsoft 365 Copilot?', answer: 'Yes. Workshops can focus entirely on Microsoft 365 Copilot, cover ChatGPT and Claude, or combine them. In September 2026, AI Vision Consulting delivered a 90 minute Copilot workshop for FDQ Limited in Leeds.' },
      { question: "Can you run AI training for one department, such as communications or HR?", answer: "Yes. A scoping call agrees the audience and tasks, so a workshop can focus on one function, such as communications, HR or finance, using examples from that team’s work and the tools it is allowed to use." },
      { question: "Do you run AI workshops for leaders and managers?", answer: "Yes. A session for leaders can focus on where AI fits in the organisation, which tools to approve, how output should be reviewed and what a sensible first pilot looks like. AI policy and governance work is available separately from £1,750." },
      { question: "How do I book AI training for my team?", answer: "Start with a free 20 minute discovery call. It confirms your group size, the tools your staff can use and the tasks that matter most, before a format and price are agreed." },
      { question: "Is corporate AI training available online?", answer: "Yes. Workshops run live online for teams anywhere in the UK, or in person where suitable. Travel outside Tyne and Wear is quoted separately." },
    ],
  },
  {
    path: '/ai-voice-assistant/', kind: 'service', eyebrow: 'Working example on this page',
    pricingHref: '#what-it-costs',
    title: 'AI Voice Assistant for Your Website | AI Vision Consulting',
    description: 'An AI assistant that answers customer questions in your words and books real appointments. Try the live one on this page. From £1,200 setup, £150 a month.',
    h1: 'AI voice assistants that answer questions and book appointments',
    intro: 'Most websites sit there. A visitor arrives, reads a page, leaves, and you never know they came. An AI assistant answers their question in your own words, and books them in while they are still interested.',
    sections: [
      {
        heading: 'Try it before you decide anything',
        paragraphs: [
          'There is an assistant in the corner of this page. It is not a demo video or a mock-up. It answers questions about this business using the prices published on this site, checks a real calendar, and books a real appointment.',
          'Speak to it, ask what a session costs, then ask it to book you in. Whatever it does for AI Vision Consulting is what it can do for your organisation.',
        ],
      },
      {
        heading: 'What it does',
        paragraphs: [
          'The assistant is built from your existing material: your services, your prices, your opening hours and your frequently asked questions. It answers in your own words rather than generic marketing language.',
          'When someone is ready, it collects their details, checks live availability and creates the booking. If they are interested but not ready, it captures the enquiry so nothing is lost.',
        ],
        bullets: [
          'Answers questions about your services and prices',
          'Checks live calendar availability',
          'Books appointments and confirms by email',
          'Captures enquiries when someone is not ready to book',
          'Hands over to a person when asked',
        ],
      },
      {
        heading: 'What it will not do',
        paragraphs: [
          'This matters more than the feature list. An assistant that invents a price or promises an appointment that does not exist costs you more than having no assistant at all.',
          'Yours is built to refuse. It states only prices you have published. It never quotes a starting price as if it were final. It never claims availability without checking the calendar. When it does not know, it says so and offers a human instead of guessing.',
          'It also identifies itself as an AI on every conversation. Callers are told plainly that they are not speaking to a person.',
        ],
      },
      {
        heading: 'Where it can run',
        paragraphs: [
          'The website is the usual starting point, because visitors are already there and already interested. The same assistant can also answer on WhatsApp, or on a phone line, using your existing business number.',
          'Each channel is scoped separately, because WhatsApp and telephony involve verification steps and per-message costs that a website widget does not.',
        ],
      },
      {
        heading: 'What it costs',
        paragraphs: [
          'Setup starts at £1,200 and covers scoping, building the assistant from your own content, connecting your calendar, testing it against real booking scenarios and putting it live on your site.',
          'Ongoing support is £150 per month and covers hosting the assistant, monitoring conversations, keeping its knowledge in step with your prices and services, and adjusting how it answers as you learn what customers actually ask.',
          'These are starting prices. The final figure depends on how many services you offer, which systems it connects to and how many channels you want it on. Third-party usage charges, for example voice minutes and messaging fees, are billed at cost and are separate.',
        ],
        bullets: [
          'Setup from £1,200, one-off',
          'Support and hosting £150 per month',
          'Voice and messaging usage billed at cost',
          'Additional channels quoted separately',
        ],
      },
      {
        heading: 'How the work runs',
        paragraphs: [
          'A discovery call establishes what your customers actually ask and what a useful outcome looks like. The assistant is then built from your published material and tested against real scenarios, including the awkward ones, before it goes anywhere near your visitors.',
          'You see it working and approve it before it goes live. Nothing is switched on without you hearing it first.',
        ],
      },
    ],
    faqs: [
      { question: 'Can I try it before committing?', answer: 'Yes. The assistant on this page is a working example, not a recording. Ask it about prices or ask it to book you a discovery call.' },
      { question: 'Will it make up prices or promise appointments it cannot honour?', answer: 'No. It states only prices you have published, and it cannot confirm a booking until your calendar has accepted it. Where it does not know something, it says so and offers to pass the question to a person.' },
      { question: 'Does it replace my staff?', answer: 'No. It handles the repetitive questions that arrive outside working hours or while your team is busy, and it hands over to a person whenever someone asks.' },
      { question: 'What happens when it is wrong?', answer: 'It is built to decline rather than guess, and conversations are reviewable so anything it handles badly can be corrected. That is part of the monthly support.' },
      { question: 'Do my customers know they are talking to an AI?', answer: 'Yes, and it says so at the start of every conversation. Anything else would be misleading, and it breaks trust the moment somebody works it out.' },
      { question: 'Can it work on WhatsApp or a phone line as well?', answer: 'Yes. The same assistant can answer on WhatsApp or a phone number. Those channels involve verification and per-message costs, so they are scoped and quoted separately.' },
      { question: 'How long does it take to build?', answer: 'A straightforward website assistant is usually ready to review within a couple of weeks of the discovery call, depending on how quickly your content and calendar access are available.' },
    ],
  },
  {
    path: '/small-business-ai-automation/', kind: 'service', eyebrow: 'Simple systems for busy teams',
    title: 'AI Automation for UK Small Businesses: Where to Start',
    description: 'Practical AI automation for UK small businesses: enquiry handling and routine follow-up, with a person still in control. Free 20-minute discovery call.',
    h1: 'Practical AI automation for small businesses',
    intro: 'Small businesses need automation that is understandable, maintainable and connected to a real operational need. The work begins by identifying where time is spent and which steps are safe to streamline.',
    sections: [
      { heading: 'Focus on useful, repeatable tasks', paragraphs: ['Common starting points include enquiry handling, internal notifications, document preparation, information capture and routine follow-up. Each process needs to be reviewed for exceptions, data sensitivity and points where a person should remain in control.', 'AI can support judgement-heavy steps, while conventional automation can handle predictable actions.'] },
      { heading: 'Keep the system manageable', paragraphs: ['A useful workflow should be documented so the business understands what triggers it, what data it uses and how to intervene. Tool choices should reflect the team’s capacity rather than add unnecessary complexity.'], bullets: ['Current-process mapping', 'Opportunity and risk assessment', 'Pilot workflow design', 'Testing, documentation and handover'] },
      { heading: 'Scoped around your business', paragraphs: ['No two small businesses share exactly the same systems or priorities. A discovery call is used to understand your current workflow before any recommendation is made.', 'A tailored one-hour personal AI or Microsoft 365 Copilot training session is £95. Consulting, automation discovery and implementation are separate services and are quoted according to the workflow, systems and support required.'] },
    ],
  },
  {
    path: '/community-employability-ai-training/', kind: 'service', eyebrow: 'Accessible learning for communities',
    title: 'Community & Employability AI Training | UK Programmes',
    description: 'Accessible AI training for community groups, charities and employability programmes. Practical skills, responsible use, scoped around available funding.',
    h1: 'Community and employability AI training',
    intro: 'Accessible sessions help people understand how AI can support job searching, learning and everyday work without presenting it as a shortcut or a replacement for personal judgement.',
    sections: [
      { heading: 'Plain English, guided practice', paragraphs: ['Training can introduce AI from the beginning, explain common limitations and give participants a safe way to practise. Exercises can cover researching roles, understanding job descriptions, preparing application material and planning interview practice.', 'Participants are encouraged to check every output, protect personal data and keep applications truthful.'] },
      { heading: 'Designed with delivery partners', paragraphs: ['Community organisations and employability providers can discuss participant needs, accessibility, session length and available devices before a programme is agreed.'], bullets: ['AI foundations and confidence building', 'Job-search research and application support', 'Prompting with clear context', 'Accuracy, privacy and honest use'] },
      { heading: 'A wider route into AI skills', paragraphs: ['The same practical foundation can also support people who want to use AI at work, explore a small business idea or continue learning independently.', 'Delivery can be scoped for Newcastle groups and for partners elsewhere in the UK.'] },
    ],
  },
  {
    path: '/about-eric-nwankwo/', kind: 'company', eyebrow: 'Founder of AI Vision Consulting',
    title: 'About Eric Nwankwo | AI Vision Consulting',
    description: 'Meet Eric Nwankwo, founder of Newcastle-based AI Vision Consulting, providing practical AI training and automation support.',
    h1: 'About Eric Nwankwo and AI Vision Consulting',
    intro: 'Eric Nwankwo runs AI Vision Consulting to make practical AI learning and workflow support easier to understand for organisations, professionals and communities.',
    sections: [
      { heading: 'A practical approach to AI', paragraphs: ['The focus is not on hype or abstract demonstrations. It is on helping people understand what a tool can do, apply it to a real task and keep the human judgement needed to review the result.', 'That approach connects training with process improvement: teams learn the foundations, then identify where a repeatable workflow may be worth documenting or automating.'] },
      { heading: 'Training Eric has delivered', paragraphs: ['In September 2026, Eric delivered a 90 minute Microsoft 365 Copilot workshop for FDQ Limited (Food and Drink Qualifications) in Leeds, covering prompt briefs, custom instructions, Outlook and Teams, Copilot Notebooks and safe data handling. He has also delivered a complete 12 week AI training course for the AI Vision Community, one practical topic each week.', 'Eric publishes practical AI explainers on the Eric Explains AI YouTube channel and shares workplace AI guidance on LinkedIn.'], links: [{ href: '/case-studies/', label: 'Completed training in detail' }, { href: '/copilot-training-newcastle/', label: 'Microsoft 365 Copilot training for teams' }] },
      { heading: 'Based in Newcastle, working across the UK', paragraphs: ['AI Vision Consulting is Newcastle-based and supports wider UK audiences through remote delivery. Local in-person work can be discussed according to the engagement.', 'Audiences include businesses, corporate teams, professionals, jobseekers and community or employability organisations.'] },
      { heading: 'Start with a conversation', paragraphs: ['A discovery call is a chance to explain your audience, workflow or training requirement. If there is a suitable next step, the work can then be scoped around the real requirement.', 'You can also explore the service pages to compare team training, automation consulting and community-focused delivery.'] },
    ],
  },
  {
    path: '/case-studies/', kind: 'company', eyebrow: 'Completed training',
    title: 'Completed AI Training | Hilton EMEA, FDQ & Community',
    description: 'See Microsoft 365 Copilot training delivered by Eric Nwankwo for Hilton EMEA and FDQ, plus a full 12-week AI course for the AI Vision Community.',
    h1: 'AI training delivered in practice',
    intro: 'Completed training from AI Vision Consulting: a full Microsoft 365 Copilot day for Hilton EMEA Marketing & Loyalty, a Copilot workshop for FDQ Limited in Leeds and a full 12-week AI course for the AI Vision Community.',
    sections: [],
  },
  {
    // Every free download lives here, newest first. /books/#free points to this page.
    path: '/books/free/', kind: 'company', eyebrow: 'Free downloads',
    parent: { path: '/books/', label: 'Books' },
    heroLinks: [{ href: '#everyday-50', label: 'Go to the downloads' }, { href: '/books/', label: 'See the books' }],
    title: 'Free AI and Copilot Downloads for Work | AI Vision Consulting',
    description: 'Free Copilot and AI downloads for work: 50 everyday prompts, a first helper guide, a job and appraisal card, and more. No email needed.',
    h1: 'Free AI and Copilot downloads for work',
    intro: 'Short pages and practice files that go with our videos. Print them, change them and use them at work. They are free, and you do not need to give an email address.',
    sections: [
      { id: 'everyday-50', heading: '50 things to ask Copilot', image: { src: '/images/downloads/50-things-to-ask-copilot.webp', alt: 'First page of 50 things to ask Copilot, with three steps and five prompts to try first', width: 744, height: 1053 }, paragraphs: ['Fifty short prompts for dinner, bills, birthdays, work and everything in between. Copy one, change the words in brackets and press send.', 'Each one comes with a line that tells you what to check. We tried all fifty in Microsoft 365 Copilot with made-up details. The spreadsheet lets you show one group at a time and tick the ones you like.'], downloads: [{ href: '/downloads/50-things-to-ask-copilot.pdf', label: 'Download the list (PDF)' }, { href: '/downloads/50-things-to-ask-copilot.xlsx', label: 'Download the spreadsheet (Excel)' }] },
      { id: 'first-helper', heading: 'Your first Copilot helper', image: { src: '/images/downloads/your-first-copilot-helper.webp', alt: 'First page of Your first Copilot helper, with four boxes: job, source, rule and test', width: 744, height: 1053 }, paragraphs: ['Set up a small helper in Copilot that reads a letter, email or form and tells you what to do, and by when. Seven steps, real screens and no code.', 'The words to copy are in the Word sheet, with a blank page to make your own. You need a computer and Copilot with a work or school account. If your workplace has turned helpers off, the guide shows you another way.'], downloads: [{ href: '/downloads/your-first-copilot-helper.pdf', label: 'Download the guide (PDF)' }, { href: '/downloads/first-copilot-helper-copy-sheet.docx', label: 'Download the copy sheet (Word)' }] },
      { id: 'job-appraisal', heading: 'Job and appraisal card', image: { src: '/images/downloads/job-and-appraisal-card.webp', alt: 'Page one of the free card: matching a CV to a job advert, writing appraisal evidence and keeping an interview fair', width: 744, height: 1053 }, paragraphs: ['For anyone going for a job, getting ready for an appraisal, or interviewing someone. Match your CV to the advert, turn your notes into evidence, and ask fair questions.', 'The Word file has three sheets to fill in, three Copilot prompts and made-up examples to practise on.'], downloads: [{ href: '/downloads/job-and-appraisal-card.pdf', label: 'Get the card (PDF)' }, { href: '/downloads/job-and-appraisal-sheets.docx', label: 'Get the sheets and prompts (Word)' }] },
      { id: 'quote-reply', heading: 'Quote and reply pack', image: { src: '/images/downloads/quote-and-reply-pack.webp', alt: 'Page one of the free pack: a five point quote checklist and three calm replies to copy', width: 744, height: 1053 }, paragraphs: ['For small businesses. Check your quote has all five things in it, copy a calm reply to a difficult review, and send a second reminder for an unpaid invoice.', 'The quote sheet adds up for you and has a box for what is not included. The Word file has the replies, three Copilot prompts and made-up examples to practise on.'], downloads: [{ href: '/downloads/quote-and-reply-pack.pdf', label: 'Get the pack (PDF)' }, { href: '/downloads/quote-sheet.xlsx', label: 'Get the quote sheet (Excel)' }, { href: '/downloads/replies-and-prompts.docx', label: 'Get the replies and prompts (Word)' }] },
      { id: 'right-file', heading: 'Is this the right file?', image: { src: '/images/downloads/is-this-the-right-file.webp', alt: 'Page one of the free sheet: five file naming rules with before and after examples', width: 744, height: 1053 }, paragraphs: ['Five naming rules to print and stick up, so nobody has to ask which copy is the right one. Page two has three prompts for when it is too late: two files with nearly the same name, an answer buried in a long file, and too many files to open.', 'The practice files are made up: two quotes that do not match and a staff handbook. The file called NEW is not the newer one. See if Copilot spots it.'], downloads: [{ href: '/downloads/is-this-the-right-file.pdf', label: 'Get the sheet (PDF)' }, { href: '/downloads/prompts-to-copy.docx', label: 'Get the prompts to copy (Word)' }, { href: '/downloads/Quote-FINAL.docx', label: 'Practice file: Quote-FINAL' }, { href: '/downloads/Quote-FINAL-v2-NEW.docx', label: 'Practice file: Quote-FINAL-v2-NEW' }, { href: '/downloads/Staff-handbook.docx', label: 'Practice file: Staff-handbook' }] },
      { id: 'email-rescue', heading: 'Email and meeting rescue card', image: { src: '/images/downloads/email-and-meeting-rescue-card.webp', alt: 'Page one of the free rescue card: five email and meeting problems, each with words to copy into Copilot', width: 744, height: 1053 }, paragraphs: ['Five prompts for the moments that eat your day: the email chain nobody can follow, the email you should not send yet, the meeting you missed, the notes that make no sense, and the meeting that could be an email.', 'Find your problem, copy the words into Copilot, then paste your email or notes underneath. The Word copy has made-up emails and notes, so you can practise first.'], downloads: [{ href: '/downloads/email-and-meeting-rescue-card.pdf', label: 'Get the card (PDF)' }, { href: '/downloads/email-and-meeting-rescue-card.docx', label: 'Get the copy and paste version (Word)' }] },
      { id: 'five-checks', heading: 'Five checks before you trust a number', image: { src: '/images/downloads/five-checks-before-you-trust-a-number.webp', alt: 'Page one of the free guide: five checks before you trust a number, each with a tick box', width: 744, height: 1053 }, paragraphs: ['A spreadsheet can be wrong and still look tidy. This guide gives you five quick checks to run before you send a total to anyone, and a prompt that asks Copilot to look for the problems first.', 'The practice sheet is a made-up cafe with five mistakes hidden in its takings. See if you can find them all. The answers are on page two of the guide.'], downloads: [{ href: '/downloads/five-checks-before-you-trust-a-number.pdf', label: 'Get the guide (PDF)' }, { href: '/downloads/five-checks-practice-sheet.xlsx', label: 'Get the practice sheet (Excel)' }] },
      { id: 'ai-rules', heading: 'AI rules for a small team', image: { src: '/images/downloads/ai-rules-for-a-small-team.webp', alt: 'Page one of the free AI rules sheet: fine to use it for, never paste in, and who checks the answer', width: 744, height: 1053 }, paragraphs: ['One page to print and pin on the wall, with three short lists: what AI is fine for, what nobody should paste in, and who checks the answer.', 'Page two helps you change it to fit your team, and has the prompt if you want Copilot to write your own version. If your workplace already has an AI policy, follow that one.', 'Free, with no email address needed.'], downloads: [{ href: '/downloads/ai-rules-for-a-small-team.pdf', label: 'Get the page to print (PDF)' }, { href: '/downloads/ai-rules-for-a-small-team.docx', label: 'Get the copy you can change (Word)' }] },
      { id: 'weekly-tips', heading: 'Want more like this?', paragraphs: ['Join Weekly AI Tips and get practical AI tips by email. It is up to you. Every download on this page works without it.'], links: [{ href: '/#blog', label: 'Join Weekly AI Tips' }] },
    ],
  },
  {
    // Each book shows its real status. A book is only described as on sale, priced or linked
    // to Amazon once it is live with an ASIN; until then it says it is in review.
    path: '/books/', kind: 'company', eyebrow: 'Practical guides, written from delivered training',
    title: 'AI and Copilot Books by Eric Nwankwo | AI Vision Consulting',
    description: 'Microsoft 365 Copilot, Claude and workplace AI books by Newcastle trainer Eric Nwankwo. Fifteen titles on Amazon now, including Copilot for HR Teams and Copilot for Project Managers.',
    h1: 'Practical AI and Copilot books from AI Vision Consulting',
    intro: 'AI Vision Consulting publishes short, practical guides for people who already have AI tools at work and are not yet getting much from them. They are written by Eric Nwankwo, a Newcastle based AI trainer, and built from workshops delivered to real teams. Fifteen titles are on sale on Amazon now, each as a Kindle eBook and a paperback: fourteen AI Vision Practical Guides, covering Microsoft 365 Copilot, Copilot governance, Claude, AI for small business and AI for churches, and Civil Service Applications with AI.',
    sections: [
      { id: 'free', heading: 'Free downloads', paragraphs: ['Free pages and practice files you can print, change and use at work today. No email address needed.'], downloads: [{ href: '/books/free/', label: 'See all the free downloads' }] },
      { heading: 'Copilot Prompts: 100 workplace prompts for Microsoft 365 Copilot', image: { src: '/images/books/copilot-prompts-cover.jpg', alt: 'Front cover of Copilot Prompts by Eric Nwankwo, 100 workplace prompts for Microsoft 365 Copilot', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £9.99 for 99 pages.', 'Most people type a few words into Copilot, get an average answer and go back to doing the job by hand. The tool is rarely the problem. This book teaches the four part brief used in AI Vision workshops, the check lines that catch quiet errors such as rows skipped in a spreadsheet, and then gives 100 prompts for the work people actually do.', 'Every prompt states when to use it, what to check before trusting the answer, one variation, and whether it works on the free Copilot Chat included with most business Microsoft 365 plans or needs the paid Microsoft 365 Copilot licence.'], bullets: ['Email and Outlook, meetings and Teams, Word, Excel and PowerPoint', 'Grounded research with Copilot Notebooks', 'Planning, reports, and managing people without putting personal data at risk', 'A practice spreadsheet with deliberate faults, so you can see what a careful prompt catches', 'A five day plan for you, and a first month plan for a team'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HKPSH4XB', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HKRW9JPR', label: 'Buy the paperback on Amazon, £9.99' }, { href: '/copilot-training-newcastle/', label: 'Copilot training for teams in Newcastle' }] },
      { heading: 'Copilot for Excel: 70 prompts for spreadsheets, data checks and monthly reports', image: { src: '/images/books/copilot-for-excel-cover.jpg', alt: 'Front cover of Copilot for Excel by Eric Nwankwo, 70 prompts for spreadsheets, data checks and monthly reports', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 86 pages.', 'Written for the person who owns a spreadsheet other people depend on, and gets asked to explain the numbers. Copilot will restructure a sheet, write a formula and summarise the result in seconds. It will also do that on a date stored as text and hand back a confident answer that quietly misses a row. This book is built around catching that before a figure leaves your screen.'], bullets: ['What Copilot can see in a workbook, and how to keep it from editing until you have seen its plan', 'Making a file readable first: one header row, a real table, dates as dates', '70 prompts for inherited files, cleaning data, analysis, formulas, pivots, charts and honest forecasts', 'Turning a correct answer into monthly commentary a director will accept, then into a routine somebody else can run', 'A practice workbook with faults planted on purpose, building on the one from Copilot Prompts'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HKSY3F6D', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HKVL3NGV', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/copilot-training-newcastle/', label: 'Copilot training for teams in Newcastle' }] },
      { heading: 'Copilot Agents: 25 agents to build in Microsoft 365 Copilot and Copilot Studio', image: { src: '/images/books/copilot-agents-cover.jpg', alt: 'Front cover of Copilot Agents by Eric Nwankwo, 25 agents to build in Microsoft 365 Copilot and Copilot Studio, no coding needed', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 80 pages.', 'Every team has a job somebody keeps explaining: the leave policy, the house style, the month end steps, the question new starters always ask. A Copilot agent is Microsoft 365 Copilot set up once for one job, with its own instructions, files and starter prompts, so it answers the same way for everyone who uses it. This book shows how to build one in Agent Builder with no code, then gives 25 agents ready to copy and adapt.'], bullets: ['What an agent is, how it differs from a prompt, and how to build your first one in about twenty minutes', 'How to write instructions an agent actually follows, and what it can and cannot see', '25 agents grouped by job, each with instructions to paste, knowledge to connect, starter prompts and one check to run before anyone else uses it', 'Clear licence labels: free Copilot Chat, metered billing, or the paid Microsoft 365 Copilot licence', 'Testing, sharing safely, naming an owner, and when a job belongs in Copilot Studio or Power Automate instead'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HLBQJQYJ', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HRVS8PSK', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/copilot-training-newcastle/', label: 'Copilot training for teams in Newcastle' }] },
      { heading: 'Copilot for Outlook and Teams: 80 prompts for email, meetings and follow ups', image: { src: '/images/books/copilot-for-outlook-and-teams-cover.jpg', alt: 'Front cover of Copilot for Outlook and Teams by Eric Nwankwo, 80 prompts for email, meetings and follow ups, for UK office teams', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 80 pages.', 'Sixty unread emails on a Monday. A meeting with three decisions and nobody writing them down. This book gives 80 prompts for Microsoft Copilot in Outlook and Teams, each with the one check that stops Copilot quietly getting it wrong, so a suggestion in a thread never gets reported as a decision.'], bullets: ['Inbox triage in minutes, including the first morning back from leave', 'Long email threads summarised properly: what was agreed, what is still open, and the exact line quoted', 'Teaching Copilot your style once, then drafting, shortening, chasing, declining and replying to complaints', 'Teams meetings: catching up on one you missed, and closing every meeting with owners and dates', 'Playbooks for seven roles, a ten minute routine from meeting to sent follow up, and a free or paid label on every prompt'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HPZ86SG7', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HPZLQ3HX', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/copilot-training-newcastle/', label: 'Copilot training for teams in Newcastle' }] },
      { heading: 'Copilot for Managers: roll out Microsoft 365 Copilot to your team in 30 days', image: { src: '/images/books/copilot-for-managers-cover.jpg', alt: 'Front cover of Copilot for Managers by Eric Nwankwo, roll out Microsoft 365 Copilot to your team in 30 days, a UK playbook for licences, data and training', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 72 pages.', 'Most Copilot rollouts do not fail on day one. They fade around week three, when the novelty wears off and nobody has turned the tool into a habit. This book gives UK managers a week by week plan for the first 30 days, written for the person responsible for making Copilot work for 5 to 50 people. IT owns the settings. This book covers everything else.'], bullets: ['Before you buy: what free Copilot Chat does, what the paid licence adds, who gets one first, and a one page business case', 'Licences and costs in plain English, including what to ask about pay as you go billing and spending limits before you sign', 'The oversharing check: a one hour walk any manager can do, without admin rights, to find sensitive files the team can already reach', 'The 30 days: rules and a pilot group, training on real tasks, team habits, then measuring usage and time saved', 'A risk register, starter prompts for ten roles, and templates for AI use rules, a training session and a board summary'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HPZ52MN4', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HPZTBBMK', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/corporate-ai-training-uk/', label: 'Corporate AI training for UK teams' }] },
      { heading: 'AI for Small Business: a plain English guide for Newcastle and North East owners', image: { src: '/images/books/ai-for-small-business-cover.jpg', alt: 'Front cover of AI for Small Business by Eric Nwankwo, a plain English guide for Newcastle and North East owners, with ChatGPT and Copilot prompts', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 66 pages.', 'You write quotes in the evening, reply to reviews on your phone and chase invoices on a Friday. This plain English guide shows small business owners and sole traders how to use free ChatGPT and Microsoft Copilot for the jobs they actually do, how to give AI the facts so it does not invent prices, and how to keep customer information safe under UK GDPR.'], bullets: ['Starting safely: which tool to use, how to write a good prompt, and a green, amber, red rule for what never goes into AI', '60 prompts for quotes, social posts, Google Business Profile, review replies, invoice chasers, rotas, job adverts and funding applications', 'Prompts by trade: builders, cafés, salons, shops, professional services and charities', 'Every prompt works on free plans, with the checks to run before you use the answer', 'A five day plan to test AI on three of your own jobs, and where to find free support in the North East'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HR9SGW53', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HRB96Z8H', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/small-business-ai-automation/', label: 'AI automation for small businesses' }] },
      { heading: 'Copilot for Finance Teams: 60 prompts for month end, budgets and board packs', image: { src: '/images/books/copilot-for-finance-teams-cover.jpg', alt: 'Front cover of Copilot for Finance Teams by Eric Nwankwo, 60 prompts for month end, budgets and board packs, for UK accountants and finance staff', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 92 pages.', 'The close runs into day eight. The board pack is due on Thursday. The commentary says timing for the third month running. This book gives UK finance teams 60 prompts for Microsoft Copilot in Excel, Word, PowerPoint and Outlook, each with the one check that stops Copilot quietly getting a number wrong. Copilot prepares. You approve. It never approves, posts or pays.'], bullets: ['Month end close: a close timetable, a daily status from the tracker and the review pack a manager signs', 'Reconciliations and journals prepared for review: bank and supplier statements, accruals, prepayments and reclasses', 'Variance analysis turned into management accounts commentary and a board pack that says the same thing on every page', 'Budgets, forecasts and cash, VAT coding and Making Tax Digital links, purchase ledger and credit control', 'Starter prompts for eight roles, from finance directors to charity treasurers, with a free or paid label on every prompt'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HRCHM8XJ', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HRC2N6T7', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/copilot-training-newcastle/', label: 'Copilot training for teams in Newcastle' }] },
      { heading: 'Copilot for Word and PowerPoint: 60 prompts for reports, bids and board decks', image: { src: '/images/books/copilot-for-word-and-powerpoint-cover.jpg', alt: 'Front cover of Copilot for Word and PowerPoint by Eric Nwankwo, 60 prompts for reports, bids and board decks, for UK office teams', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 88 pages.', 'The report nobody wants to start. The deck due at nine. The bid answer that has to be true as well as fluent. This book gives UK office teams 60 prompts for Microsoft Copilot in Word and PowerPoint, each with the one check that stops a confident draft going out with a wrong figure, a missing condition or a promise nobody agreed to make.'], bullets: ['Starting a document from your notes: an outline first, then one section at a time, with gaps marked instead of filled', 'Rewriting, shortening and fixing the tone without losing the unless and the only if', 'Reports, bids and tender responses: mapping the question to the criteria and drafting inside the word limit', 'First draft decks from a prompt or a Word document, and fixing an existing deck so every title states the point', 'Board decks that get a decision, a report to deck routine, and playbooks for eight roles'], links: [{ href: 'https://www.amazon.co.uk/dp/B0H218K3T5', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HRTPWTLQ', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/copilot-training-newcastle/', label: 'Copilot training for teams in Newcastle' }] },
      { heading: 'Claude for UK Office Work: 60 prompts and Projects for email, reports and meetings', image: { src: '/images/books/claude-for-uk-office-work-cover.jpg', alt: 'Front cover of Claude for UK Office Work by Eric Nwankwo, 60 prompts and Projects for email, reports and meetings, with UK GDPR safe use', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £8.99 for 90 pages.', 'Claude can draft the email you rewrote three times, the report due on Friday and the meeting actions nobody wrote down, in about a minute. The hard part is knowing it used your facts, left nothing important out and promised nothing you did not agree. This book gives UK office staff 60 prompts and Projects for Claude, each with the one check that catches the mistake before it leaves your desk.'], bullets: ['Which plan you need: what the free plan does, what the paid plans add, and the one question to ask before using Claude for work', 'Emails and letters that sound like you, and reports and briefings built from your own notes', 'Meetings: agendas, notes into actions, transcripts into minutes and the follow up email', 'Long documents and spreadsheets: summaries that show their page numbers, and CSV exports checked before you trust a total', 'Projects and Artifacts for the jobs you repeat, with safe use and UK GDPR explained in plain English'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HRS5KKZ9', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HRS8MHZR', label: 'Buy the paperback on Amazon, £8.99' }, { href: '/ai-training-newcastle/', label: 'AI training in Newcastle' }] },
      { heading: 'Copilot Governance and Risk: check before you trust, for UK managers in finance and the public sector', image: { src: '/images/books/copilot-governance-and-risk-cover.jpg', alt: 'Front cover of Copilot Governance and Risk by Eric Nwankwo, check before you trust, with review habits, data checks and sign-off for UK managers in finance and the public sector', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is 106 pages and £9.99.', 'Copilot drafts the board paper, the variance commentary and the casework summary. Then somebody signs it. This book gives managers a working system: a four level sign-off ladder that matches the checking to what an output will be used for, six checks for any answer, and a data check a manager can run to test sensitivity labels and data loss prevention.', 'It covers review habits for finance and public sector teams, records, freedom of information and subject access requests, accountability and automated decisions, agents, incidents and the board paper, with seven ready made templates. Sources are listed and dated, and anything that could not be confirmed is marked. General guidance, not legal, data protection, financial or audit advice.'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HTK7YW5Y', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HTRZZZ18', label: 'Buy the paperback on Amazon, £9.99' }, { href: '/ai-training-newcastle/', label: 'AI training in Newcastle' }] },
      { heading: 'Copilot for Healthcare Teams: 60 prompts for referrals, rotas, meeting notes and patient letters', image: { src: '/images/books/copilot-for-healthcare-teams-cover.jpg', alt: 'Front cover of Copilot for Healthcare Teams by Eric Nwankwo, 60 prompts for referrals, rotas, meeting notes and patient letters, without touching clinical decisions', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is 66 pages and £9.99.', 'Health services run on admin, and much of it is typing. This guide shows medical secretaries, ward clerks, receptionists, booking teams, rota coordinators and practice managers how to hand Copilot a share of that work, while it stays away from clinical decisions and a person checks what is saved.', 'The 60 prompts are built on blank templates, processes and totals, never on real patients. It covers patient letters in plain English, referral paperwork without sorting or triaging anybody, rotas, honest minutes and handovers, one page of rules, and a dated snapshot of the rules for the NHS in England and HIPAA in the United States. For administrative work only, not clinical, legal or information governance advice.'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HX2H29SW', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HX3TYMSL', label: 'Buy the paperback on Amazon, £9.99' }, { href: '/copilot-training-newcastle/', label: 'Microsoft 365 Copilot training for teams' }] },
      { heading: 'AI for Churches: 50 prompts for sermon prep, newsletters, rotas and community outreach', image: { src: '/images/books/ai-for-churches-cover.jpg', alt: 'Front cover of AI for Churches by Eric Nwankwo, 50 prompts for sermon prep, newsletters, rotas and community outreach, with guardrails for ministry', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is 64 pages and £9.99.', 'AI can help a church with notices, rotas, invitations, minutes and first research for a talk. It should not preach, pray in your place or be trusted with anyone\'s secrets. This guide helps ministers, church secretaries, wardens, trustees and volunteers use it for the first kind of work and keep it out of the second.', 'It has 50 prompts for sermon research, services, newsletters, rotas, outreach and the church office, sermon prompts that question rather than write, a clear list of what never goes in, Bible and song copyright in plain English, and a one page church AI policy with a 30 day plan. It works with ChatGPT, Claude, Gemini or Microsoft Copilot. General guidance, not legal, safeguarding or theological advice.'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HX2GP6NZ', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HX2FRWVF', label: 'Buy the paperback on Amazon, £9.99' }, { href: '/ai-training-newcastle/', label: 'AI training in Newcastle' }] },
      { heading: 'Copilot for HR Teams: 65 prompts for job adverts, onboarding, policies and difficult conversations', image: { src: '/images/books/copilot-for-hr-teams-cover.jpg', alt: 'Front cover of Copilot for HR Teams by Eric Nwankwo, 65 prompts for job adverts, onboarding, policies and difficult conversations, fairly and safely', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is 71 pages and £9.99.', 'HR writes all day: job adverts, interview questions, offer emails, onboarding plans and policies. Copilot can take on much of that drafting, provided it never scores, ranks or rejects a person and never sees what it should not. This guide gives HR advisers, recruiters and HR managers the prompts and the rules together.', 'It covers fair job adverts and interviews, offers, onboarding and policies made clearer without changing the rules by accident, and preparing for difficult conversations without putting anybody\'s case into a chatbot. It includes one page of rules, templates, a 30 day plan and a dated snapshot of employment law in Great Britain, the United States and the European Union. General guidance, not legal or HR advice.'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HY3P5WF3', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HY425J97', label: 'Buy the paperback on Amazon, £9.99' }, { href: '/corporate-ai-training-uk/', label: 'Corporate AI training' }] },
      { heading: 'Copilot for Project Managers: 60 prompts for charters, RAID logs, status reports and steering group packs', image: { src: '/images/books/copilot-for-project-managers-cover.jpg', alt: 'Front cover of Copilot for Project Managers by Eric Nwankwo, 60 prompts for charters, RAID logs, status reports and steering group packs', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is 64 pages and £9.99.', 'Copilot can draft most of the paperwork a project runs on. It cannot tell you whether the project is in trouble. This guide gives project and programme managers, PMO staff, product owners and business analysts 60 prompts for the drafting, and the checks that keep the judgement with people.', 'It covers charters and business cases, RAID logs that get used, status reports that show what quietly disappeared since last week, steering group packs with the decision on page one, and change, testing, agile planning and closing. It explains what has changed in Planner, Project, Teams and Jira, checked on 20 December 2026, and works whichever method you use. It is not exam preparation.'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HY4399SZ', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HY3XZXHG', label: 'Buy the paperback on Amazon, £9.99' }, { href: '/copilot-training-newcastle/', label: 'Microsoft 365 Copilot training for teams' }] },
      { heading: 'Civil Service Applications with AI: honest STAR examples for EO, HEO, SEO and Grade 7', image: { src: '/images/books/civil-service-applications-with-ai-cover.jpg', alt: 'Front cover of Civil Service Applications with AI by Eric Nwankwo, honest STAR examples, personal statements and interview answers for EO, HEO, SEO and Grade 7', width: 1000, height: 1600 }, paragraphs: ['On sale now on Amazon. The Kindle edition is £4.99 and is also included in Kindle Unlimited. The paperback is £9.99 for 109 pages.', 'Use AI for a Civil Service application the right way, and still sound like you. The Civil Service’s own guidance allows AI to help refine your ideas, structure your own examples and check your writing. It does not allow AI to invent experience, write generic answers to copy, complete online tests, or answer interview questions. This book shows exactly where that line sits.'], bullets: ['How Civil Service recruitment works: Success Profiles, the nine behaviours, strengths, grades and campaign stages', 'The honest prompt method: prompts that question you and check drafts against official behaviour examples, without ever writing your experience for you', 'Behaviour examples at every grade, AO to Grade 7, each shown next to the generic version an AI tool would write', 'Personal statements, the Civil Service CV format and a complete example CV', 'The Civil Service Judgement Test, pre recorded interviews, strength questions, presentations, assessment centres and promotion for existing civil servants'], links: [{ href: 'https://www.amazon.co.uk/dp/B0HLL1GXXP', label: 'Buy the Kindle edition on Amazon, £4.99' }, { href: 'https://www.amazon.co.uk/dp/B0HLJCH8J9', label: 'Buy the paperback on Amazon, £9.99' }, { href: '/copilot-training-newcastle/', label: 'Copilot training for teams in Newcastle' }] },
      { heading: 'Written from training that was actually delivered', paragraphs: ['The material comes from workshops run for UK organisations, including a 90 minute Microsoft 365 Copilot workshop delivered for FDQ Limited in September 2026, and a 12 week practical AI course delivered for the AI Vision Community.', 'That is also why the books spend time on checking. In one workshop, Copilot summarised a 350 row spreadsheet and quietly left out a single record, because one date had been typed as text. Nothing was false and nothing was flagged. Knowing how to catch that is worth more than any clever wording.'], links: [{ href: '/case-studies/', label: 'Training delivered in practice' }] },
      { heading: 'The AI Vision Practical Guides series', paragraphs: ['Each guide is short, plain English and built around real tasks rather than product tours. British English, UK workplaces, and no assumption that the reader has a technical background.', 'There are fourteen titles in the series so far: nine on Microsoft 365 Copilot, one on Copilot agents, one on Copilot governance and risk, one on Claude, one on AI for small business and one on AI for churches. Civil Service Applications with AI sits in a separate series, the AI Vision Career Guides. New titles are confirmed here when each book is written, not before.'] },
      { heading: 'Buying for a team, or need more than a book', paragraphs: ['If your team needs more than a book, training is the faster route. Workshops run in person across the North East and live online anywhere in the UK, for up to 15 people in a 90 minute session.', 'For questions about the books, or to hear when a new title is published, send a short message through the contact page with the word books.'], links: [{ href: '/contact/', label: 'Contact AI Vision Consulting' }, { href: '/pricing/', label: 'Courses and prices' }] },
    ],
    faqs: [
      { question: 'Where can I buy the books?', answer: 'On Amazon. All fifteen titles are on sale as a Kindle eBook at £4.99, also in Kindle Unlimited, and as a paperback. The paperbacks of Copilot Prompts, Civil Service Applications with AI, Copilot Governance and Risk, Copilot for Healthcare Teams, AI for Churches, Copilot for HR Teams and Copilot for Project Managers are £9.99. Every other paperback is £8.99. Each book links to both editions on this page.' },
      { question: 'Are the books in Kindle Unlimited?', answer: 'Yes. The Kindle editions of all fifteen titles are enrolled in Kindle Unlimited, so members can read them at no extra cost. Each can also be bought outright for £4.99.' },
      { question: 'Is there a paperback?', answer: 'Yes, for every title, all 6 by 9 inches. Copilot Prompts is 99 pages and Civil Service Applications with AI is 109 pages, both £9.99. At £8.99 each: Copilot for Excel, 86 pages; Copilot Agents, 80 pages; Copilot for Outlook and Teams, 80 pages; Copilot for Managers, 72 pages; AI for Small Business, 66 pages; Copilot for Finance Teams, 92 pages; Copilot for Word and PowerPoint, 88 pages; and Claude for UK Office Work, 90 pages. At £9.99 each: Copilot Governance and Risk, 106 pages; Copilot for Healthcare Teams, 66 pages; AI for Churches, 64 pages; Copilot for HR Teams, 71 pages; and Copilot for Project Managers, 64 pages.' },
      { question: 'When were the books published?', answer: 'Copilot Prompts and Copilot for Excel went on sale in September 2026, followed by Copilot Agents and Civil Service Applications with AI on 29 September 2026. Copilot for Outlook and Teams and Copilot for Managers followed on 1 November 2026, AI for Small Business and Copilot for Finance Teams on 11 November 2026, and Copilot for Word and PowerPoint and Claude for UK Office Work on 15 November 2026. Copilot Governance and Risk, Copilot for Healthcare Teams, AI for Churches, Copilot for HR Teams and Copilot for Project Managers followed in December 2026.' },
      { question: 'Is there a book on Claude or ChatGPT, not only Copilot?', answer: 'Yes. Claude for UK Office Work covers email, reports and meetings in Claude, with most prompts working on the free plan. AI for Small Business uses free ChatGPT and Microsoft Copilot for quotes, posts, reviews and admin. AI for Churches works with ChatGPT, Claude, Gemini or Microsoft Copilot.' },
      { question: 'Do I need a paid Microsoft 365 Copilot licence to use the prompts?', answer: 'No, not for most of them. Many work with the free Copilot Chat included with most business Microsoft 365 plans, as long as you paste or upload the material yourself. Each prompt says which it needs.' },
      { question: 'Are the books written for UK workplaces?', answer: 'Yes. British English, UK workplace examples, and a clear rule on what should never be put into an AI tool. The author is based in Newcastle upon Tyne and trains teams across the North East and the UK.' },
      { question: 'Can you train my team instead?', answer: 'Yes. AI Vision Consulting runs Microsoft 365 Copilot and practical AI workshops for teams, in person in Newcastle and the North East or live online across the UK, starting at £995 for a 90 minute workshop for up to 15 people.' },
    ],
    relatedLinks: [
      { href: '/copilot-training-newcastle/', label: 'Microsoft 365 Copilot training for teams' },
      { href: '/about-eric-nwankwo/', label: 'About Eric Nwankwo' },
      { href: '/case-studies/', label: 'Completed training' },
    ],
    books: [
      {
        slug: 'copilot-prompts',
        name: 'Copilot Prompts',
        subtitle: '100 Workplace Prompts for Microsoft 365 Copilot, Tested with UK Teams in the North East',
        description: 'A practical guide to briefing Microsoft 365 Copilot at work: the four part brief, the check lines that catch missing data, and 100 prompts for Outlook, Teams, Word, Excel, PowerPoint, Copilot Notebooks, planning and reports.',
        about: ['Microsoft 365 Copilot', 'Prompt writing', 'Workplace productivity', 'Practical artificial intelligence'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-prompts-cover.jpg',
        datePublished: '2026-09-21',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HKPSH4XB', price: '4.99', datePublished: '2026-09-22' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HKRW9JPR', isbn: '9798176008395', price: '9.99', datePublished: '2026-09-21', numberOfPages: 99 },
        ],
      },
      {
        slug: 'copilot-for-excel',
        name: 'Copilot for Excel',
        subtitle: '70 Prompts for Spreadsheets, Data Checks and Monthly Reports',
        description: 'A practical guide to Microsoft 365 Copilot in Excel and the monthly reports spreadsheets feed: making a file readable, checking every answer, and 70 prompts for cleaning data, analysis, formulas, pivots, charts, forecasts and report commentary.',
        about: ['Microsoft 365 Copilot', 'Microsoft Excel', 'Data quality', 'Business reporting'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-excel-cover.jpg',
        datePublished: '2026-09-23',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HKSY3F6D', price: '4.99', datePublished: '2026-09-23' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HKVL3NGV', isbn: '9798176546163', price: '8.99', datePublished: '2026-09-24', numberOfPages: 86 },
        ],
      },
      {
        slug: 'copilot-agents',
        name: 'Copilot Agents',
        subtitle: '25 Agents to Build in Microsoft 365 Copilot and Copilot Studio, No Coding Needed',
        description: 'A practical guide to building Copilot agents in Microsoft 365: how an agent differs from a prompt, how to build one in Agent Builder with no code, and 25 agents ready to copy for reports, customers, training and repeat team questions.',
        about: ['Microsoft 365 Copilot', 'Copilot agents', 'Agent Builder', 'Workplace productivity'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-agents-cover.jpg',
        datePublished: '2026-09-29',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HLBQJQYJ', price: '4.99', datePublished: '2026-09-29' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HRVS8PSK', isbn: '9798177816876', price: '8.99', datePublished: '2026-09-29', numberOfPages: 80 },
        ],
      },
      {
        slug: 'copilot-for-outlook-and-teams',
        name: 'Copilot for Outlook and Teams',
        subtitle: '80 Prompts for Email, Meetings and Follow Ups, for UK Office Teams',
        description: 'A practical guide to Microsoft Copilot in Outlook and Teams: inbox triage, long email threads, drafting in your own style, meeting recaps and follow ups, with 80 prompts and the one check to run on each answer.',
        about: ['Microsoft 365 Copilot', 'Microsoft Outlook', 'Microsoft Teams', 'Workplace productivity'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-outlook-and-teams-cover.jpg',
        datePublished: '2026-11-01',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HPZ86SG7', price: '4.99', datePublished: '2026-11-01' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HPZLQ3HX', isbn: '9798166743084', price: '8.99', datePublished: '2026-11-01', numberOfPages: 80 },
        ],
      },
      {
        slug: 'copilot-for-managers',
        name: 'Copilot for Managers',
        subtitle: 'Roll Out Microsoft 365 Copilot to Your Team in 30 Days, a UK Playbook for Licences, Data and Training',
        description: 'A 30 day plan for UK managers rolling out Microsoft 365 Copilot to a team of 5 to 50 people: licences and costs, the oversharing check, weekly training on real tasks, measuring usage and the day 30 decision.',
        about: ['Microsoft 365 Copilot', 'Technology adoption', 'Change management', 'Staff training'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-managers-cover.jpg',
        datePublished: '2026-11-01',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HPZ52MN4', price: '4.99', datePublished: '2026-11-01' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HPZTBBMK', isbn: '9798166773159', price: '8.99', datePublished: '2026-11-01', numberOfPages: 72 },
        ],
      },
      {
        slug: 'ai-for-small-business',
        name: 'AI for Small Business',
        subtitle: 'A Plain English Guide for Newcastle and North East Owners, with ChatGPT and Copilot Prompts',
        description: 'A plain English guide to free ChatGPT and Microsoft Copilot for small business owners and sole traders: 60 prompts for quotes, posts, reviews and admin, prompts by trade, UK GDPR safe use and North East business support.',
        about: ['Small business', 'ChatGPT', 'Microsoft Copilot', 'Practical artificial intelligence'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/ai-for-small-business-cover.jpg',
        datePublished: '2026-11-11',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HR9SGW53', price: '4.99', datePublished: '2026-11-11' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HRB96Z8H', isbn: '9798166779885', price: '8.99', datePublished: '2026-11-11', numberOfPages: 66 },
        ],
      },
      {
        slug: 'copilot-for-finance-teams',
        name: 'Copilot for Finance Teams',
        subtitle: '60 Prompts for Month End, Budgets and Board Packs, for UK Accountants and Finance Staff',
        description: 'A practical guide to Microsoft Copilot for UK finance teams: 60 prompts for month end close, reconciliations, variance commentary, budgets, forecasts, VAT checks and board packs, each with the check that catches a wrong number.',
        about: ['Microsoft 365 Copilot', 'Management accounting', 'Month end close', 'Business reporting'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-finance-teams-cover.jpg',
        datePublished: '2026-11-11',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HRCHM8XJ', price: '4.99', datePublished: '2026-11-11' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HRC2N6T7', isbn: '9798141905384', price: '8.99', datePublished: '2026-11-11', numberOfPages: 92 },
        ],
      },
      {
        slug: 'copilot-for-word-and-powerpoint',
        name: 'Copilot for Word and PowerPoint',
        subtitle: '60 Prompts for Reports, Bids and Board Decks, for UK Office Teams',
        description: 'A practical guide to Microsoft Copilot in Word and PowerPoint: 60 prompts for reports, bids, tender responses and board decks, from notes to a report and from a report to a deck, with every claim checked.',
        about: ['Microsoft 365 Copilot', 'Microsoft Word', 'Microsoft PowerPoint', 'Business writing'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-word-and-powerpoint-cover.jpg',
        datePublished: '2026-11-15',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0H218K3T5', price: '4.99', datePublished: '2026-11-15' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HRTPWTLQ', isbn: '9798141939549', price: '8.99', datePublished: '2026-11-15', numberOfPages: 88 },
        ],
      },
      {
        slug: 'claude-for-uk-office-work',
        name: 'Claude for UK Office Work',
        subtitle: '60 Prompts and Projects for Email, Reports and Meetings, with UK GDPR Safe Use',
        description: 'A practical guide to Claude for UK office staff: 60 prompts and Projects for emails, reports, meetings, long documents and spreadsheets, with plans compared and UK GDPR safe use explained in plain English.',
        about: ['Claude', 'Workplace productivity', 'Business writing', 'UK GDPR'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/claude-for-uk-office-work-cover.jpg',
        datePublished: '2026-11-15',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HRS5KKZ9', price: '4.99', datePublished: '2026-11-15' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HRS8MHZR', isbn: '9798142817907', price: '8.99', datePublished: '2026-11-15', numberOfPages: 90 },
        ],
      },
      {
        slug: 'copilot-governance-and-risk',
        name: 'Copilot Governance and Risk',
        subtitle: 'Check Before You Trust, with Review Habits, Data Checks and Sign-Off for UK Managers in Finance and the Public Sector',
        description: 'A practical guide to governing Microsoft Copilot for UK managers in finance and the public sector: a four level sign-off ladder, six checks for any answer, data checks, records, accountability and seven templates.',
        about: ['Microsoft 365 Copilot', 'AI governance', 'Risk management', 'Data protection'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-governance-and-risk-cover.jpg',
        datePublished: '2026-12-03',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HTK7YW5Y', price: '4.99', datePublished: '2026-12-03' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HTRZZZ18', isbn: '9798144054058', price: '9.99', datePublished: '2026-12-03', numberOfPages: 106 },
        ],
      },
      {
        slug: 'copilot-for-healthcare-teams',
        name: 'Copilot for Healthcare Teams',
        subtitle: '60 Prompts for Referrals, Rotas, Meeting Notes and Patient Letters, Without Touching Clinical Decisions',
        description: 'A practical guide to Microsoft Copilot for health care admin teams: 60 prompts for patient letters, referral paperwork, rotas, minutes and reports, built on templates rather than real patients, with rules for the NHS in England and HIPAA.',
        about: ['Microsoft 365 Copilot', 'Healthcare administration', 'NHS', 'Data protection'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-healthcare-teams-cover.jpg',
        datePublished: '2026-12-20',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HX2H29SW', price: '4.99', datePublished: '2026-12-20' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HX3TYMSL', isbn: '9798154996614', price: '9.99', datePublished: '2026-12-21', numberOfPages: 66 },
        ],
      },
      {
        slug: 'ai-for-churches',
        name: 'AI for Churches',
        subtitle: '50 Prompts for Sermon Prep, Newsletters, Rotas and Community Outreach, With Guardrails for Ministry',
        description: 'A practical guide to AI for churches: 50 prompts for sermon research, services, newsletters, rotas, outreach and the church office, with clear guardrails on confidentiality, copyright and a one page church AI policy.',
        about: ['Generative AI', 'Church administration', 'Ministry', 'ChatGPT'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/ai-for-churches-cover.jpg',
        datePublished: '2026-12-21',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HX2GP6NZ', price: '4.99', datePublished: '2026-12-21' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HX2FRWVF', isbn: '9798155000174', price: '9.99', datePublished: '2026-12-21', numberOfPages: 64 },
        ],
      },
      {
        slug: 'copilot-for-hr-teams',
        name: 'Copilot for HR Teams',
        subtitle: '65 Prompts for Job Adverts, Onboarding, Policies and Difficult Conversations, Fairly and Safely',
        description: 'A practical guide to Microsoft Copilot for HR teams: 65 prompts for job adverts, fair interviews, offers, onboarding, policies and difficult conversations, with rules that keep decisions about people with people.',
        about: ['Microsoft 365 Copilot', 'Human resources', 'Recruitment', 'Employment law'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-hr-teams-cover.jpg',
        datePublished: '2026-12-28',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HY3P5WF3', price: '4.99', datePublished: '2026-12-28' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HY425J97', isbn: '9798158109805', price: '9.99', datePublished: '2026-12-28', numberOfPages: 71 },
        ],
      },
      {
        slug: 'copilot-for-project-managers',
        name: 'Copilot for Project Managers',
        subtitle: '60 Prompts for Charters, RAID Logs, Status Reports and Steering Group Packs',
        description: 'A practical guide to Microsoft Copilot for project managers: 60 prompts for charters, business cases, RAID logs, status reports and steering group packs, with checks that keep the judgement with people.',
        about: ['Microsoft 365 Copilot', 'Project management', 'Risk management', 'Microsoft Planner'],
        series: 'AI Vision Practical Guides',
        image: '/images/books/copilot-for-project-managers-cover.jpg',
        datePublished: '2026-12-28',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HY4399SZ', price: '4.99', datePublished: '2026-12-28' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HY3XZXHG', isbn: '9798158102752', price: '9.99', datePublished: '2026-12-28', numberOfPages: 64 },
        ],
      },
      {
        slug: 'civil-service-applications-with-ai',
        name: 'Civil Service Applications with AI',
        subtitle: 'Honest STAR Examples, Personal Statements and Interview Answers for EO, HEO, SEO and Grade 7',
        description: 'A practical guide to using AI for a UK Civil Service application within the official rules: honest prompts that question rather than write for you, behaviour examples at every grade, the Judgement Test, interviews, presentations and promotion.',
        about: ['Civil Service applications', 'Success Profiles', 'STAR method', 'Career development'],
        series: 'AI Vision Career Guides',
        image: '/images/books/civil-service-applications-with-ai-cover.jpg',
        datePublished: '2026-09-29',
        editions: [
          { bookFormat: 'https://schema.org/EBook', url: 'https://www.amazon.co.uk/dp/B0HLL1GXXP', price: '4.99', datePublished: '2026-09-30' },
          { bookFormat: 'https://schema.org/Paperback', url: 'https://www.amazon.co.uk/dp/B0HLJCH8J9', isbn: '9798177850313', price: '9.99', datePublished: '2026-09-29', numberOfPages: 109 },
        ],
      },
    ],
  },
  {
    path: '/pricing/', kind: 'pricing', eyebrow: 'Clear packages · Sensible scope',
    title: 'AI & Copilot Courses and Prices | AI Vision Consulting',
    description: 'AI and Copilot training from £95 per hour, bundles from £270 and team workshops from £995. Compare scope, free learning and consultancy before booking.',
    h1: 'AI and Copilot courses, with clear prices',
    intro: 'Choose Practical AI or Microsoft 365 Copilot for Work. Individual sessions last one hour and start at £95, with discounted bundles, while corporate training starts at £995. Fixed individual prices and clear team starting points make it easier to identify the right level.',
    sections: [
      { heading: 'Personalised AI training', paragraphs: ['A focused one-hour session is £95. Starter bundles are £270 for three hours, Momentum bundles are £510 for six hours and Complete programmes are £900 for twelve hours. Mix Practical AI and Microsoft 365 Copilot topics to suit your goals.', 'Each option is shaped around a defined learning goal and includes guided practice and relevant follow-up notes or resources.'] },
      { heading: 'Private groups and corporate teams', paragraphs: ['A private 90-minute small-group session for up to six people starts at £395. Corporate workshops start at £995 for 90 minutes with up to 15 people, and £1,450 for a half day or £2,450 for a full day with up to 20 people.', 'Committed multi-session rates: six-workshop programmes start at £4,800 (£800 per workshop). These require booking the full programme.'] },
      { heading: 'Automation and implementation', paragraphs: ['Automation work depends on the current process, systems, integrations, testing and documentation required. Discovery and implementation may be scoped as separate stages.', 'A free discovery call can establish whether a focused consultation or a wider scope is the sensible next step.'] },
    ],
    faqs: [
      ...buyerFaqs,
      { question: 'Can I mix Practical AI and Copilot topics?', answer: 'Yes. Individual bundles can combine either route. Each session lasts one hour and covers one agreed focus. We check your goals and tool access before confirming the plan.' },
      { question: 'Do I need to book a complete programme?', answer: 'No. Start with one session for £95. Three sessions are £270, six are £510 and twelve are £900. You can repeat a topic for more practice rather than covering something new every time.' },
      { question: 'Are software subscriptions included?', answer: 'No. Any paid AI tools, Microsoft licences or agent usage charges are separate. We check what you can access before agreeing the training. Use only tools and data approved by your employer.' },
      { question: 'Why do corporate prices say “from”?', answer: 'The starting prices cover the stated group size, scoping, tailored delivery and participant resources. Travel, extra cohorts, venue hire, third-party software and custom development are quoted separately.' },
      { question: 'Can a small group book without a corporate package?', answer: 'Yes. A private 90-minute group session starts at £395 for up to six people working towards one shared outcome.' },
      { question: 'Are community and employability programmes available?', answer: 'Yes. These programmes are scoped around the cohort, accessibility needs, delivery format and available funding.' },
    ],
  },
  {
    path: '/contact/', kind: 'contact', eyebrow: 'Talk through your requirement',
    title: 'Contact AI Vision Consulting | Newcastle & UK',
    description: 'Contact AI Vision Consulting about practical AI training, automation consulting or community and employability programmes.',
    h1: 'Discuss your AI training or automation requirement',
    intro: 'Tell us about your team, workflow or learning goal. You can send a message, email, WhatsApp or book a free discovery call through Cal.com.',
    sections: [
      { heading: 'What to include', paragraphs: ['A useful enquiry explains who the work is for, the task or challenge you want to address, your preferred timing and whether delivery is in Newcastle or remote elsewhere in the UK.', 'If you are asking about automation, describe the current process and systems without sending confidential information through the form.'] },
    ],
  },
  {
    path: '/privacy-policy/', kind: 'legal', eyebrow: 'Your data', title: 'Privacy Policy | AI Vision Consulting', description: 'Privacy policy for AI Vision Consulting, including personal data use, retention and data protection rights.', h1: 'Privacy Policy', intro: '', sections: []
  },
  {
    path: '/terms-of-service/', kind: 'legal', eyebrow: 'Legal agreement', title: 'Terms of Service | AI Vision Consulting', description: 'Terms governing use of the AI Vision Consulting website, enquiries, bookings and the delivery of agreed training or consulting services.', h1: 'Terms of Service', intro: '', sections: []
  },
  {
    path: '/cookie-policy/', kind: 'legal', eyebrow: 'Tracking and storage', title: 'Cookie Policy | AI Vision Consulting', description: 'Cookie policy explaining the cookies and related technologies used by the AI Vision Consulting website, including analytics and preferences.', h1: 'Cookie Policy', intro: '', sections: []
  },
  {
    path: '/404.html', kind: 'not-found', eyebrow: '404 error', title: 'Page Not Found | AI Vision Consulting', description: 'The requested page could not be found.', h1: 'Page not found', intro: 'The page may have moved or the address may be incorrect. Use the links below to return to practical AI training and automation resources.', sections: [], noindex: true
  },
] as const satisfies readonly SiteRoute[];

export const siteRoutes: readonly SiteRoute[] = ([...routes, ...courseRoutes, ...consultancyRoutes, freeTrainingRoute] as SiteRoute[]).map((route) => ({
  ...route,
  lastReviewed: contentMetadata[route.path]?.['last-reviewed'] ?? route.lastReviewed,
  description: clarifyVat(route.description),
  intro: clarifyVat(route.intro),
  sections: route.sections.map((section) => ({
    ...section,
    paragraphs: section.paragraphs.map(clarifyVat),
    ...(section.bullets ? { bullets: section.bullets.map(clarifyVat) } : {}),
  })),
  ...(route.faqs ? { faqs: route.faqs.map((faq) => ({ ...faq, answer: clarifyVat(faq.answer) })) } : {}),
}));
export const prerenderRoutes = siteRoutes.map((route) => route.path);

export function normalizeRoutePath(pathname: string) {
  const withoutQuery = pathname.split(/[?#]/)[0].toLowerCase();
  if (withoutQuery === '/' || withoutQuery === '/index.html') return '/';
  if (withoutQuery === '/404.html') return '/404.html';
  return `/${withoutQuery.replace(/^\/+|\/+$/g, '')}/`;
}

export function getSiteRoute(pathname: string): SiteRoute {
  const path = normalizeRoutePath(pathname);
  return siteRoutes.find((route) => route.path === path) ?? siteRoutes.find((route) => route.path === '/404.html')!;
}

export function routeCanonical(route: SiteRoute) {
  return `${SITE_URL}${route.path}`;
}
