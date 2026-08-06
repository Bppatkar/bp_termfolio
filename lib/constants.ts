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
import { Cloud, Server, Repeat, TestTube2 } from 'lucide-react';

export const PROFILE = {
  name: 'Bhanu Pratap Patkar.',
  role: 'JavaScript Developer',
  tagline: 'building scalable web apps with Next.js, TypeScript & MERN stack.',
  github: 'https://github.com/Bppatkar',
  linkedin: 'https://www.linkedin.com/in/bppatkar/',
  leetcode: 'https://leetcode.com/u/Bppatkar/',
};

export const HERO_STATS = [
  { label: 'repositories', value: '120+' },
  { label: 'contributions', value: '2.2k+' },
  { label: 'problems Solved', value: '200+' },
  { label: 'projects Built', value: '20+' },
];

export const TERMINAL_LINES = [
  { cmd: 'whoami', output: ['Bhanu.patkar'] },
  {
    cmd: 'cat role.txt',
    output: ['javascript developer', 'MERN & Next.js stack'],
  },
  {
    cmd: 'ls repos/ --stars',
    output: [
      'JS_Knowledge ★ 1',
      'learning_c_cpp_dsa ★ 2',
      '110+ repositories total',
    ],
  },
  {
    cmd: 'cat leetcode.txt',
    output: ['169+ problems solved · rank #1,001,252'],
  },
];

export const ABOUT_INTRO =
  "I'm a Full-stack developer specializing in the MERN stack and Next.js, building production-grade web applications from architecture to deployment.";

export const ABOUT_STATUS =
  'Currently deepening my skills in microservices architecture and sharpening DSA in JavaScript to write more efficient, scalable systems.';

export const ABOUT_OPEN_TO =
  'Remote roles where I can own features end-to-end and ship real products with a team. Feel free to connect.';

export const TECH_STACK = [
  {
    category: 'Languages',
    items: [
      { name: 'JavaScript', Icon: SiJavascript },
      { name: 'TypeScript', Icon: SiTypescript },
      { name: 'HTML5', Icon: SiHtml5 },
      { name: 'CSS3', Icon: SiCss },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', Icon: SiReact },
      { name: 'Next.js', Icon: SiNextdotjs },
      { name: 'Redux Toolkit', Icon: SiRedux },
      { name: 'RTK Query', Icon: Repeat },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
      { name: 'Material-UI', Icon: SiMui },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs },
      { name: 'Express.js', Icon: SiExpress },
      { name: 'Socket.IO', Icon: SiSocketdotio },
    ],
  },
  {
    category: 'Database & Cache',
    items: [
      { name: 'MongoDB', Icon: SiMongodb },
      { name: 'PostgreSQL', Icon: SiPostgresql },
      { name: 'Redis', Icon: SiRedis },
      { name: 'GraphQL', Icon: SiGraphql },
    ],
  },
  {
    category: 'ORM / ODM',
    items: [
      { name: 'Prisma', Icon: SiPrisma },
      { name: 'Drizzle', Icon: SiDrizzle },
      { name: 'Mongoose', Icon: SiMongoose },
    ],
  },
  {
    category: 'Testing',
    items: [
      { name: 'Jest', Icon: SiJest },
      { name: 'React Testing Library', Icon: SiTestinglibrary },
      { name: 'Postman', Icon: SiPostman },
      { name: 'Supertest', Icon: TestTube2 },
      { name: 'Swagger', Icon: SiSwagger },
    ],
  },
  {
    category: 'Cloud & DevOps',
    items: [
      { name: 'Docker', Icon: SiDocker },
      { name: 'AWS EC2', Icon: Cloud },
      { name: 'Nginx', Icon: SiNginx },
      { name: 'PM2', Icon: Server },
      { name: 'GitHub Actions', Icon: SiGithubactions },
      { name: 'Cloudinary', Icon: SiCloudinary },
      { name: 'Render', Icon: SiRender },
      { name: 'Vercel', Icon: SiVercel },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git', Icon: SiGit },
      { name: 'GitHub', Icon: SiGithub },
      { name: 'Linux', Icon: SiLinux },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'MERN Stack Developer Intern',
    company: 'Gut Lernen Technocraft Pvt. Ltd.',
    location: 'Pune, India',
    duration: 'Nov 2025 – Apr 2026',
    points: [
      'Developed 10+ responsive React and Next.js components integrating REST APIs and secure authentication, collaborating cross-functionally with backend and design teams through Git-based workflows.',
      'Built and integrated 10+ REST API endpoints using Express.js and MongoDB, covering authentication and CRUD features; performed debugging, unit testing and deployment following Agile development practices.',
    ],
  },
];
