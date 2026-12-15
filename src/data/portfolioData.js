import adeenPhoto from '../assets/images/adeen.jpeg';
import aqaratCover from '../assets/images/aqarat.png';
import blabbleCover from '../assets/images/blabble.png';
import boosstedCover from '../assets/images/booosted.png';
import hammadPhoto from '../assets/images/hammad.jpeg';
import meerPhoto from '../assets/images/meer.jpeg';
import obaidPhoto from '../assets/images/obaid.jpeg';
import profilePicture from '../assets/images/profile-picture.png';
import saqlainPhoto from '../assets/images/saqlain.jpeg';
import usmanPhoto from '../assets/images/usman.jpeg';
import xonCover from '../assets/images/xon.png';
import zainCover from '../assets/images/zain.png';
import zainabPhoto from '../assets/images/zainab.jpeg';
import zendashCover from '../assets/images/zendash.png';

export const SKILL_ICONS = {
  frontend: [
    { id: 'react-icon', name: 'React', color: 'cyan' },
    { id: 'js-icon', name: 'JavaScript', color: 'yellow' },
    { id: 'tailwindcss-icon', name: 'Tailwind CSS', color: 'sky' },
    { id: 'html-icon', name: 'HTML5', color: 'orange' },
    { id: 'css-icon', name: 'CSS3', color: 'blue' },
    { id: 'scss-icon', name: 'Sass', color: 'pink' },
  ],
  tools: [
    { id: 'git-icon', name: 'Git', color: 'orange' },
    { id: 'npm-icon', name: 'NPM', color: 'red' },
    { id: 'figma-icon', name: 'Figma', color: 'purple' },
  ],
};

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#technologies', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#recommendations', label: 'Recommendations' },
  { href: '#contact', label: 'Contact' },
];

export const HERO = {
  title: 'Ayyan Amir',
  role: 'Full-Stack AI Engineer',
  tagline: 'Production-Grade AI & Agentic Systems',
  intro:
    'Full-stack engineer with 5+ years building scalable web apps and AI-powered platforms: RAG chatbots, LLM integrations and agentic workflows, on React, Django and PostgreSQL. I lead frontend teams and ship products end to end, from architecture to deployment.',
};

