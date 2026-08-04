import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiMui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGit,
  SiSocketdotio,
  SiPrisma,
  SiMongoose,
  SiJest,
  SiTestinglibrary,
  SiPostman,
  SiGraphql,
} from '@icons-pack/react-simple-icons';
import { Cloud } from 'lucide-react';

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
  { label: 'problems Solved', value: '169+' },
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
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', Icon: SiReact },
      { name: 'Next.js', Icon: SiNextdotjs },
      { name: 'Redux Toolkit', Icon: SiRedux },
      { name: 'Tailwind CSS', Icon: SiTailwindcss },
      { name: 'Material-UI', Icon: SiMui },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', Icon: SiNodedotjs },
      { name: 'Express.js', Icon: SiExpress },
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
      { name: 'Mongoose', Icon: SiMongoose },
    ],
  },
  {
    category: 'Testing',
    items: [
      { name: 'Jest', Icon: SiJest },
      { name: 'React Testing Library', Icon: SiTestinglibrary },
      { name: 'Postman', Icon: SiPostman },
    ],
  },
  {
    category: 'Infra',
    items: [
      { name: 'Docker', Icon: SiDocker },
      { name: 'AWS', Icon: Cloud },
      { name: 'Git/GitHub', Icon: SiGit },
    ],
  },
  {
    category: 'Real-time',
    items: [{ name: 'Socket.IO', Icon: SiSocketdotio }],
  },
];
