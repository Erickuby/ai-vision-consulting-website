import generatedMetadata from './generatedBlogMetadata.json';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  promptLabel?: string;
  promptText?: string;
  note?: string;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export interface BlogContent {
  introduction: string[];
  keyTakeaways: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  ctaTitle: string;
  ctaText: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  categoryColor: string;
  readTime: string;
  date: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  authorRole: string;
  tags: string[];
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  comingSoon?: boolean;
  content?: BlogContent;
}

const author = {
  authorName: 'Eric Nwankwo',
  authorRole: 'Founder and AI Trainer, AI Vision Consulting',
};

const articleCatalogue: BlogPost[] = [
  {
    slug: 'what-is-ai',
    title: 'What Is AI? A Simple Explanation for Beginners',
    excerpt: 'A plain-English introduction to artificial intelligence, how AI systems are developed, common uses, and their limitations.',
    image: 'https://aivisionconsulting.co.uk/images/blog/what-is-ai.png',
    imageAlt: 'A plain-English visual guide to artificial intelligence, showing connected ideas around a human learner.',
    category: 'Fundamentals',
    categoryColor: '#00D4FF',
    readTime: '8 min read',
    date: '17 Mar 2026',
    publishedAt: '2026-03-17',
    updatedAt: '2026-07-20',
    ...author,
    tags: ['Artificial Intelligence', 'AI for Beginners', 'Responsible AI'],
    metaTitle: 'What Is AI? A Simple Explanation for Beginners',
    metaDescription: 'Learn what AI means, how machine-learning systems are trained, where AI appears in daily life, and why human review and data protection matter.',
    keywords: ['what is AI', 'AI explained simply', 'AI for beginners'],
  },
  {
    slug: '8-ai-prompts-every-job-seeker-needs-right-now',
    title: '8 AI Prompts for a More Focused Job Search',
    excerpt: 'Use these eight practical prompts to compare roles, strengthen truthful CV evidence, prepare for interviews and keep your own voice.',
    image: 'https://aivisionconsulting.co.uk/images/blog/8-ai-prompts-every-job-seeker-needs-right-now.png',
    imageAlt: 'Eight practical AI prompts arranged as a focused job-search toolkit.',
    category: 'Practical Guide',
    categoryColor: '#FFD700',
    readTime: '12 min read',
    date: '17 Mar 2026',
    publishedAt: '2026-03-17',
    updatedAt: '2026-07-20',
    ...author,
    tags: ['Job Search', 'CV Writing', 'AI Prompts'],
    metaTitle: '8 AI Prompts for a More Focused Job Search',
    metaDescription: 'Use eight practical AI prompts to analyse job descriptions, improve truthful CV evidence, prepare interviews and create more focused applications.',
    keywords: ['AI prompts for job seekers', 'AI CV prompts', 'AI job application prompts'],
  },
  {
    slug: 'use-ai-civil-service-application',
    title: "Can You Use AI for a Civil Service Application? What Is Allowed in 2026",
    excerpt: "Yes, within clear limits. A plain English guide to the official Civil Service rules on AI for applications, online tests and interviews, with a safe method and prompts.",
    image: "https://aivisionconsulting.co.uk/images/blog/use-ai-civil-service-application.png",
    imageAlt: "A Civil Service application document with a human review check mark, illustrating safe use of AI.",
    category: 'Careers and Employability',
    categoryColor: '#FFD700',
    readTime: "10 min read",
    date: "20 Jul 2026",
    publishedAt: "2026-07-20",
    updatedAt: "2026-09-24",
    ...author,
    tags: ['Civil Service Applications', 'Success Profiles', 'Responsible AI', 'Civil Service Judgement Test'],
    metaTitle: "Can You Use AI for Civil Service Applications? (2026 Rules)",
    metaDescription: "Yes, within limits. What the Civil Service lets you do with ChatGPT, Claude or Copilot for applications, tests and interviews, and what gets you rejected.",
    keywords: ['can you use AI for Civil Service applications', 'ChatGPT Civil Service application', 'AI Civil Service behaviours', 'Civil Service Judgement Test AI', 'Civil Service Success Profiles'],
  },
  {
    slug: 'ai-training-for-employees',
    title: "What Should Practical AI Training for Employees Include?",
    excerpt: "A buyer's guide to AI training that helps employees practise useful tasks while handling data, risk and quality responsibly.",
    image: "https://aivisionconsulting.co.uk/images/blog/ai-training-for-employees.png",
    imageAlt: "A practical workplace AI training session with three employees.",
    category: 'AI Training',
    categoryColor: '#C084FC',
    readTime: "8 min read",
    date: "20 Jul 2026",
    publishedAt: "2026-07-20",
    updatedAt: "2026-09-11",
    ...author,
    tags: ['Employee AI Training', 'Responsible AI', 'Workplace Skills'],
    metaTitle: "AI Training for Employees: What It Should Include (UK)",
    metaDescription: "What good AI training for employees covers: role based tasks, data rules, prompting, fact checking and manager follow up. A practical checklist for UK employers.",
    keywords: ['AI training for employees', 'workplace AI training', 'corporate AI workshop'],
  },
  {
    slug: 'what-to-automate-first-small-business',
    title: "What Should a Small Business Automate First? A Practical UK Guide",
    excerpt: "A practical method for choosing a first automation that saves useful time without creating unnecessary risk or complexity.",
    image: "https://aivisionconsulting.co.uk/images/blog/what-to-automate-first-small-business.png",
    imageAlt: "A simple small-business workflow showing which task to automate first.",
    category: 'AI Automation',
    categoryColor: '#00D4FF',
    readTime: "9 min read",
    date: "20 Jul 2026",
    publishedAt: "2026-07-20",
    updatedAt: "2026-07-20",
    ...author,
    tags: ['Small Business Automation', 'Workflow Design', 'Responsible AI'],
    metaTitle: "What Should a Small Business Automate First? UK Guide",
    metaDescription: "Learn which small business task to automate first using a practical scorecard covering time, frequency, errors, customer impact and data sensitivity.",
    keywords: ['what to automate first', 'small business automation UK', 'AI workflow automation'],
  },
  {
    slug: 'whatsapp-lead-automation-small-business',
    title: "WhatsApp Lead Automation for Small Businesses: What to Automate and What to Keep Human",
    excerpt: "A practical guide to building a WhatsApp lead workflow that responds quickly, hands off clearly and respects customer choice.",
    image: "https://aivisionconsulting.co.uk/images/blog/whatsapp-lead-automation-small-business.png",
    imageAlt: "Customer message bubbles moving from automation to a human handoff.",
    category: 'AI Automation',
    categoryColor: '#00D4FF',
    readTime: "9 min read",
    date: "20 Jul 2026",
    publishedAt: "2026-07-20",
    updatedAt: "2026-07-20",
    ...author,
    tags: ['WhatsApp Automation', 'Lead Handling', 'Customer Service'],
    metaTitle: "WhatsApp Lead Automation for Small Businesses",
    metaDescription: "Learn how small businesses can automate WhatsApp enquiries, qualification, booking and reminders while keeping consent, data and judgement human.",
    keywords: ['WhatsApp lead automation', 'WhatsApp bot small business', 'automated lead qualification'],
  },
  {
    slug: 'ai-chatbot-for-your-website',
    title: "Does Your Website Need an AI Chatbot? A Practical Checklist",
    excerpt: "A practical guide to deciding whether an AI chatbot, FAQ page or contact form is the right fit for your website.",
    image: "https://aivisionconsulting.co.uk/images/blog/ai-chatbot-for-your-website.png",
    imageAlt: "A website chatbot interface with routes to automated and human support.",
    category: 'AI Automation',
    categoryColor: '#00D4FF',
    readTime: "8 min read",
    date: "20 Jul 2026",
    publishedAt: "2026-07-20",
    updatedAt: "2026-07-20",
    ...author,
    tags: ['AI Chatbots', 'Website Support', 'Small Business'],
    metaTitle: "Does Your Website Need an AI Chatbot? Checklist",
    metaDescription: "Use this practical checklist to decide whether your website needs an AI chatbot, what to prepare, how to manage risk and what to measure before buying.",
    keywords: ['does my website need an AI chatbot', 'AI chatbot for website', 'document chatbot'],
  },
  {
    slug: 'how-to-start-an-ai-side-hustle',
    title: "How to Start an AI Side Hustle Without Selling Empty Promises",
    excerpt: "A grounded guide to turning an existing skill into a small AI-assisted service that solves a real problem and sets honest expectations.",
    image: "https://aivisionconsulting.co.uk/images/blog/how-to-start-an-ai-side-hustle.png",
    imageAlt: "A focused freelance service moving from a real problem to a useful solution.",
    category: 'AI for Business',
    categoryColor: '#F4B400',
    readTime: "9 min read",
    date: "20 Jul 2026",
    publishedAt: "2026-07-20",
    updatedAt: "2026-07-20",
    ...author,
    tags: ['AI Side Hustle', 'Freelancing', 'Service Business'],
    metaTitle: "How to Start an AI Side Hustle Without Empty Promises",
    metaDescription: "Build an honest AI side hustle around a real customer problem, a small service, clear scope, careful quality checks and practical UK business basics.",
    keywords: ['how to start an AI side hustle', 'AI freelance services', 'AI side hustle UK'],
  },
  {
    slug: 'ai-hallucination-and-rag',
    title: "Why AI Makes Things Up, and How to Ground It in Your Own Documents",
    excerpt: "A plain-English guide to why AI invents answers, how to work safely with that, and what retrieval augmented generation really changes.",
    image: "https://aivisionconsulting.co.uk/images/blog/ai-hallucination-and-rag.png",
    imageAlt: "An answer with three source citations beside an ungrounded guess marked with a warning.",
    category: 'Responsible AI',
    categoryColor: '#FFD700',
    readTime: "11 min read",
    date: "9 Aug 2026",
    publishedAt: "2026-08-09",
    updatedAt: "2026-08-09",
    ...author,
    tags: ['AI Hallucination', 'Responsible AI', 'Retrieval Augmented Generation'],
    metaTitle: "Why AI Makes Things Up and How Grounding Fixes It",
    metaDescription: "Understand why AI tools invent confident answers, the habits that keep everyday use safe, and how retrieval grounds a model in your own trusted documents.",
    keywords: ['AI hallucination', 'retrieval augmented generation', 'safe AI use UK'],
  },
  {
    slug: 'north-east-ai-growth-zone-small-business',
    title: "What the North East AI Growth Zone Means for Small Businesses",
    excerpt: "A plain-English guide to the North East AI Growth Zone for Newcastle business owners, and what to do about it in the next ninety days.",
    image: "https://aivisionconsulting.co.uk/images/blog/north-east-ai-growth-zone-small-business.png",
    imageAlt: "A regional map of the North East with data centre and small business icons connected by a network.",
    category: 'AI for Business',
    categoryColor: '#F4B400',
    readTime: "10 min read",
    date: "9 Aug 2026",
    publishedAt: "2026-08-09",
    updatedAt: "2026-08-09",
    ...author,
    tags: ['North East AI Growth Zone', 'Newcastle Business', 'AI Adoption'],
    metaTitle: "North East AI Growth Zone: What It Means for Business",
    metaDescription: "What the North East AI Growth Zone means for small businesses in Newcastle, Gateshead and Sunderland, plus practical steps to prepare without wasting money.",
    keywords: ['North East AI Growth Zone', 'AI Growth Zone Newcastle', 'AI for small business North East'],
  },
  {
    slug: 'get-found-in-ai-search-local-business',
    title: "How to Get Your Local Business Found in AI Search",
    excerpt: "Customers now ask an assistant before they open a map. Here is what actually influences whether your local business gets named.",
    image: "https://aivisionconsulting.co.uk/images/blog/get-found-in-ai-search-local-business.png",
    imageAlt: "An AI assistant answer panel naming a local business alongside a map pin and review stars.",
    category: 'AI Search Visibility',
    categoryColor: '#00D4FF',
    readTime: "10 min read",
    date: "9 Aug 2026",
    publishedAt: "2026-08-09",
    updatedAt: "2026-08-09",
    ...author,
    tags: ['AI Search', 'Local SEO', 'Small Business Visibility'],
    metaTitle: "Get Your Local Business Found in AI Search: UK Guide",
    metaDescription: "A practical UK guide to being found when customers ask ChatGPT, Gemini or Google AI Overviews for a local business, based on what the platforms actually say.",
    keywords: ['get found in AI search', 'local business ChatGPT recommendations', 'AI Overviews local SEO UK'],
  },
  {
    slug: 'ai-courses-newcastle',
    title: "AI Courses in Newcastle: Free, Funded and Paid Options",
    excerpt: "Where to actually learn AI in Newcastle and the North East, what each route costs, and how to pick one that changes what you can do at work.",
    image: "https://aivisionconsulting.co.uk/images/blog/ai-courses-newcastle.png",
    imageAlt: "A Newcastle learner comparing free, funded and paid AI course routes on a noticeboard.",
    category: 'AI Training',
    categoryColor: '#C084FC',
    readTime: "9 min read",
    date: "9 Aug 2026",
    publishedAt: "2026-08-09",
    updatedAt: "2026-08-09",
    ...author,
    tags: ['AI Courses Newcastle', 'Skills Bootcamps', 'AI Training North East'],
    metaTitle: "AI Courses in Newcastle: Free and Funded Options",
    metaDescription: "Compare free, funded and paid AI courses in Newcastle and the North East, who each route suits, what to check before enrolling and how to choose sensibly.",
    keywords: ['AI courses Newcastle', 'free AI training North East', 'AI skills bootcamp Newcastle'],
  },
  {
    slug: 'copilot-agent-mode-word-excel-powerpoint',
    title: "Copilot Agent Mode in Word, Excel and PowerPoint: What Actually Changes",
    excerpt: "Copilot now edits the document rather than advising you about it. A practical guide to what to hand over, what to keep, and how to check the result.",
    image: "https://aivisionconsulting.co.uk/images/blog/copilot-agent-mode-word-excel-powerpoint.png",
    imageAlt: "A document, a spreadsheet and a slide deck with a task list beside them showing completed steps.",
    category: 'AI Productivity',
    categoryColor: '#00D4FF',
    readTime: "10 min read",
    date: "31 Aug 2026",
    publishedAt: "2026-08-31",
    updatedAt: "2026-09-11",
    ...author,
    tags: ['Microsoft 365 Copilot', 'AI Productivity', 'Agent Mode'],
    metaTitle: "Copilot Agent Mode in Word, Excel and PowerPoint Explained",
    metaDescription: "What Agent Mode lets Copilot do in Word, Excel and PowerPoint: carry out multi step work inside the file. What it does well, what it gets wrong and how to check it.",
    keywords: ['Copilot Agent Mode', 'Copilot in Word Excel PowerPoint', 'Microsoft 365 Copilot agent mode'],
  },
  {
    slug: 'copilot-researcher-and-analyst-agents',
    title: "Researcher and Analyst in Microsoft 365 Copilot: When They Earn Their Keep",
    excerpt: "Copilot ships two specialist agents for research and data work. A practical guide to what each is for, the questions worth giving them, and how to verify the output.",
    image: "https://aivisionconsulting.co.uk/images/blog/copilot-researcher-and-analyst-agents.png",
    imageAlt: "A research question branching into cited sources beside a dataset resolving into a clear chart.",
    category: 'AI Productivity',
    categoryColor: '#00D4FF',
    readTime: "9 min read",
    date: "31 Aug 2026",
    publishedAt: "2026-08-31",
    updatedAt: "2026-09-11",
    ...author,
    tags: ['Microsoft 365 Copilot', 'AI Productivity', 'Copilot Agents'],
    metaTitle: "Copilot Researcher vs Analyst: The Difference Explained",
    metaDescription: "Researcher builds a briefing from the web and your work files. Analyst turns messy spreadsheets into patterns and charts. When to use each, and how to check them.",
    keywords: ['Copilot Researcher agent', 'Copilot Analyst agent', 'Microsoft 365 Copilot agents'],
  },
  {
    slug: 'copilot-cowork-and-credits',
    title: "Copilot Cowork and credits: check the task, cost and controls",
    excerpt: "A practical guide to Cowork access, usage-based charges and human review, with a small pilot checklist and links to focused training.",
    image: "https://aivisionconsulting.co.uk/images/blog/copilot-cowork-and-credits.png",
    imageAlt: "A long task running across mail, files and slides with a meter showing credits consumed.",
    category: 'AI for Business',
    categoryColor: '#F4B400',
    readTime: "9 min read",
    date: "31 Aug 2026",
    publishedAt: "2026-08-31",
    updatedAt: "2026-09-11",
    ...author,
    tags: ['Microsoft 365 Copilot', 'AI Automation', 'AI Costs'],
    metaTitle: "Copilot Cowork Credits: How the Cost Is Worked Out",
    metaDescription: "What drives Copilot Cowork credit costs (model use, retrieval, tool calls and runtime), how to check the real credit record, and how to tell if a task is worth it.",
    keywords: ['Copilot Cowork', 'Copilot Credits cost', 'Microsoft Copilot usage based billing'],
  },
  {
    slug: 'why-copilot-rollouts-stall',
    title: "Why Microsoft 365 Copilot Rollouts Stall, and What Actually Fixes Them",
    excerpt: "Licences do not create value, use does. The six reasons Copilot rollouts stall in UK organisations, and the sequence that gets people actually using it.",
    image: "https://aivisionconsulting.co.uk/images/blog/why-copilot-rollouts-stall.png",
    imageAlt: "A row of purchased licences beside a much smaller group of people actively using them.",
    category: 'AI Training',
    categoryColor: '#C084FC',
    readTime: "9 min read",
    date: "31 Aug 2026",
    publishedAt: "2026-08-31",
    updatedAt: "2026-08-31",
    ...author,
    tags: ['Microsoft 365 Copilot', 'AI Training', 'AI Adoption'],
    metaTitle: "Copilot Rollout: Why Adoption Stalls and How to Fix It",
    metaDescription: "Why Microsoft 365 Copilot adoption stalls after rollout: six organisational failures, from no use cases to no measurement, and a rollout sequence that works.",
    keywords: ['Copilot adoption', 'Microsoft 365 Copilot rollout', 'Copilot training for staff'],
  },
  {
    slug: 'copilot-notebooks-and-memory',
    title: "Copilot Notebooks and Memory: Stop Explaining Yourself Every Morning",
    excerpt: "Most Copilot time is wasted rebuilding context the tool forgot. Notebooks and Memory fix that, if you set them up deliberately rather than by accident.",
    image: "https://aivisionconsulting.co.uk/images/blog/copilot-notebooks-and-memory.png",
    imageAlt: "A notebook gathering chats, files and outputs for one project, with a memory panel beside it.",
    category: 'AI Productivity',
    categoryColor: '#00D4FF',
    readTime: "9 min read",
    date: "31 Aug 2026",
    publishedAt: "2026-08-31",
    updatedAt: "2026-08-31",
    ...author,
    tags: ['Microsoft 365 Copilot', 'AI Productivity', 'Copilot Notebooks'],
    metaTitle: "Copilot Notebooks and Memory: Keep Your Context",
    metaDescription: "Copilot Notebooks hold a project's context and Memory personalises replies. How to use both so you stop explaining your work again at the start of every chat.",
    keywords: ['Copilot Notebooks', 'Copilot memory personalisation', 'Microsoft 365 Copilot context'],
  },
  {
    slug: 'copilot-oversharing-data-readiness',
    title: "What Copilot Can See: Fixing Oversharing Before You Switch It On",
    excerpt: "Copilot does not break your permissions, it exposes them. A practical guide to finding overshared content and tightening it before the tool makes it easy to find.",
    image: "https://aivisionconsulting.co.uk/images/blog/copilot-oversharing-data-readiness.png",
    imageAlt: "A folder shared with everyone being narrowed to a named group before an assistant can reach it.",
    category: 'Responsible AI',
    categoryColor: '#FFD700',
    readTime: "9 min read",
    date: "31 Aug 2026",
    publishedAt: "2026-08-31",
    updatedAt: "2026-08-31",
    ...author,
    tags: ['Microsoft 365 Copilot', 'Responsible AI', 'Data Governance'],
    metaTitle: "Copilot Oversharing: Find and Fix It Before Rollout",
    metaDescription: "Copilot oversharing explained: it can surface any file a user can already open. How to find overshared SharePoint content and close the gaps before your rollout.",
    keywords: ['Copilot oversharing', 'SharePoint permissions Copilot', 'Microsoft 365 Copilot data security'],
  },
  {
    slug: 'how-to-choose-an-ai-automation-consultant',
    title: "How to Choose an AI Automation Consultant in the UK",
    excerpt: "A practical UK buyer's guide to hiring help with automation: what a useful first engagement includes, questions to ask, and when training or a simple process change is enough.",
    image: "https://aivisionconsulting.co.uk/images/blog/how-to-choose-an-ai-automation-consultant.png",
    imageAlt: "A checklist of questions to ask before hiring an AI automation consultant.",
    category: 'AI Automation',
    categoryColor: '#00D4FF',
    readTime: "12 min read",
    date: "10 Nov 2026",
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    ...author,
    tags: ['AI Automation', 'Small Business Automation', 'Workflow Design'],
    metaTitle: "How to Choose an AI Automation Consultant in the UK",
    metaDescription: "A UK guide to choosing an AI automation consultant: questions to ask, what a workflow audit should include, starting prices, and when training is enough.",
    keywords: ['AI automation consultant UK', 'how to choose an AI consultant', 'AI workflow audit'],
  },
  {
    slug: 'hilton-hands-on-ai-training-day',
    title: "Inside a Hands-On AI Training Day with Hilton's EMEA Marketing and Loyalty Team",
    excerpt: "A look inside a full laptops-open AI training day with Hilton's EMEA Marketing and Loyalty team, from better prompts to reusable skills and agents.",
    image: "https://aivisionconsulting.co.uk/images/blog/hilton-hands-on-ai-training-day.png",
    imageAlt: "Eric Nwankwo leading a hands-on AI training session, with the team working on laptops around the table.",
    category: 'AI Training',
    categoryColor: '#C084FC',
    readTime: "6 min read",
    date: "15 Dec 2026",
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    ...author,
    tags: ['Corporate AI Training', 'Microsoft 365 Copilot', 'Prompting', 'AI Agents'],
    metaTitle: "Hands-On AI Training Day for Hilton's EMEA Marketing Team",
    metaDescription: "What a full laptops-open Copilot training day covered for Hilton's EMEA Marketing and Loyalty team: prompts, a prompt coach agent, skills, agents and plans.",
    keywords: ['corporate AI training', 'Copilot training for marketing teams', 'hands-on AI workshop UK', 'AI training case study'],
  },
];

const currentMetadata: Record<string, Partial<BlogPost>> = generatedMetadata;
export const blogPosts: BlogPost[] = articleCatalogue.map(post => ({ ...post, ...currentMetadata[post.slug] }));

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogPostHref(post: BlogPost) {
  return post.comingSoon ? '#resources' : `/blog/${post.slug}`;
}

export function isLiveBlogPost(post: BlogPost) {
  return !post.comingSoon;
}
