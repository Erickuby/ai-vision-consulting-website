import { trainingCategories } from './training';
import { coursePathFor } from './courseContent';

export type CaseStudy = {
  id: string;
  title: string;
  delivery: string;
  paragraphs: string[];
  topics?: string[];
  weeks?: ProgrammeWeek[];
  resources?: string;
  quote?: ClientQuote;
  client?: typeof fdqClient;
  highlight?: { id: string; title: string };
  shorts?: { id: string; title: string }[];
  blogHref?: string;
};

export type ClientQuote = { text: string; name: string; source: string };

export const fdqClient = {
  name: 'FDQ Limited',
  description: 'Food and Drink Qualifications',
  website: 'https://www.fdq.org.uk/',
  logo: '/images/clients/fdq-logo.png',
  logoAlt: 'FDQ Limited — Food and Drink Qualifications',
};

export const hiltonClient = {
  name: 'Hilton',
  description: 'Hilton EMEA Marketing & Loyalty',
  website: 'https://www.hilton.com/',
  logo: '/images/clients/hilton-logo.png',
  logoAlt: 'Hilton',
};

// Claire Gibbs's public Google review, word for word. Posted 15 December 2026.
export const claireQuote: ClientQuote = {
  text: "Eric was a fantastically patient and knowledgeable trainer who took our team of 15 through a detailed and structured session to ensure we're extracting as much value as possible out of the tools our business pays for.",
  name: 'Claire Gibbs',
  source: 'Google review',
};

// Filled in as each video goes public on YouTube (IDs) and when the blog post is live.
const HILTON_HIGHLIGHT: { id: string; title: string } | undefined = { id: 'qFzzkXRZAhA', title: "I Trained Hilton's Marketing Team on AI. This Is What Worked." };
// The Short "What an AI skill actually is" (rjRIf9d2-3U) can go here once Eric wants it on the page.
const HILTON_SHORTS: { id: string; title: string }[] = [];
const HILTON_BLOG: string | undefined = undefined;

// Completed training confirmed by Eric for publication on 11 September 2026.
export type ProgrammeWeek = { number: number; title: string; href: string };

// The twelve weekly topics are sessions 1 to 12 of the Practical AI route, in the order
// they were taught. Derived rather than retyped so renaming a session on the pricing page
// updates the case study with it, and so the programme can never advertise a topic that is
// no longer sold.
//
// Session 13, Connecting AI to your other tools, is deliberately excluded: it is a later
// addition to the catalogue and was not part of the twelve weeks delivered.
export const programmeWeeks: ProgrammeWeek[] = trainingCategories
  .flatMap(category => category.sessions)
  .filter(session => session.number <= 12)
  .sort((a, b) => a.number - b.number)
  .map(session => ({ number: session.number, title: session.title, href: coursePathFor(session) }));

export const caseStudies: CaseStudy[] = [
  // Hilton named with Eric's go-ahead on 14 December 2026 (Hilton's contact agreed by email that the footage can be used
  // in AI Vision Consulting's marketing). Logo, video IDs and blog link are filled in only once each one is live.
  {
    id: 'hilton-emea-marketing-loyalty-ai-day',
    title: 'Microsoft 365 Copilot training for Hilton EMEA',
    client: hiltonClient,
    delivery: 'Completed training day · Hilton EMEA Marketing & Loyalty · London · 10 December 2026 · full day',
    paragraphs: [
      'Hilton is a global hospitality company. This training was delivered for its EMEA Marketing & Loyalty team, which covers Europe, the Middle East and Africa.',
      'Eric delivered a full, laptops-open day of Microsoft 365 Copilot training for a team of 15 on 10 December 2026. It was built around a job the team does every week: taking marketing performance data, working out what changed and why, and turning it into a PowerPoint report. All practice used fictional data, so nobody needed to work with confidential figures.',
      'The day followed one path: a better prompt becomes a clear instruction, the instruction becomes a reusable skill, and an agent uses that skill to do the work. Everyone built along with Eric, so the team can adapt and rebuild each piece themselves.',
    ],
    topics: [
      'Writing complete prompts with RGCSE: role, goal, context, sources and expectations',
      'Telling Copilot what “done” looks like, and asking it to say when a source does not contain the answer',
      'Building a prompt coach agent that turns a rough request into a complete prompt',
      'Using short command prompts, such as OUTCOME FIRST, ELI10 and FUTURE YOU, when time is tight',
      'Knowing when to ask Copilot a question and when to hand it a piece of work',
      'Creating reusable skills (SKILL.md files) and asking Copilot to write them',
      'Running a skill in Excel to check, analyse and explain a weekly marketing report',
      'Recording a skill in Excel from the steps a person takes',
      'Turning the finished analysis into a PowerPoint report with a second skill',
      'Building a Copilot agent that uses both skills',
      'Understanding plugins as a bridge between Copilot and data sources such as Power BI',
      'Asking Copilot for clarifying questions and a plan to approve before it starts',
    ],
    resources: 'The participant pack included a follow-along guide, copy-and-paste prompts, a practice reporting workbook with fictional data, two ready-made skills for Excel and PowerPoint, agent instructions and a list of 100 command prompts.',
    quote: claireQuote,
    highlight: HILTON_HIGHLIGHT,
    shorts: HILTON_SHORTS,
    blogHref: HILTON_BLOG,
  },
  {
    id: 'fdq-microsoft-365-copilot',
    title: 'Microsoft 365 Copilot training for FDQ Limited',
    client: fdqClient,
    delivery: 'Completed workshop · Leeds · 3 September 2026 · 90 minutes',
    paragraphs: [
      'FDQ Limited (Food and Drink Qualifications) is a Leeds-based awarding and end-point assessment organisation specialising in the food and drink industry.',
      'Eric delivered “Practical AI for Everyday FDQ Work”, a 90-minute Microsoft 365 Copilot workshop on 3 September 2026. The session combined live demonstrations with guided practice using workplace examples from qualifications and assessment.',
    ],
    topics: [
      'Writing clear prompts using goal, context, sources and expectations',
      'Reusing custom instructions and building a prompt-writing agent',
      'Working with email threads in Outlook and meeting actions in Teams',
      'Using Copilot Notebooks with relevant documents and source references',
      'Checking figures, spotting missing information and handling data safely',
    ],
    resources: 'Workshop resources included a follow-along pack, participant prompt pack and prompt-builder guide, with demonstration spreadsheets and an observation report.',

  },
  {
    id: 'ai-vision-community-training',
    title: 'A complete 12-week AI training course',
    delivery: 'Completed programme · AI Vision Community',
    paragraphs: [
      'Eric delivered a complete 12-week AI training course for the AI Vision Community.',
      'The live programme brought practical AI learning into a community setting, alongside Eric’s individual and corporate training.',
      'One topic a week, in the order below. Each was taught as a live session with practice and questions, and each is available now as a standalone one-hour session or as part of a bundle.',
    ],
    weeks: programmeWeeks,
  },
];
