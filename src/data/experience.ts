export interface WorkEntry {
  kind: 'role' | 'milestone';
  date: string;
  homeDate?: string;
  homeLabel?: string;
  now?: boolean;
  type?: string;
  role: string;
  org: string;
  location?: string;
  meta?: string;
  bullets?: string[];
  stack?: string[];
}

export const EXPERIENCE: WorkEntry[] = [
  {
    kind: 'role',
    date: 'Nov 2026 – Present',
    homeDate: 'Nov 2026 – present',
    homeLabel: 'IT Services & Consulting MNC — Assistant System Engineer',
    now: true,
    type: 'Full-time',
    role: 'Assistant System Engineer',
    org: 'Global IT Services & Consulting MNC',
    bullets: [
      'Working within an enterprise software engineering environment.',
      'Developing expertise in scalable software systems and enterprise technologies.',
      'Learning industry-standard development practices, software architecture, and engineering workflows.',
    ],
    stack: ['Enterprise Systems', 'Software Architecture', 'Engineering Workflows'],
  },
  {
    kind: 'milestone',
    date: '2025–2026',
    type: 'Education',
    role: 'Post Graduate Diploma in Advanced Computing (PG-DAC)',
    org: 'C-DAC, Pune',
    meta: 'Score: 82.75%',
    bullets: [
      'Specialized in full-stack development, software engineering, and database management.',
      'Developed applications using Java, Spring Boot, React, and REST APIs.',
      'Strengthened fundamentals in data structures, algorithms, operating systems, and computer networks.',
      'Gained practical experience in enterprise application development and microservices architecture.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'REST APIs', 'Microservices', 'DBMS', 'DSA'],
  },
  {
    kind: 'role',
    date: 'Dec 2024 – May 2025 · 6 mos',
    homeLabel: 'Cybotronics — Frontend Developer · Internship',
    type: 'Internship',
    role: 'Frontend Developer',
    org: 'Cybotronics',
    location: 'Pune City, Maharashtra, India · Remote',
    bullets: [
      'Built responsive web components using ReactJS and Tailwind CSS.',
      'Developed data management and integration-based applications to streamline internal workflows.',
      'Improved frontend performance and UI consistency across multiple modules.',
    ],
    stack: ['ReactJS', 'Tailwind CSS', 'JavaScript'],
  },
  {
    kind: 'role',
    date: 'Mar 2023 – May 2023 · 3 mos',
    homeLabel: 'Intrainz — Frontend Developer Intern · Internship',
    type: 'Internship',
    role: 'Frontend Developer Intern',
    org: 'Intrainz',
    bullets: [
      'Developed responsive and interactive web interfaces using modern frontend technologies.',
      'Built reusable UI components and improved cross-device compatibility.',
      'Gained hands-on experience in frontend development, debugging, and version control.',
      'Worked on translating design requirements into functional web applications.',
    ],
    stack: ['Frontend Development', 'UI Components', 'Debugging', 'Git'],
  },
];

export const EXPERIENCE_ROLES = EXPERIENCE.filter((entry) => entry.kind === 'role');
