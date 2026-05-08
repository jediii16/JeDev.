import {
  FaEnvelope,
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaPhone,
  FaTiktok,
  FaXTwitter,
} from 'react-icons/fa6';
import {
  SiCss,
  SiFigma,
  SiFramer,
  SiGreensock,
  SiGithub,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiVite,
} from 'react-icons/si';
import { TbBrandCpp } from 'react-icons/tb';

export const navigation = [
  ['home', '#hero'],
  ['about', '#about'],
  ['skills', '#skills'],
  ['projects', '#projects'],
  ['contact', '#contact'],
];

export const heroLines = [
  ['prompt', 'jed@cloud:~$'],
  ['cmd', 'whoami'],
  ['output', '> Jed Tenorio'],
  ['output', '> Frontend Developer'],
  ['prompt', 'jed@cloud:~$'],
  ['cmd', 'cat hero.jsx'],
  ['code', '<h1>Hello, world!</h1>'],
  ['code', '<p>Welcome to Jed\'s Portfolio!</p>'],
  ['code', 'const stack = ["React", "Tailwind", "GSAP"];'],
  ['code', 'export default function JeDev() { return <Portfolio />; }'],
  ['output', '> check my cv and projects! vv'],
];

export const socials = [
  ['facebook', 'https://www.facebook.com/jededison.tenorio.7', FaFacebook],
  ['x', 'https://x.com/iSnipyy', FaXTwitter],
  ['instagram', 'https://instagram.com/jeditnrio', FaInstagram],
  ['github', 'https://github.com/jediii16', FaGithub],
  ['tiktok', 'https://tiktok.com/@isnipyy', FaTiktok],
  ['linkedin', 'https://linkedin.com/in/jed-tenorio-9b9163387', FaLinkedin],
];

export const contactItems = [
  ['email', 'jedittenorio@gmail.com', FaEnvelope],
  ['phone', '+63 975 933 0520', FaPhone],
  ['phone', '+63 993 869 3458', FaPhone],
];

export const skillGroups = [
  ['frontend', [
    ['React.js', SiReact, 'sky'],
    ['JavaScript', SiJavascript, 'sun'],
    ['HTML5', SiHtml5, 'orange'],
    ['CSS3', SiCss, 'blue'],
    ['TailwindCSS', SiTailwindcss, 'cyan'],
    ['Framer Motion', SiFramer, 'violet'],
  ]],
  ['backend', [
    ['Node.js', SiNodedotjs, 'green'],
    ['PHP', SiPhp, 'indigo'],
    ['C++', TbBrandCpp, 'blue'],
  ]],
  ['database', [
    ['MySQL', SiMysql, 'blue'],
    ['MongoDB', SiMongodb, 'green'],
  ]],
  ['tools', [
    ['Git', SiGit, 'orange'],
    ['GitHub', SiGithub, 'slate'],
    ['GSAP', SiGreensock, 'green'],
    ['Vite', SiVite, 'violet'],
    ['Figma', SiFigma, 'pink'],
  ]],
  ['cloud', [['Vercel', SiVercel, 'slate']]],
];

export const projects = [
  {
    title: 'AdZU GPABud',
    category: 'web application',
    image: '/projects/gpa1.png',
    description: 'A GPA calculator for Ateneo de Zamboanga University students.',
    details:
      'Built with React and JavaScript to handle dynamic grade input, semester tracking, and a cleaner honors computation flow.',
    highlight: 'Real-time GPA updates with multi-semester support and a student-first layout.',
    stack: ['React', 'Tailwind', 'JavaScript'],
    live: 'https://adzu-gpabud.vercel.app',
    github: 'https://github.com/jediii16/AdZU-GPABud',
  },
  {
    title: 'Wordle Clone',
    category: 'interactive',
    image: '/projects/wordle1.png',
    description: 'A Wordle-inspired game with responsive feedback and polished UI.',
    details:
      'Focused on keyboard input, tile state changes, local storage persistence, and responsive interaction patterns.',
    highlight: 'Fun game logic with smooth feedback and solid React state handling.',
    stack: ['React', 'Tailwind', 'JavaScript'],
    live: 'https://jed-wordle.vercel.app',
    github: 'https://github.com/jediii16/wordle-clone',
  },
  {
    title: 'Mitch Pastries',
    category: 'business site',
    image: '/projects/mitch1.png',
    description: 'A dessert brand website with a cleaner customer-facing experience.',
    details:
      'Created to present products, business branding, and ordering information with a more structured and scalable setup.',
    highlight: 'Business-focused UI with a database-backed workflow for easier updates.',
    stack: ['HTML', 'PHP', 'MySQL', 'JavaScript'],
    live: 'https://github.com/jediii16/Mitch-Pastries/archive/main.zip',
    github: 'https://github.com/jediii16/Mitch-Pastries',
  },
];

export const clouds = [
  { top: '6%', left: '6%', width: 300, height: 124, speed: '32s', opacity: 0.75 },
  { top: '16%', left: '70%', width: 280, height: 116, speed: '28s', opacity: 0.72 },
  { top: '39%', left: '10%', width: 400, height: 138, speed: '36s', opacity: 0.7 },
  { top: '58%', left: '74%', width: 320, height: 122, speed: '30s', opacity: 0.74 },
  { top: '80%', left: '28%', width: 360, height: 132, speed: '34s', opacity: 0.68 },
];

export const rainDrops = Array.from({ length: 120 }, (_, index) => ({
  id: index,
  left: `${(index * 29) % 100}%`,
  delay: `${(index % 10) * 0.12}s`,
  duration: `${0.65 + (index % 6) * 0.12}s`,
}));