export const ABOUT = {
  photo: profilePicture,
  description:
    'Software engineer with 5+ years building scalable, high-performance web applications and AI-powered platforms. At Cogent Labs I lead the frontend team, mentor engineers and built the shared component library the whole company ships with, and I have grown into full-stack delivery with Django and PostgreSQL. Before that I built interfaces for Zain Group and Aqarat at LogicsDrive. I care about clean code, intuitive UX and test-driven work in Agile teams.',
  highlights: [
    { label: 'Experience', value: '5+ Years' },
    { label: 'Location', value: 'Lahore, PK' },
    { label: 'Focus', value: 'AI & Agentic Systems' },
  ],
  services: [
    {
      title: 'AI & Agentic Systems',
      desc: 'RAG pipelines with vector search, LLM integration and agents built with LangChain, LangGraph and MCP, shipped in production.',
    },
    {
      title: 'Frontend Architecture',
      desc: 'Crafting scalable, maintainable React systems with modern state management.',
    },
    {
      title: 'Backend & APIs',
      desc: 'REST and real-time APIs with Django, DRF and FastAPI, streaming over WebSockets and SSE, backed by PostgreSQL and Redis.',
    },
    {
      title: 'UI/UX Engineering',
      desc: 'Prioritizing accessibility and micro-interactions for elite user satisfaction.',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'booosted',
    title: 'Booosted',
    subtitle: 'AI Chatbots · Cogent Labs',
    description:
      'An end-to-end RAG chatbot platform I own from the React frontend to the AI layer. Clients train bots on file uploads and web URLs that are chunked, embedded and indexed for vector search, and answers stream into their own branded widget in real time.',
    tags: ['AI', 'RAG', 'Vector Search', 'React', 'Django', 'PostgreSQL', 'SSE'],
    link: 'https://booosted.fi/',
    featured: true,
    role: 'Primary engineer',
    highlights: [
      { icon: 'Upload', title: 'Train on your data', desc: 'File uploads and web URLs, chunked and embedded' },
      { icon: 'Search', title: 'Vector retrieval', desc: 'RAG answers grounded in each client’s own content' },
      { icon: 'Zap', title: 'Streams live', desc: 'Replies appear as they generate, no waiting' },
      { icon: 'Languages', title: 'Brand-ready widget', desc: 'Fully customisable look with i18n built in' },
    ],
    icon: 'MessageSquareText',
    accent: 'from-cyan-500 to-blue-600',
    iconTint: 'text-cyan-400',
    image: boosstedCover,
  },
  {
    id: 'zendash',
    title: 'Zendash',
    subtitle: 'Marketing Analytics · Cogent Labs',
    description:
      'A marketing analytics aggregator for SMBs with a drag-and-drop dashboard builder, interactive ApexCharts views, Stripe subscriptions and Generative AI that writes dashboard summaries and insights.',
    tags: ['AI', 'React', 'ApexCharts', 'Stripe'],
    link: 'https://zendash.com/',
    icon: 'BarChart3',
    accent: 'from-indigo-500 to-purple-600',
    iconTint: 'text-purple-400',
    image: zendashCover,
  },
  {
    id: 'xon',
    title: 'XON',
    subtitle: 'Flashcard App · Cogent Labs',
    description:
      'A Notion-like rich text editor for authoring flashcards, with 4+ interactive card types built on a reusable, scalable component system.',
    tags: ['React', 'TypeScript', 'Redux'],
    link: 'https://xon.so/',
    icon: 'BookOpen',
    accent: 'from-teal-500 to-cyan-600',
    iconTint: 'text-teal-400',
    image: xonCover,
  },
  {
    id: 'blabble',
    title: 'Blabble',
    subtitle: 'Mortgage Lead Management · Cogent Labs',
    description:
      'A UK mortgage platform for buying, managing and converting leads in real time, shipped as an offline-capable PWA with a unified MUI theme and Stripe billing.',
    tags: ['React', 'PWA', 'Stripe', 'Redux-Saga', 'MUI'],
    link: 'https://blabble.co.uk/',
    icon: 'Building2',
    accent: 'from-slate-500 to-indigo-600',
    iconTint: 'text-indigo-400',
    image: blabbleCover,
  },
  {
    id: 'zain',
    title: 'Zain Annual Report 2020',
    subtitle: 'Interactive Report · LogicsDrive',
    description: 'A 10+ page interactive annual report for Zain Kuwait, animated with GSAP 3 for a product-like feel.',
    tags: ['Vue', 'Bootstrap', 'GSAP', 'Responsive'],
    link: 'https://www.zain.com/en/investor-relations/financial-reports/?report=2020',
    icon: 'FileText',
    accent: 'from-cyan-500 to-indigo-600',
    iconTint: 'text-cyan-400',
    image: zainCover,
  },
  {
    id: 'aqarat',
    title: 'Aqarat',
    subtitle: 'Real Estate Listings · LogicsDrive',
    description:
      'Property search, filtering, and dynamic listing pages for a fast, GSAP-animated real estate platform.',
    tags: ['GSAP', 'Responsive'],
    link: 'https://aqaratmarketing.com/',
    icon: 'Home',
    accent: 'from-amber-500 to-orange-600',
    iconTint: 'text-amber-400',
    image: aqaratCover,
  },
];

export const SKILLS = [
  {
    category: 'AI & Automation',
    items: [
      'RAG',
      'LangChain',
      'LangGraph',
      'MCP',
      'AI Agents',
      'LLM Integration',
      'n8n',
      'Prompt Engineering',
      'Generative AI',
      'Agentic AI',
      'Vector Search',
    ],
  },
  { category: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'HTML/CSS'] },
  { category: 'Frontend', items: ['React.js', 'Next.js', 'React Query', 'React Hook Form', 'Zod'] },
  { category: 'State Management', items: ['Redux', 'Redux Toolkit', 'Redux Thunk', 'Redux-Saga', 'Zustand'] },
  { category: 'Styling & Motion', items: ['Tailwind CSS', 'Material UI', 'Shadcn/UI', 'SCSS', 'GSAP 3'] },
  {
    category: 'Backend & APIs',
    items: ['Django', 'Django REST Framework', 'FastAPI', 'REST APIs', 'PostgreSQL', 'Redis', 'WebSockets', 'SSE', 'Webhooks'],
  },
  { category: 'Testing', items: ['React Testing Library', 'Vitest', 'Jest', 'Cypress'] },
  {
    category: 'Cloud & Deployment',
    items: ['AWS', 'GCP', 'Docker', 'Nginx', 'GitHub Actions', 'Vercel', 'Netlify', 'Stripe', 'Sentry', 'Google Analytics', 'PWA'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'claude-code-101',
    title: 'Claude Code 101',
    issuer: 'Anthropic',
    date: 'Jun 2026',
    skills: ['Model Context Protocol (MCP)', 'Agents'],
    link: 'https://verify.skilljar.com/c/xai23jomkjwe',
  },
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
    date: '2026',
    skills: [],
  },
  {
    id: 'ai-fluency',
    title: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    date: 'Jun 2026',
    skills: ['Delegation', 'Diligence'],
    link: 'https://verify.skilljar.com/c/r5qnfckjrkpb',
  },
  {
    id: 'claude-101',
    title: 'Claude 101',
    issuer: 'Anthropic',
    date: 'Jun 2026',
    skills: [],
    link: 'https://verify.skilljar.com/c/3sbrocc7ipoc',
  },
  {
    id: 'claude-api',
    title: 'Building with the Claude API',
    issuer: 'Anthropic',
    date: 'Jun 2026',
    skills: ['Agents', 'Retrieval-Augmented Generation (RAG)', 'Prompt Engineering', 'Agentic Workflows'],
    link: 'https://verify.skilljar.com/c/29yvcwyb8mow',
  },
  {
    id: 'js-algo',
    title: 'JavaScript Algorithms and Data Structures (Beta)',
    issuer: 'freeCodeCamp',
    date: 'Jan 2024',
    skills: ['JavaScript'],
    link: 'https://freecodecamp.org/certification/Ayyan_Amir/javascript-algorithms-and-data-structures-v8',
  },
  {
    id: 'responsive-web-design',
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'Jan 2024',
    skills: [],
    link: 'https://freecodecamp.org/certification/Ayyan_Amir/responsive-web-design',
  },
];

