export type SimulatorKey =
  | 'socialsphere'
  | 'eventually-consistent'
  | 'futureblink'
  | 'dsa-constitution';

export interface FlagshipProject {
  id: string;
  number: string;
  simulator: SimulatorKey;
  title: string;
  subtitle: string;
  domain: string;
  architectureLine: string;
  description: string;
  highlights: string[];
  tech: string[];
  liveLink: string;
  codeLink: string;
}

export interface ArchiveProject {
  title: string;
  stack: string;
  focus: string;
  liveLink: string;
  codeLink: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'socialsphere',
    number: '01',
    simulator: 'socialsphere',
    title: 'SocialSphere',
    subtitle: 'Production-Ready Social Media Platform',
    domain: 'HLD • DevOps • Full-Stack',
    architectureLine: 'Nginx → PM2 Node Cluster → Redis Cache → MongoDB on AWS EC2',
    description:
      'Production-grade full-stack social platform built with Next.js, TypeScript, and the MERN stack featuring 25+ REST APIs, Redis caching, real-time Socket.IO notifications, Dockerized services, and GitHub Actions CI/CD to AWS EC2.',
    highlights: [
      'JWT Authentication with Access & Refresh token rotation + Role-Based Access Control (RBAC)',
      'Redis caching layer accelerating hot reads with real-time Socket.IO notifications',
      'Dockerized frontend & backend deployed on AWS EC2 behind Nginx reverse proxy + PM2',
      'Swagger API documentation backed by Jest & Supertest automated tests',
    ],
    tech: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Redis',
      'Socket.IO',
      'Docker',
      'AWS EC2',
      'Nginx',
      'PM2',
      'GitHub Actions',
    ],
    liveLink: 'https://social-mediaclient.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/social_media',
  },
  {
    id: 'eventually-consistent',
    number: '02',
    simulator: 'eventually-consistent',
    title: 'Eventually Consistent Form',
    subtitle: 'Distributed Systems Resilience Engine',
    domain: 'LLD • Fault Tolerance • FSM',
    architectureLine: '5-State FSM • Exponential Backoff on 503 • 3-Layer Idempotency',
    description:
      'Full-stack MERN application demonstrating distributed reliability patterns under flaky network conditions (30/40/30 simulated API distribution), guaranteeing zero duplicate writes across retries.',
    highlights: [
      '5-state Finite State Machine governing deterministic form submission lifecycles',
      'Automatic retry engine with exponential backoff on HTTP 503 failures',
      '3-layer duplicate prevention using client UUID idempotency keys & backend guards',
      'Real-time analytics dashboard tracking retry storms and eventual settlement',
    ],
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'UUID', 'Axios', 'Tailwind CSS'],
    liveLink: 'https://bhumio-client.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/Bhumio-_Eventually-Consistent-Form',
  },
  {
    id: 'futureblink',
    number: '03',
    simulator: 'futureblink',
    title: 'FutureBlink AI',
    subtitle: 'Visual AI Orchestration Platform',
    domain: 'GenAI • Workflow DAG • MERN',
    architectureLine: 'Prompt Node → Logic Router → OpenRouter LLM → Persistent Context',
    description:
      'Production-deployed MERN AI orchestration tool enabling users to build visual logic flows, persist conversation threads, and route real-time LLM calls via the OpenRouter API.',
    highlights: [
      'Visual logic flow builder for multi-step AI orchestration workflows',
      'JWT-authenticated conversation history persistence with dark/light UI',
      'Real-time OpenRouter model integration with dedicated health monitoring endpoint',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'OpenRouter API', 'JWT', 'Tailwind CSS'],
    liveLink: 'https://futureblink-23or.onrender.com/',
    codeLink: 'https://github.com/Bppatkar/futureBlink',
  },
  {
    id: 'dsa-constitution',
    number: '04',
    simulator: 'dsa-constitution',
    title: 'Constitution of DSA Patterns',
    subtitle: '4-Step Algorithmic Pattern Recognition Engine',
    domain: 'JavaScript DSA • First Principles',
    architectureLine: 'Constraints → I/O Shape → Keyword Triggers → Optimal Pattern',
    description:
      'A strategic 4-step framework designed to identify the right algorithm before writing a single line of code, mapping constraints, input/output shapes, and keyword triggers to 150+ categorized problems.',
    highlights: [
      'Constraint-to-Time-Complexity predictor eliminating brute-force guesswork',
      '150+ pattern-based DSA problems organized by structural triggers',
      'Instant keyword-to-pattern lookup built from first principles in JavaScript',
    ],
    tech: ['JavaScript', 'Algorithms', 'Data Structures', 'Complexity Analysis'],
    liveLink: 'https://constitution-of-dsa.vercel.app',
    codeLink: 'https://github.com/Bppatkar/namaste-dsa-bhanu',
  },
];

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    title: 'QuickChat — Real-Time MERN Messaging',
    stack: 'MERN • Socket.IO • Cloudinary • JWT',
    focus: 'Real-time chat, live online indicators, unread tracking & image sharing',
    liveLink: 'https://quick-chat-mern.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/QuickChat_mern',
  },
  {
    title: 'DeepSeek AI Clone',
    stack: 'Next.js • TypeScript • Clerk • DeepSeek API',
    focus: 'Authenticated AI chat workspace with thread rename/delete history',
    liveLink: 'https://deep-seek-clone-next-js.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/DeepSeek_Clone_NextJs',
  },
  {
    title: 'bhanu-pratap-patkar (npm CLI Resume)',
    stack: 'Node.js • npm Registry • Chalk',
    focus: 'Executable terminal resume published on npm via npx bhanu-pratap-patkar',
    liveLink: 'https://www.npmjs.com/package/bhanu-pratap-patkar',
    codeLink: 'https://github.com/Bppatkar/npm-resume-package',
  },
  {
    title: 'Job Application Tracker Dashboard',
    stack: 'MERN • Recharts • JWT',
    focus: 'Interactive job pipeline analytics, status CRUD & resume uploads',
    liveLink: 'https://job-application-tracker-dashboard-1.onrender.com',
    codeLink: 'https://github.com/Bppatkar/Job-Application-Tracker-Dashboard',
  },
  {
    title: 'Grocery Delivery E-Commerce',
    stack: 'MERN • Payments • Admin & Seller Panels',
    focus: 'Multi-role commerce platform with cart, checkout & order tracking',
    liveLink: 'https://p4-grocery-delivery-frontend.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/p4-Grocery-Delivery',
  },
  {
    title: 'Hospital Management System',
    stack: 'MERN • Role Dashboards • JWT',
    focus: 'Appointment booking, doctor availability, patient records & prescriptions',
    liveLink: 'https://p2-mern-hospital-management-client.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/p2-mern-hospital_management',
  },
];

// Backward-compatible export until /projects page switches to SplitBlueprintProjects in Step 5
export const PROJECTS = FLAGSHIP_PROJECTS;