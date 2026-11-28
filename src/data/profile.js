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
  'C++',
  'Python',
  'NumPy',
  'Pandas',
  'JavaScript',
  'HTML',
  'CSS',
  'React (Basic)',
  'Node.js (Basic)',
  'Git & GitHub',
];

export const SKILL_MATRIX = [
  {
    category: 'Programming Languages',
    technologies: 'C++, Python, JavaScript',
    proficiency: 'Proficient',
  },
  {
    category: 'Data & Scientific Libraries',
    technologies: 'NumPy, Pandas',
    proficiency: 'Intermediate',
  },
  {
    category: 'Frontend Development',
    technologies: 'HTML, CSS, React (Basic)',
    proficiency: 'Proficient',
  },
  {
    category: 'Backend & Version Control',
    technologies: 'Node.js (Basic), Git, GitHub',
    proficiency: 'Intermediate',
  },
];
