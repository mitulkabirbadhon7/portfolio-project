import defaultAvatar from '../assets/avatar.svg';

/**
 * Personal profile, display picture (DP), navigation, and core skills.
 * Replace `avatarUrl` with your own photo import or image path/URL.
 */
export const PROFILE_DATA = {
  fullName: 'MD MITUL KABIR BADHON',
  initials: 'MKB',
  avatarUrl: defaultAvatar,
  avatarAlt: 'Md Mitul Kabir Badhon profile picture',
  role: 'Full-Stack Software Engineer',
  tagline:
    'Building accessible, high-performance web applications and clean distributed systems.',
  bio: 'Computer Science graduate focused on modern React interfaces, resilient APIs, and thoughtful user experiences. I enjoy turning complex engineering problems into intuitive, maintainable software.',
  location: 'Dhaka, Bangladesh',
  focus: 'React & Web Systems',
  availability: 'Open to full-time & freelance opportunities',
  email: 'mitulkabirbadhon7@gmail.com',
  githubUrl: 'https://github.com/mitulkabirbadhon7',
  linkedinUrl: 'https://linkedin.com/mitulkabirbadhon',
};

export const NAVIGATION_ITEMS = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'education', label: 'Education', path: '/education' },
  { id: 'contact', label: 'Contact', path: '/contact' },
];

export const CORE_SKILLS = [
  'HTML5',
  'CSS3 / Grid / Flexbox',
  'JavaScript (ES2024)',
  'React 19',
  'REST APIs',
  'Git & CI/CD',
  'Web Accessibility (ARIA)',
  'Performance Optimization',
];

export const SKILL_MATRIX = [
  {
    category: 'Markup & Styling',
    technologies: 'HTML5, CSS3, CSS Grid, Flexbox, Custom Properties',
    proficiency: 'Advanced',
    experience: '3+ Years',
  },
  {
    category: 'Programming & Frameworks',
    technologies: 'JavaScript (ES2024), React 19, Hooks, State Management',
    proficiency: 'Advanced',
    experience: '2+ Years',
  },
  {
    category: 'Web Standards & A11y',
    technologies: 'Semantic HTML, WAI-ARIA, Keyboard Navigation, Responsive Design',
    proficiency: 'Proficient',
    experience: '2+ Years',
  },
  {
    category: 'Tooling & Deployment',
    technologies: 'Git, GitHub, Vite, REST APIs, Vercel',
    proficiency: 'Proficient',
    experience: '2+ Years',
  },
];
