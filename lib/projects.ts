export type Project = {
  title: string;
  description: string;
  tech: string[];
  features: string[];
  liveLink: string;
  codeLink: string;
  category: 'mern' | 'nextjs' | 'react' | 'nodejs' | 'javascript' | 'html-css';
};

export const CATEGORIES: {
  label: string;
  value: Project['category'] | 'all';
}[] = [
  { label: 'all', value: 'all' },
  { label: 'mern', value: 'mern' },
  { label: 'next.js', value: 'nextjs' },
  { label: 'react', value: 'react' },
  { label: 'node.js', value: 'nodejs' },
  { label: 'javascript', value: 'javascript' },
  { label: 'html/css', value: 'html-css' },
];

export const PROJECTS: Project[] = [
  {
    title: 'SocialSphere – Production Ready Social Media Platform',
    description:
      'A production-grade full-stack social media platform built with Next.js, TypeScript and the MERN stack. Features scalable architecture, real-time notifications, secure authentication, Redis caching, Dockerized deployment, CI/CD and AWS production hosting.',
    tech: [
      'Next.js',
      'React',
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
      'Tailwind CSS',
      'Redux Toolkit',
      'RTK Query',
      'Cloudinary',
    ],
    features: [
      'JWT Authentication with Access & Refresh Tokens',
      'Role Based Access Control (RBAC)',
      '25+ REST APIs',
      'Real-time Notifications using Socket.IO',
      'Redis Caching',
      'Dockerized Frontend & Backend',
      'AWS EC2 + Nginx + PM2 Deployment',
      'GitHub Actions CI/CD',
      'Swagger API Documentation',
      'Jest & Supertest Testing',
    ],
    liveLink: 'https://social-mediaclient.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/social_media',
    category: 'mern',
  },
  {
    title: 'Eventually Consistent Form – MERN Full-Stack',
    description:
      'Production-deployed full-stack MERN application demonstrating distributed system patterns. Features automatic retry logic with exponential backoff, 3-layer duplicate prevention, real-time analytics dashboard, and a state machine implementation.',
    tech: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'Vite',
      'Tailwind CSS',
      'Render',
      'Vercel',
      'UUID',
      'Axios',
    ],
    features: [
      'Automatic retry on 503 errors (exponential backoff)',
      '3-layer duplicate prevention',
      '5-state finite state machine',
      'Real-time analytics dashboard',
      'CORS-enabled cross-domain deployment',
      'Mock API simulation (30/40/30 distribution)',
    ],
    liveLink: 'https://bhumio-client.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/Bhumio-_Eventually-Consistent-Form',
    category: 'mern',
  },
  {
    title: 'FutureBlink AI – Visual AI Orchestration Platform',
    description:
      'A production-deployed MERN stack AI orchestration tool that enables users to build visual logic flows, manage conversation history, and interact with AI-powered features.',
    tech: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'OpenRouter API',
      'Tailwind CSS',
      'JWT',
      'Render',
    ],
    features: [
      'Visual logic flow builder',
      'AI conversation history management',
      'Dark/Light mode toggle',
      'Real-time AI orchestration via OpenRouter',
      'Health monitoring endpoint',
    ],
    liveLink: 'https://futureblink-23or.onrender.com/',
    codeLink: 'https://github.com/Bppatkar/futureBlink',
    category: 'mern',
  },
  {
    title: 'QuickChat – Real-Time MERN Chat Application',
    description:
      'A feature-rich real-time chat application with Socket.IO, Cloudinary image sharing, customizable profiles, online status indicators, and unread message tracking.',
    tech: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Socket.IO',
      'Cloudinary',
      'Tailwind CSS',
      'JWT',
    ],
    features: [
      'Real-time messaging with Socket.IO',
      'Image sharing via Cloudinary',
      'Customizable user profiles',
      'Live online status indicators',
      'Unread message counts',
    ],
    liveLink: 'https://quick-chat-mern.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/QuickChat_mern',
    category: 'mern',
  },
  {
    title: 'Grocery Delivery MERN E-Commerce',
    description:
      'Complete grocery delivery platform with user/admin panels, shopping cart, order tracking, payment integration, and seller dashboard.',
    tech: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'JWT',
      'Tailwind CSS',
      'Payment Integration',
    ],
    features: [
      'User & Admin authentication',
      'Shopping cart & checkout',
      'Seller dashboard',
      'Order tracking system',
      'Payment gateway integration',
    ],
    liveLink: 'https://p4-grocery-delivery-frontend.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/p4-Grocery-Delivery',
    category: 'mern',
  },
  {
    title: 'Hospital Management System',
    description:
      'Complete healthcare management system for appointment scheduling, doctor management, patient records, and prescription tracking.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS', 'JWT'],
    features: [
      'Appointment booking & cancellation',
      'Doctor management with availability',
      'Secure patient health records',
      'Digital prescription system',
      'Admin dashboard',
    ],
    liveLink: 'https://p2-mern-hospital-management-client.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/p2-mern-hospital_management',
    category: 'mern',
  },
  {
    title: 'Stock Market Portfolio Tracker',
    description:
      'Beginner-friendly stock portfolio app to track investments with color-coded price changes and watchlist functionality.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'CSS', 'JavaScript'],
    features: [
      'Color-coded stock price changes',
      'Watchlist functionality',
      'Add stocks from watchlist',
      'Investment tracking',
    ],
    liveLink: 'https://stock-market-portfolio-app.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/stock-market-portfolio-app',
    category: 'mern',
  },
  {
    title: 'Todo Dashboard with News & Cricket Scores',
    description:
      'Full-stack MERN To-Do dashboard with JWT authentication, real-time external API integration, file uploads, and search functionality.',
    tech: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'JWT',
      'Multer',
      'Tailwind CSS',
      'Context API',
    ],
    features: [
      'JWT Authentication & Bcrypt Hashing',
      'CRUD with Search & File Uploads',
      'Live News API Integration',
      'Real-time Cricket Score API',
      'Protected Routes & Global State Management',
    ],
    liveLink: 'https://todo-with-news-and-cricket-score-phpqz2hoq.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/Todo_With_News_and_CricketScore',
    category: 'mern',
  },
  {
    title: 'Social Media Platform',
    description:
      'A social media application with user profiles, posts, likes, comments, and real-time interactions.',
    tech: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Socket.IO',
      'Tailwind CSS',
    ],
    features: [
      'User profiles & posts',
      'Like & comment system',
      'Real-time notifications',
      'Friend connections',
      'Image uploads',
    ],
    liveLink: 'https://social-media-app-mern.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/social-media',
    category: 'mern',
  },
  {
    title: 'Job Application Tracker Dashboard',
    description:
      'A full-stack MERN application for tracking job applications with interactive dashboard, resume management, and analytics.',
    tech: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Tailwind CSS',
      'JWT',
      'Vite',
      'Recharts',
    ],
    features: [
      'Interactive dashboard with statistics',
      'Job application CRUD operations',
      'Resume & cover letter uploads',
      'Application status tracking',
      'Data visualization with Recharts',
    ],
    liveLink: 'https://job-application-tracker-dashboard-1.onrender.com',
    codeLink: 'https://github.com/Bppatkar/Job-Application-Tracker-Dashboard',
    category: 'mern',
  },
  {
    title: 'DeepSeek AI Clone – Next.js Chat Interface',
    description:
      'Functional AI chat application with real-time interactions, user authentication via Clerk, chat history management, and DeepSeek API integration.',
    tech: [
      'Next.js',
      'TypeScript',
      'Clerk Auth',
      'Tailwind CSS',
      'DeepSeek API',
    ],
    features: [
      'Real-time AI chat interactions',
      'Clerk authentication',
      'Chat history management',
      'Rename & delete chat options',
      'DeepSeek API integration',
    ],
    liveLink: 'https://deep-seek-clone-next-js.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/DeepSeek_Clone_NextJs',
    category: 'nextjs',
  },
  {
    title: 'Next.js Learning Journey Projects',
    description:
      'Collection of projects built while learning Next.js including CourseZone, Meme Generator, and Authentication system.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'API Routes', 'Vercel'],
    features: [
      'App Router & Advanced Routing',
      'Server/Client Components',
      'Data fetching strategies',
      'API Endpoint creation',
      'Authentication system',
    ],
    liveLink: 'https://learning-next-js-nine-lemon.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/learning_next_js',
    category: 'nextjs',
  },
  {
    title: 'Next.js Blog with TypeScript',
    description:
      'A blog application built with Next.js and TypeScript, featuring dynamic routing, markdown posts, and a clean UI.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Markdown'],
    features: [
      'TypeScript Integration',
      'Dynamic Blog Routing',
      'Markdown Content Support',
      'SEO optimized',
    ],
    liveLink: 'https://next-js-blog-web-seven.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/nextJs_Blog_web',
    category: 'nextjs',
  },
  {
    title: 'Brainwave – Modern UI/UX Website',
    description:
      'A modern, visually stunning website with advanced animations, responsive design, and interactive UI components.',
    tech: ['React', 'JavaScript', 'CSS', 'Animations', 'Responsive Design'],
    features: [
      'Modern UI/UX design',
      'Advanced animations',
      'Fully responsive layout',
      'Interactive components',
    ],
    liveLink: 'https://brainwave-bhanu-pratap-patkars-projects.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/Brainwave',
    category: 'react',
  },
  {
    title: 'Barbershop Landing Page',
    description:
      'Sleek, animated landing page for a barbershop with GSAP animations, interactive pricing cards, and dynamic FAQ section.',
    tech: ['React', 'Tailwind CSS', 'GSAP', 'Responsive Design'],
    features: [
      'GSAP animations',
      'Interactive pricing cards',
      'Dynamic FAQ with search',
      '"Most Popular" tags',
    ],
    liveLink: 'https://dev-frend-assignment-five.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/devFrend_assignment',
    category: 'react',
  },
  {
    title: 'Atomic Blog with Fetch API',
    description:
      'Blog application using Fetch API to display and manage posts, built with React, React Router, and Tailwind CSS.',
    tech: ['React', 'React Router', 'Fetch API', 'Tailwind CSS', 'CRUD'],
    features: [
      'Fetch API Integration',
      'Blog CRUD Operations',
      '30 Auto-generated Blogs',
      'Dynamic content loading',
    ],
    liveLink: 'https://bhanu-automic-blog.netlify.app/',
    codeLink: 'https://github.com/Bppatkar/AtomicBlog',
    category: 'react',
  },
  {
    title: 'Video Player & Uploader',
    description:
      'Video player and uploader application with dual theme support, built using React, Chakra UI, and React Icons.',
    tech: ['React', 'JavaScript', 'Chakra UI', 'React Icons', 'Video'],
    features: [
      'Video upload functionality',
      'Chakra UI styling',
      'Dual color theme toggle',
      'Responsive video player',
    ],
    liveLink: 'https://bhanu-videoplayer-chakraui.netlify.app/',
    codeLink: 'https://github.com/Bppatkar/Video-Play-and-Upload',
    category: 'react',
  },
  {
    title: 'VPN Services Landing Page',
    description:
      'Responsive VPN service landing page built with React and Tailwind CSS, featuring modern design and cross-device compatibility.',
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'Responsive Design'],
    features: [
      'Fully Responsive Design',
      'Tailwind CSS Styling',
      'Cross-device Compatibility',
    ],
    liveLink: 'https://bhanu-innobytes-assignment.netlify.app/',
    codeLink: 'https://github.com/Bppatkar/InnoBytes-Services-Vpn-Assignment',
    category: 'react',
  },
  {
    title: 'Eat-N-Split Bill Splitter',
    description:
      'Bill splitting application where users can add friends and split expenses equally, built with React and Tailwind CSS.',
    tech: ['React', 'Tailwind CSS', 'State Management', 'JavaScript'],
    features: [
      'Bill splitting calculator',
      'Friend management system',
      'Equal contribution tracking',
    ],
    liveLink: 'https://bhanu-eat-n-split.netlify.app/',
    codeLink: 'https://github.com/Bppatkar/Eat-N-Split',
    category: 'react',
  },
  {
    title: 'npm Resume Package – CLI Resume',
    description:
      'Interactive resume accessible via terminal as an npm package, showcasing CLI development and package publishing skills.',
    tech: ['Node.js', 'npm', 'CLI', 'JavaScript', 'Chalk'],
    features: [
      'Terminal-based resume viewer',
      'Colorful formatted output',
      'npm package publication',
      'Easy installation (npx)',
    ],
    liveLink: 'https://www.npmjs.com/package/bhanu-pratap-patkar',
    codeLink: 'https://github.com/Bppatkar/npm-resume-package',
    category: 'nodejs',
  },
  {
    title: 'Constitution of DSA Patterns',
    description:
      'A strategic 4-step framework designed to identify the right algorithm before writing a single line of code. Features a pattern-recognition engine based on constraints, input/output types, and keyword triggers.',
    tech: ['HTML', 'JavaScript', 'CSS', 'Algorithms'],
    features: [
      '4-Step Framework (Constraints, Input, Output, Keywords)',
      '150+ pattern-based questions categorized',
      'Time Complexity prediction based on constraints',
      'Keyword-to-Pattern mapping',
    ],
    liveLink: 'https://constitution-of-dsa.vercel.app',
    codeLink: 'https://github.com/Bppatkar/namaste-dsa-bhanu',
    category: 'javascript',
  },
  {
    title: 'Calculator App',
    description:
      'Interactive calculator application with basic and advanced mathematical operations, built with vanilla JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation'],
    features: [
      'Basic arithmetic operations',
      'Clear and delete functions',
      'Keyboard support',
      'Error handling',
    ],
    liveLink: 'https://calculator-app-js.vercel.app/',
    codeLink: 'https://github.com/Bppatkar/calc',
    category: 'javascript',
  },
  {
    title: 'HTML/CSS Portfolio',
    description:
      'First portfolio website built purely with HTML and CSS as a beginner project to practice fundamentals.',
    tech: ['HTML', 'CSS', 'Responsive Design'],
    features: [
      'Pure HTML/CSS Portfolio',
      'Early Learning Project',
      'GitHub Pages Deployment',
    ],
    liveLink: 'https://bppatkar.github.io/MyPortfolio/',
    codeLink: 'https://github.com/Bppatkar/MyPortfolio',
    category: 'html-css',
  },
  {
    title: 'Music Production Landing Page',
    description:
      'Music-themed landing page created with HTML and CSS to practice layout and styling techniques.',
    tech: ['HTML', 'CSS', 'Layout Design'],
    features: [
      'Music theme design',
      'Pure HTML/CSS implementation',
      'Semantic HTML',
    ],
    liveLink: 'https://bppatkar.github.io/fullwebpage/',
    codeLink: 'https://github.com/Bppatkar/fullwebpage',
    category: 'html-css',
  },
  {
    title: 'Dominos Landing Page',
    description:
      'Practice landing page for Dominos built with React and React Router to learn routing fundamentals.',
    tech: ['React', 'React Router', 'HTML', 'CSS', 'JavaScript'],
    features: [
      'React Router implementation',
      'Landing page design',
      'Component structure',
    ],
    liveLink: 'https://bhanu-dominos-react.netlify.app/',
    codeLink: 'https://github.com/Bppatkar/dominosreact',
    category: 'react',
  },
  {
    title: 'Simple Todo App with Context API',
    description:
      'Practice todo app using React Context API and useReducer for state management, featuring add/delete functionality.',
    tech: ['React', 'Context API', 'useReducer', 'HTML', 'CSS'],
    features: [
      'Context API implementation',
      'useReducer for state management',
      'Add/delete todos',
    ],
    liveLink: 'https://bhanu-todoapp.netlify.app/',
    codeLink: 'https://github.com/Bppatkar/todoListWorking',
    category: 'react',
  },
];
