/**
 * Single source of truth for portfolio site content.
 * Aligned with resume: uploads/shiwank_fullstack_developer_resume_v1.pdf
 *
 * Assumed / added (also listed in the PR):
 * - Freelance additions requested by the user (not on the PDF): React Native (Expo)
 *   marketplace (buyer + seller), AI chatbot, AI calling feature — described honestly
 *   without inventing metrics.
 * - Project case-study narrative (problem / approach) derived from resume bullets;
 *   no fabricated outcomes.
 * - Social URLs kept from the existing site (LinkedIn / GitHub).
 * - Site canonical URL set to GitHub Pages project URL.
 */

export type SkillItem = {
  name: string;
  icons: string[];
  description: string;
};

export type ProjectCaseStudy = {
  name: string;
  role: string;
  stack: string[];
  problem: string;
  approach: string;
  /** Optional public links — leave empty until provided */
  links?: { label: string; url: string }[];
  /** Optional screenshot asset paths under assets/ — leave empty until provided */
  screenshots?: string[];
  featured?: boolean;
};

export type ExperienceItem = {
  company: string;
  role: string;
  timePeriod: string;
  contributions: string[];
};

export const SITE = {
  name: 'Shiwank Sharma',
  title: 'Full Stack Engineer',
  tagline: 'Full Stack Engineer building scalable web products',
  location: 'Chandigarh, India',
  phone: '+91-8679140002',
  email: 'sharmashivank845@gmail.com',
  /** Canonical site URL for OG tags / sitemap (GitHub Pages). */
  url: 'https://shivank4687.github.io/my-portfolio',
  social: {
    github: 'https://github.com/shivank4687',
    linkedin:
      'https://www.linkedin.com/in/software-developer-shivank-sharma-b29b35176',
  },
  navBio:
    "Hi, I'm Shiwank Sharma, a Full Stack Engineer. Welcome to my personal website!",
  aboutIntro: [
    "I'm a full stack engineer based in Chandigarh. I design and build web applications end to end — from Angular and React frontends to Node.js, NestJS, and cloud-backed APIs.",
    'I focus on clear architecture, maintainable TypeScript, and shipping features that hold up in production: marketplaces, SaaS tooling, real-time systems, and AWS-integrated products.',
    'Open to full-time and freelance work. Explore my portfolio and resume, or get in touch.',
  ],
  aboutWhatIDo:
    'With experience across startups and product teams, I work across the stack — UI, APIs, databases, and deployment — and care about performance, reliability, and readable code.',
  metaDescription:
    'Shiwank Sharma — Full Stack Engineer specializing in Angular, Node.js, TypeScript, AWS, and scalable web applications.',
  metaKeywords:
    'Shiwank Sharma, Full Stack Engineer, Angular, Node.js, TypeScript, AWS, NestJS, Portfolio, Software Developer',
} as const;

