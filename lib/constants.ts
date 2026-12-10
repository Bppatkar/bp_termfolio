import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiMui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiGithubactions,
  SiCloudinary,
  SiRedis,
  SiDocker,
  SiSwagger,
  SiGit,
  SiGithub,
  SiSocketdotio,
  SiPrisma,
  SiDrizzle,
  SiMongoose,
  SiTestinglibrary,
  SiPostman,
  SiRender,
  SiVercel,
  SiJest,
  SiGraphql,
  SiNginx,
  SiLinux,
} from '@icons-pack/react-simple-icons';
import {
  Cloud,
  Server,
  Repeat,
  TestTube2,
  Binary,
  Network,
  Sparkles,
} from 'lucide-react';

export const PROFILE = {
  name: 'Bhanu Pratap Patkar',
  role: 'Full-Stack & Systems Engineer',
  tagline:
    'Building production Next.js, TypeScript, and MERN systems — engineered with Redis caching, fault-tolerant LLD, Docker, AWS EC2, and AI orchestration.',
  location: 'Jabalpur, India',
  email: 'bppatkar.dev@gmail.com',
  github: 'https://github.com/Bppatkar',
  linkedin: 'https://www.linkedin.com/in/bppatkar/',
  leetcode: 'https://leetcode.com/u/Bppatkar/',
  npm: 'https://www.npmjs.com/package/bhanu-pratap-patkar',
  npxCommand: 'npx bhanu-pratap-patkar',
};

export const HERO_METRICS = [
  { value: '25+', label: 'Production REST APIs' },
  { value: '2.2k+', label: 'GitHub Contributions' },
  { value: '150+', label: 'JS DSA Patterns' },
];

export const ABOUT_STATUS =
  'Focused on building reliable full-stack systems with Next.js, Node.js, Redis, Docker, and AWS EC2 while sharpening LLD, HLD, GenAI workflows, and JavaScript DSA.';

export const CAPABILITY_GROUPS = [
  {
    title: 'Web & Product',
    items: [
      'Next.js 16 & React 19',
      'TypeScript & JavaScript',
      'Redux Toolkit & RTK Query',
      'Tailwind CSS v4',
    ],
  },
  {
    title: 'Backend & Systems',
    items: [
      'Node.js & Express.js',
      'MongoDB & PostgreSQL',
      'Redis Caching & Socket.IO',
      'LLD, FSM & Idempotency',
    ],
  },
  {
    title: 'Cloud, DevOps & QA',
    items: [
      'Docker & AWS EC2',
      'Nginx & PM2 Clustering',
      'GitHub Actions CI/CD',
      'Jest, Supertest & Swagger',
    ],
  },
  {
    title: 'AI & Core CS',
    items: [
      'JavaScript DSA (150+ Patterns)',
      'OpenRouter & DeepSeek APIs',
      'Visual AI Workflow DAGs',
      'Prisma, Drizzle & Mongoose',
    ],
  },
];

export const TECH_STACK = [
  {
    category: 'Languages & Core CS',
    items: [
      { name: 'JavaScript', Icon: SiJavascript, color: '#EAB308' },
      { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
      { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', Icon: SiCss, color: '#1572B6' },
      { name: 'DSA (JS)', Icon: Binary, color: '#F59E0B' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', Icon: SiReact, color: '#06B6D4' },
      { name: 'Next.js', Icon: SiNextdotjs, color: 'currentColor' },
      { name: 'Redux Toolkit', Icon: SiRedux, color: '#764ABC' },
      { name: 'RTK Query', Icon: Repeat, color: '#8B5CF6' },
      { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Material-UI', Icon: SiMui, color: '#007FFF' },
    ],
  },
  {
    category: 'Backend & Systems',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs, color: '#339933' },
      { name: 'Express.js', Icon: SiExpress, color: 'currentColor' },
      { name: 'Socket.IO', Icon: SiSocketdotio, color: 'currentColor' },
      { name: 'GraphQL', Icon: SiGraphql, color: '#E10098' },
      { name: 'LLD / HLD', Icon: Network, color: '#10B981' },
      { name: 'GenAI & LLMs', Icon: Sparkles, color: '#8B5CF6' },
    ],
  },
  {
    category: 'Database & ORM',
    items: [
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', Icon: SiPostgresql, color: '#4169E1' },
      { name: 'Redis', Icon: SiRedis, color: '#DC382D' },
      { name: 'Prisma', Icon: SiPrisma, color: '#2D9CDB' },
      { name: 'Drizzle', Icon: SiDrizzle, color: '#84CC16' },
      { name: 'Mongoose', Icon: SiMongoose, color: '#EF4444' },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'Docker', Icon: SiDocker, color: '#2496ED' },
      { name: 'AWS EC2', Icon: Cloud, color: '#FF9900' },
      { name: 'Nginx', Icon: SiNginx, color: '#009639' },
      { name: 'PM2', Icon: Server, color: '#7C3AED' },
      { name: 'GitHub Actions', Icon: SiGithubactions, color: '#2088FF' },
      { name: 'Cloudinary', Icon: SiCloudinary, color: '#3448C5' },
      { name: 'Vercel', Icon: SiVercel, color: 'currentColor' },
      { name: 'Render', Icon: SiRender, color: '#6366F1' },
    ],
  },
  {
    category: 'Testing & Tools',
    items: [
      { name: 'Jest', Icon: SiJest, color: '#C21325' },
      { name: 'Testing Library', Icon: SiTestinglibrary, color: '#E33332' },
      { name: 'Supertest', Icon: TestTube2, color: '#10B981' },
      { name: 'Postman', Icon: SiPostman, color: '#FF6C37' },
      { name: 'Swagger', Icon: SiSwagger, color: '#65A30D' },
      { name: 'Git', Icon: SiGit, color: '#F05032' },
      { name: 'GitHub', Icon: SiGithub, color: 'currentColor' },
      { name: 'Linux', Icon: SiLinux, color: '#F59E0B' },
    ],
  },
];
export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  joiningDate: string;
  duration: string;
  stack: string[];
  points: string[];
}

/**
 * PLUG-AND-PLAY EXPERIENCE SECTION
 * Abhi ye empty rakha hai kyunki koi fake experience nahi dikhana hai.
 * Jab bhi aap job ya internship join karo, neeche wale block ko uncomment
 * karke apni real details bhar dena — UI apne aap render ho jayega.
 */
export const EXPERIENCE: ExperienceItem[] = [
  // {
  //   role: 'Software Engineer (Full-Stack)',
  //   company: 'Company Name Pvt. Ltd.',
  //   location: 'City / Remote',
  //   joiningDate: 'Jan 2027',
  //   duration: 'Jan 2027 – Present',
  //   stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker'],
  //   points: [
  //     'Architected and shipped production APIs and frontend modules end-to-end.',
  //     'Improved API latency and reliability using Redis caching and automated CI/CD.',
  //   ],
  // },
];
