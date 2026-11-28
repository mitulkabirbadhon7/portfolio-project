/**
 * Projects segment data.
 * Add, remove, or edit projects and categories here.
 */
export const PROJECT_CATEGORIES = ['All', 'Web Apps', 'Systems', 'UI/UX'];

export const PROJECT_LIST = [
  {
    id: 'taskflow-workspace',
    title: 'TaskFlow Workspace',
    category: 'Web Apps',
    year: '2026',
    summary:
      'Collaborative kanban and sprint-planning web application with real-time state synchronization, keyboard shortcuts, and offline persistence.',
    highlights: [
      'Engineered drag-and-drop board columns using native Pointer Events with zero external UI dependencies.',
      'Reduced initial bundle size by 42% through code-splitting and memoized list rendering.',
      'Implemented optimistic UI updates with automatic conflict resolution.',
    ],
    technologies: ['React', 'JavaScript', 'CSS Grid', 'WebSockets', 'LocalStorage'],
    liveUrl: 'https://example.com/taskflow',
    sourceUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 'pulse-metrics-engine',
    title: 'Pulse Metrics Engine',
    category: 'Systems',
    year: '2025',
    summary:
      'Lightweight browser-based telemetry dashboard and time-series aggregator designed to visualize API latency percentiles and error budgets.',
    highlights: [
      'Built custom SVG sparkline and histogram charts rendered directly in React.',
      'Designed ring-buffer data structures to stream 10,000+ data points at 60 FPS.',
      'Added CSV and JSON export pipelines for incident post-mortems.',
    ],
    technologies: ['React', 'JavaScript', 'SVG', 'Web Workers', 'REST API'],
    liveUrl: 'https://example.com/pulse',
    sourceUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 'atelier-design-system',
    title: 'Atelier Design System',
    category: 'UI/UX',
    year: '2025',
    summary:
      'WCAG AA-compliant component library and token architecture built exclusively with semantic HTML, CSS custom properties, and React.',
    highlights: [
      'Authored 24 accessible primitives including modals, comboboxes, and form controls.',
      'Supports automatic light/dark theming via CSS variables with zero runtime style overhead.',
      'Documented interactive states, keyboard navigation, and contrast ratios.',
    ],
    technologies: ['React', 'HTML5', 'CSS Variables', 'ARIA', 'JavaScript'],
    liveUrl: 'https://example.com/atelier',
    sourceUrl: 'https://github.com',
    featured: false,
  },
  {
    id: 'campus-course-planner',
    title: 'Campus Course Planner',
    category: 'Web Apps',
    year: '2024',
    summary:
      'Interactive degree audit and semester schedule builder helping university students resolve prerequisite chains and time conflicts.',
    highlights: [
      'Implemented directed acyclic graph (DAG) validation for multi-semester prerequisites.',
      'Built instant search and conflict-detection across 450+ catalog courses.',
      'Adopted by 300+ students during spring registration.',
    ],
    technologies: ['React', 'JavaScript', 'CSS Flexbox', 'Graph Algorithms'],
    liveUrl: 'https://example.com/planner',
    sourceUrl: 'https://github.com',
    featured: false,
  },
];