/** Skills shown on the About page — rooted in the resume skill list. */
export const SKILLS: SkillItem[] = [
  {
    name: 'Angular',
    icons: ['angular'],
    description:
      'Building modular, responsive SPAs with Angular — standalone components, routing, and maintainable feature architecture.',
  },
  {
    name: 'React & React Native',
    icons: ['react'],
    description:
      'UI work in React for web, plus React Native (Expo) for cross-platform marketplace client apps.',
  },
  {
    name: 'Node.js & Express',
    icons: ['node'],
    description:
      'Backend APIs and services with Node.js and Express — REST, async workflows, and production-ready service boundaries.',
  },
  {
    name: 'NestJS',
    icons: ['nestjs'],
    description:
      'Structured backend applications with NestJS — modules, dependency injection, and scalable API design.',
  },
  {
    name: 'TypeScript & JavaScript',
    icons: ['js'],
    description:
      'Day-to-day languages across frontend and backend for typed, maintainable application code.',
  },
  {
    name: 'AWS',
    icons: ['aws'],
    description:
      'Hands-on with AWS services used in product work — including S3, IAM, and streaming/transcription-related integrations.',
  },
  {
    name: 'SQL & databases',
    icons: ['database'],
    description:
      'PostgreSQL, MySQL, and SQL Server — schema design, queries, and data modeling for application backends.',
  },
  {
    name: 'Python',
    icons: ['python'],
    description:
      'Automation, content tooling, monitoring scripts, and service integrations alongside the main TypeScript stack.',
  },
  {
    name: 'PHP & Laravel',
    icons: ['php', 'laravel'],
    description:
      'Marketplace and plugin work on Laravel/Bagisto, including payments, shipping, and storefront customization.',
  },
  {
    name: 'C# / .NET',
    icons: ['code'],
    description:
      'Experience building web apps and internal admin tools with .NET and MySQL.',
  },
  {
    name: 'HTML & CSS',
    icons: ['html5', 'css3'],
    description:
      'Semantic markup and responsive styling to support component-based UIs and accessible layouts.',
  },
  {
    name: 'Git',
    icons: ['git'],
    description:
      'Version control and collaboration with Git — branching, reviews, and shipping changes safely with the team.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Freelance',
    role: 'Fullstack Developer',
    timePeriod: 'Jan 2024 – Present',
    contributions: [
      'Set up and customized Bagisto Marketplace, including environment configuration, storefront optimization, and module integration, and handled full deployment to production servers.',
      'Developed custom Bagisto plugins such as shipping modules, payment gateways, and automated AI-based content generation tools.',
      'Implemented a marketplace escrow payment flow, including secure fund holding, staged releases, dispute handling, and integration with third-party payment providers to ensure safe buyer–seller transactions.',
      'Built a Python-based Quiz Generation Tool that automatically creates YouTube/Instagram Shorts–ready quizzes based on topic/context input, formats the final content, and auto-uploads the generated videos directly to linked Instagram and YouTube accounts.',
      'Developed an Instagram content scraper using Node.js & Angular, enabling content extraction, analytics visualization, and influencer performance tracking.',
      'Developed a Chrome extension for multi-timeframe stock analysis, integrating real-time market data, technical indicators, and automated pattern detection to provide quick insights directly inside the browser.',
      // User-requested additions (not on the PDF resume):
      'Building a React Native (Expo) marketplace app with separate buyer and seller experiences for browsing, listing, and order flows.',
      'Added an AI chatbot to support product questions and guided assistance inside the marketplace experience.',
      'Implemented an AI calling feature so users can interact with assistants over voice as part of the product workflow.',
    ],
  },
  {
    company: 'Ergode',
    role: 'Senior Software Developer (Full Stack)',
    timePeriod: 'Jan 2022 – May 2023',
    contributions: [
      'Contributed to building a SaaS product based on Amazon.',
      'Built a feature to schedule Amazon ads.',
      'Created an alert system for end users to notify them.',
      'Added state management for the frontend.',
      'Improved data processing for large datasets, making it faster and more efficient.',
      'Design and implementation of critical components and system architecture.',
      'Created a subscription feature.',
      'Primarily focused on the tech stack of Node.js, Angular, AWS, Jenkins, PostgreSQL, and Laravel.',
      'Conducted code reviews, ensuring quality standards, and managed deployment processes.',
    ],
  },
  {
    company: 'Visions',
    role: 'Software Development Engineer (Full Stack)',
    timePeriod: 'Feb 2020 – Jan 2022',
    contributions: [
      'Developed web application using .NET and MySQL, including building admin panels for internal tools.',
      'Created an admin panel in Angular and Node.js, including RESTful APIs, GraphQL integration, and complex MySQL queries.',
      'Contributed to client projects by completing tasks in Angular, React, Node.js, Laravel, PHP and Python.',
      'Engaged in requirement analysis and R&D to explore technical solutions for diverse client needs.',
      'Customized existing modules and implemented new features based on client-specific workflows and business logic.',
      'Integrated Google Maps APIs into client platforms for location-based features.',
      'Created a real-time organization management system using Angular, Node.js, WebSockets, and NGRX Store.',
      'Developed the frontend for a SaaS-based project management platform using Angular.',
      'Configured and maintained SFTP/FTP integrations with external partners.',
      'Implemented advanced video features—streaming, WebRTC, transcription, recording, and analytics—using Angular and AWS services.',
      'Diagnosed and resolved production issues and implemented optimization techniques to improve system performance.',
      'Participated in code reviews and handled deployment tasks for various projects.',
    ],
  },
];

