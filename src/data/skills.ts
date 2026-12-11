export type SkillStatus = "Used in projects" | "Practising" | "Learning";

export interface SkillItem {
  name: string;
  category: "frontend" | "backend" | "databases" | "tools" | "interests";
  categoryLabel: string;
  status: SkillStatus;
  note: string;
}

export const SKILLS_CATEGORIES = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Systems" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools & Deployment" },
  { id: "interests", label: "Areas of Interest" },
] as const;

export const ALL_SKILLS: SkillItem[] = [
  // Frontend
  {
    name: "React",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Used in projects",
    note: "Modern component architecture, hooks, state management, and SPAs (used in PCBMS).",
  },
  {
    name: "JavaScript",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Used in projects",
    note: "ES6+, DOM manipulation, asynchronous promises, and client-side application logic.",
  },
  {
    name: "HTML",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Used in projects",
    note: "Semantic document structure, web standards, and accessible UI layout foundations.",
  },
  {
    name: "CSS",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Used in projects",
    note: "Responsive layouts, Tailwind, flexbox, CSS grid, and smooth interactive styling.",
  },

  // Backend & Systems
  {
    name: "Django",
    category: "backend",
    categoryLabel: "Backend & Systems",
    status: "Used in projects",
    note: "REST APIs, user authentication, models, and administrative backend services in PCBMS.",
  },
  {
    name: "Python",
    category: "backend",
    categoryLabel: "Backend & Systems",
    status: "Practising",
    note: "Core language syntax, data manipulation scripts, algorithm problems, and backend tasks.",
  },
  {
    name: "PHP",
    category: "backend",
    categoryLabel: "Backend & Systems",
    status: "Used in projects",
    note: "Java backend services, HTTP request handling, authentication and JDBC integration in DOSTATOK.",
  },
  {
    name: "Java",
    category: "backend",
    categoryLabel: "Backend & Systems",
    status: "Practising",
    note: "Object-oriented programming, data structures, and foundational systems concepts in coursework.",
  },

  // Databases
  {
    name: "MySQL",
    category: "databases",
    categoryLabel: "Databases",
    status: "Used in projects",
    note: "Relational database modeling and SQL queries for PCBMS; SQLite persistence and JDBC integration in DOSTATOK.",
  },
  {
    name: "SQL",
    category: "databases",
    categoryLabel: "Databases",
    status: "Practising",
    note: "Structured querying, joins, aggregations, filtering, and database performance indexing.",
  },
  {
    name: "Database Design & Management",
    category: "databases",
    categoryLabel: "Databases",
    status: "Practising",
    note: "Schema normalization, entity-relationship diagrams, and data integrity safeguards.",
  },

  // Tools & Deployment
  {
    name: "Git",
    category: "tools",
    categoryLabel: "Tools & Deployment",
    status: "Used in projects",
    note: "Distributed version control, branching, commits, and collaborative coding workflows.",
  },
  {
    name: "GitHub",
    category: "tools",
    categoryLabel: "Tools & Deployment",
    status: "Used in projects",
    note: "Remote repository hosting, portfolio management, open-source code sharing, and deployments.",
  },
  {
    name: "Visual Studio Code",
    category: "tools",
    categoryLabel: "Tools & Deployment",
    status: "Used in projects",
    note: "Primary code editor with TypeScript, linting, debugging, and productivity tooling.",
  },
  {
    name: "Vercel",
    category: "tools",
    categoryLabel: "Tools & Deployment",
    status: "Used in projects",
    note: "Cloud deployment and automated preview workflows for modern frontend web applications.",
  },
  {
    name: "XAMPP",
    category: "tools",
    categoryLabel: "Tools & Deployment",
    status: "Used in projects",
    note: "Local testing stack integrating Apache, MariaDB/MySQL, and PHP for rapid web prototyping.",
  },
  {
    name: "Netlify",
    category: "tools",
    categoryLabel: "Tools & Deployment",
    status: "Used in projects",
    note: "Static site hosting, automated builds from Git, and CDN edge delivery.",
  },
  {
    name: "InfinityFree",
    category: "tools",
    categoryLabel: "Tools & Deployment",
    status: "Used in projects",
    note: "Free-tier web server hosting environment for testing PHP and MySQL web prototypes.",
  },

  // Areas of Interest
  {
    name: "AI & Machine Learning",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Exploring modern generative AI APIs, neural network concepts, and intelligent tools.",
  },
  {
    name: "Cloud Computing",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Investigating distributed cloud architectures, serverless functions, and hosted storage.",
  },
  {
    name: "Data Science",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Understanding statistical data analysis, Python notebooks, and visual insights.",
  },
  {
    name: "DevOps",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Learning build automation, CI/CD pipelines, and reliable web application delivery.",
  },
  {
    name: "Cybersecurity",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Studying secure web authentication, input sanitization, and OWASP security guidelines.",
  },
];