export const RECOMMENDATIONS = [
  {
    id: 'zainab-fatima',
    name: 'Zainab Fatima',
    role: 'Lead Software Development @ Hybytes',
    date: 'August 18, 2025',
    context: 'Zainab worked with Ayyan on the same team',
    photo: zainabPhoto,
    linkedin: 'https://www.linkedin.com/in/zainab-fatima-84489820a/',
    quote:
      'He’s a skilled frontend developer with a strong grasp of React and a great eye for detail. He never gets too comfortable with what he already knows, if he’s good at one thing, he challenges himself to master something new. His patience, collaborative mindset, and willingness to support the team make him a great person to work with.',
  },
  {
    id: 'hammad-ali',
    name: 'Hammad Ali',
    role: 'CEO @ Barq Dev | Agentic AI Leader',
    date: 'June 26, 2025',
    context: 'Hammad worked with Ayyan on the same team',
    photo: hammadPhoto,
    linkedin: 'https://www.linkedin.com/in/hammaad-ali/',
    quote:
      'I have found him to be hard working and having a sharp eye for Frontend UI and functionality related aspects. For any full-stack or frontend project, Ayyan is a wonderful member to have in team. I endorse his frontend skills!',
  },
  {
    id: 'usman-tariq',
    name: 'Usman Tariq',
    role: 'SQA | Automation | API Testing | Performance Testing',
    date: 'July 9, 2025',
    context: 'Usman managed Ayyan directly',
    photo: usmanPhoto,
    linkedin: 'https://www.linkedin.com/in/usman-tariq-sqae/',
    quote:
      'Ayyan has consistently impressed me with his mastery in React, Redux, and UI development, translating complex requirements into clean, intuitive, high-performing interfaces. What truly sets him apart is his calm attitude: soft-spoken, easy to work with, and incredibly dependable. I can’t recommend Ayyan highly enough.',
  },
  {
    id: 'obaidullah-ishfaq',
    name: 'Obaidullah Ishfaq',
    role: 'Software Engineer @ Freewill',
    date: 'July 14, 2025',
    context: 'Obaidullah worked with Ayyan on the same team',
    photo: obaidPhoto,
    linkedin: 'https://www.linkedin.com/in/meharobaidullah/',
    quote:
      'Ayyan was dependable and quick to understand the UI challenges we faced, always aligning well with product requirements and timelines. His attention to both user experience and technical detail made a noticeable difference in our work. I’d recommend Ayyan to any team looking for a frontend engineer who brings reliability, clarity, and care to the job.',
  },
  {
    id: 'meer-hamza',
    name: 'Meer Hamza',
    role: 'Backend & Infrastructure Engineer @ Cogent Labs',
    date: 'July 3, 2025',
    context: 'Meer worked with Ayyan on the same team',
    photo: meerPhoto,
    linkedin: 'https://www.linkedin.com/in/meerhamzadev/',
    quote:
      'Ayyan led the entire frontend development effort independently on two projects, and both times he exceeded expectations. He doesn’t just write clean, efficient code; he builds interfaces that are thoughtful, intuitive, and aligned with product goals, a rare combination of technical sharpness, design sensibility, and deep product thinking.',
  },
  {
    id: 'adeen-khan',
    name: 'Adeen Khan',
    role: 'UI/UX Designer',
    date: 'July 3, 2025',
    context: 'Adeen worked with Ayyan on the same team',
    photo: adeenPhoto,
    linkedin: 'https://www.linkedin.com/in/adeen-khan-0331101b2/',
    quote:
      'He is one of the most exceptional frontend engineers I’ve collaborated with. His technical expertise is matched by his strong sense of product ownership, he not only builds clean, scalable interfaces but deeply understands product goals. Any team would be lucky to have someone as talented, dedicated, and upbeat as Ayyan!',
  },

  {
    id: 'saqlain-rasheed',
    name: 'Saqlain Rasheed',
    role: 'Software Engineer, Ayyan’s mentor',
    date: 'June 26, 2025',
    context: 'Saqlain was Ayyan’s mentor',
    photo: saqlainPhoto,
    linkedin: 'https://www.linkedin.com/in/saqlainrasheed/',
    quote:
      'He’s not only skilled and reliable but also brings a contagious energy to the team. His can-do attitude, willingness to take on challenges, and positive presence make collaboration smooth and enjoyable. A true team player who gets things done and keeps the vibe upbeat!',
  },
  {
    id: 'laiba-athar',
    name: 'Laiba Athar',
    role: 'Software QA Engineer',
    date: 'June 26, 2025',
    context: 'Laiba worked with Ayyan on the same team',
    linkedin: 'https://www.linkedin.com/in/laiba-athar-link/',
    quote:
      'Ayyan is a dedicated and talented professional. He is not only technically skilled but also a reliable team player who consistently supports his colleagues and contributes positively to the team.',
  },
];