export const EDUCATION = [
  {
    title: 'Specialized in Software Development & Problem Solving',
    institute: 'Scaler',
    timePeriod: '2023',
  },
  {
    title: 'BE / B.Tech / BS (Computer Science)',
    institute: 'Chitkara University',
    timePeriod: '2019',
    details: [
      'Core subjects: Data Structures, Algorithms, Operating Systems, DBMS, Computer Networks, Software Engineering.',
      'Hands-on labs, coding assignments, semester projects, contests, workshops, and hackathons.',
    ],
  },
];

export const RESUME_SKILLS = {
  technical: [
    ['Angular'],
    ['Node.js'],
    ['TypeScript / JavaScript'],
    ['React / React Native'],
    ['AWS'],
    ['PostgreSQL / MySQL / SQL Server'],
    ['Express.js'],
    ['Python'],
    ['PHP / Laravel'],
    ['C# / .NET'],
    ['Microservices'],
    ['HTML / CSS'],
    ['Git'],
  ] as [string, string?][],
  professional: [
    'Strong problem solver',
    'Effective communication',
    'Team collaboration',
    'Code review & delivery',
  ],
};

export const LANGUAGES: [string, string][] = [
  ['English', '(Professional)'],
  ['Hindi', '(Native)'],
];

export const INTERESTS = [
  'Problem solving',
  'Automation / scripting',
  'Trekking',
  'Travelling',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    name: 'Bagisto marketplace & custom plugins',
    role: 'Full Stack Developer',
    featured: true,
    stack: [
      'Bagisto',
      'Laravel',
      'PHP',
      'Payment integrations',
      'AWS S3',
      'Deployment',
    ],
    problem:
      'Clients needed a production marketplace with custom commerce flows — shipping, payments, escrow, and content tooling — not just a stock storefront.',
    approach:
      'Configured and customized Bagisto end to end, built plugins for shipping and payment gateways, added AI-assisted content generation, and shipped an escrow-style buyer–seller payment flow with staged releases and dispute handling.',
  },
  {
    name: 'React Native marketplace (Expo)',
    role: 'Full Stack Developer',
    featured: true,
    stack: ['React Native', 'Expo', 'TypeScript', 'REST APIs'],
    problem:
      'Needed a mobile marketplace experience with distinct buyer and seller journeys rather than a single generic app shell.',
    approach:
      'Building buyer and seller flows in React Native (Expo) for browsing, listings, and orders, backed by API integrations. Scope and stack details reflect ongoing freelance work; public links and screenshots can be added when available.',
    links: [],
    screenshots: [],
  },
  {
    name: 'AI chatbot & AI calling',
    role: 'Full Stack Developer',
    featured: true,
    stack: ['AI APIs', 'Node.js', 'TypeScript', 'Voice integrations'],
    problem:
      'Marketplace users needed faster product help and a voice path to assistants, not only static FAQ pages.',
    approach:
      'Integrated an AI chatbot for guided Q&A and an AI calling feature for voice conversations as part of the product workflow. Descriptions stay high-level where vendor specifics are not published.',
    links: [],
    screenshots: [],
  },
  {
    name: 'Extreme E-commerce (SaaS)',
    role: 'Full Stack Developer',
    featured: true,
    stack: [
      'Angular',
      'Node.js',
      'PostgreSQL',
      'Laravel',
      'Microservices',
      'AWS (Advertising, Seller Central)',
    ],
    problem:
      'Amazon-oriented SaaS needed reliable ad scheduling, alerts, subscriptions, and high-volume data processing across frontend and backend.',
    approach:
      'Worked full stack on Angular + Node.js services with PostgreSQL and Laravel pieces, including Amazon advertising/Seller Central integrations, frontend state management, and architecture for critical components.',
  },
  {
    name: 'SpeakOut',
    role: 'Front-end Developer',
    featured: false,
    stack: [
      'Angular',
      'WebSockets',
      'WebRTC',
      'AWS Transcribe',
      'AWS S3',
      'AWS Kinesis Video',
    ],
    problem:
      'The product required real-time video communication plus transcription and recording, not a simple media player page.',
    approach:
      'Built frontend experiences around streaming, WebRTC, transcription, recording, and analytics using Angular with AWS media services.',
  },
  {
    name: 'Organization management application',
    role: 'Full Stack Developer',
    featured: false,
    stack: ['Angular', 'Node.js', 'SQL', 'NgRx', 'WebSockets'],
    problem:
      'Teams needed live operational visibility and chat-style collaboration inside an organization management product.',
    approach:
      'Delivered real-time dashboards and chat features with Angular, Node.js, WebSockets, and NgRx-backed state.',
  },
  {
    name: 'Diabetes App',
    role: 'Front-end Developer',
    featured: false,
    stack: ['Angular', 'GraphQL', 'Apollo Client', 'NgRx'],
    problem:
      'A health product needed a customized frontend with shared state and GraphQL data access beyond default modules.',
    approach:
      'Implemented Angular UI with Apollo GraphQL, NgRx state management, and module customizations for product-specific flows.',
  },
  {
    name: 'Integration monitoring & alerting',
    role: 'Full Stack Developer',
    featured: false,
    stack: ['Python', 'Node.js', 'REST', 'FTP / SFTP', 'Dashboards'],
    problem:
      'Partner integrations over REST, FTP, and SFTP failed silently or without clear operational signal.',
    approach:
      'Implemented real-time monitoring, automated health checks, retries, failure notifications, and dashboards for success/error trends; collaborated with infrastructure teams on network and server issues.',
  },
  {
    name: 'Content & growth tooling',
    role: 'Full Stack Developer',
    featured: false,
    stack: ['Python', 'Node.js', 'Angular', 'YouTube / Instagram APIs'],
    problem:
      'Content workflows for short-form video and influencer research were manual and slow to repeat.',
    approach:
      'Built a quiz/video generation pipeline with auto-upload to linked accounts, plus an Instagram scraper with analytics visualization for performance tracking.',
  },
  {
    name: 'Stock analysis Chrome extension',
    role: 'Full Stack Developer',
    featured: false,
    stack: ['JavaScript', 'Chrome Extension APIs', 'Market data APIs'],
    problem:
      'Traders needed multi-timeframe signals inside the browser without jumping between tools.',
    approach:
      'Developed a Chrome extension combining real-time market data, technical indicators, and pattern detection for quick in-browser insights.',
  },
  {
    name: 'Snake Game (C++)',
    role: 'Developer',
    featured: false,
    stack: ['C++', 'Data structures'],
    problem:
      'Practice project to apply arrays, linked lists, and basic I/O in a complete console game loop.',
    approach:
      'Implemented a console Snake game with data-structure-backed state, input handling, and file features.',
  },
];

export const RESUME = {
  name: SITE.name,
  title: SITE.title,
  phone_number: SITE.phone,
  email: SITE.email,
  address: SITE.location,
  description: `${SITE.aboutIntro[0]} ${SITE.aboutIntro[1]}`,
  experience: EXPERIENCE.map((e) => ({
    name: e.company,
    role: e.role,
    time_period: e.timePeriod,
    contributions: e.contributions,
  })),
  education: EDUCATION,
  skills: RESUME_SKILLS,
  languages: LANGUAGES,
  interests: INTERESTS,
  projects: PROJECTS.map((p) => ({
    name: p.name,
    role: p.role,
    skills: p.stack.join(', '),
  })),
  social: SITE.social,
};

export function featuredProjects(limit = 4): ProjectCaseStudy[] {
  const featured = PROJECTS.filter((p) => p.featured);
  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }
  return PROJECTS.slice(0, limit);
}