export const METRICS = [
  { value: 5, suffix: '+', label: 'Years building for the web and AI' },
  { value: 40, suffix: '%', label: 'Faster responses with WebSockets and SSE streaming' },
  { value: 60, suffix: '%+', label: 'Code coverage after a test-driven workflow' },
  { value: 30, suffix: '%', label: 'Better client-facing product performance' },
];

export const EXPERIENCE = [
  {
    company: 'Cogent Labs',
    role: 'Full Stack Engineer',
    period: 'Jan 2022 - Present',
    current: true,
    points: [
      'Lead the frontend team across multiple products, mentoring engineers and building a shared component library that helped the whole company ship faster.',
      'Grew from frontend ownership into full-stack delivery with Django and PostgreSQL, taking products from architecture through deployment.',
      'Built real-time streaming with WebSockets and SSE, improving response time by 40%.',
      'Introduced a test-driven workflow with React Testing Library and Vitest, lifting code coverage to 60%+ and cutting regressions.',
      'Delivered end-to-end SaaS apps on React, React Query and RESTful APIs, improving client-facing performance by 30%.',
    ],
    stack: ['React', 'TypeScript', 'Django', 'PostgreSQL', 'Redis', 'RAG', 'LLMs'],
  },
  {
    company: 'LogicsDrive',
    role: 'Frontend Engineer',
    period: 'Feb 2021 - Jan 2022',
    points: [
      'Delivered responsive, high-fidelity interfaces across 5+ client engagements in telecom and real estate, including Zain Group and Aqarat.',
      'Built Zain Kuwait’s interactive 10+ page annual report with GSAP 3 animations and reusable components.',
      'Built core Aqarat features: property search, filtering and dynamic listing pages.',
      'Worked with design, backend and QA teams to keep delivery on schedule.',
    ],
    stack: ['Vue.js', 'GSAP 3', 'SCSS', 'Bootstrap'],
  },
];

export const EDUCATION = [
  {
    degree: 'BS Computer Science',
    school: 'Government College University',
    period: '2018 - 2022',
    note: 'CGPA 3.27',
  },
  {
    degree: 'F.Sc Pre-Engineering',
    school: 'Government Graduate College of Science',
    period: '2016 - 2018',
  },
];

export const CONTACT = {
  email: 'ayyanamir6@gmail.com',
  phone: '+923224497542',
  calendar: 'https://calendar.app.google/zXsZ6NeXUhVVdv6P9',
  links: [
    { name: 'GitHub', href: 'https://github.com/Ayan-Amir', icon: 'github' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ayyan-amir/', icon: 'linkedin' },
  ],
};
