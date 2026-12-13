export type SkillStatus = "Project Experience" | "Practising" | "Learning";

export interface SkillItem {
  name: string;
  category: "frontend" | "backend" | "databases" | "tools" | "interests";
  categoryLabel: string;
  status: SkillStatus;
  note: string;
}

export const SKILLS_CATEGORIES = [
  { id: "all", label: "All Categories" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "Tools & Platforms" },
  { id: "interests", label: "Areas of Interest" },
] as const;

export const ALL_SKILLS: SkillItem[] = [
  // Frontend
  {
    name: "HTML",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Project Experience",
    note: "Semantic document structure, accessible landmarks, and clean markup across web projects.",
  },
  {
    name: "CSS",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Project Experience",
    note: "Responsive layouts, Flexbox, CSS Grid, custom properties, and accessible theme styling.",
  },
  {
    name: "JavaScript",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Project Experience",
    note: "ES6+, asynchronous API integration, state updates, and interactive client-side workflows.",
  },
  {
    name: "TypeScript",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Project Experience",
    note: "Type-safe React components, structured data models, and UI logic in Classory and this portfolio.",
  },
  {
    name: "React",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Project Experience",
    note: "Component architecture, hooks, routing, and full-stack frontend integration in PCBMS, DOSTATOK, and Classory.",
  },
  {
    name: "Vite",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Project Experience",
    note: "Fast frontend bundling, environment configuration, and React + TypeScript workflows in DOSTATOK and Classory.",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    categoryLabel: "Frontend",
    status: "Project Experience",
    note: "Utility-first responsive design systems, dark/light theme support, and custom layouts.",
  },

  // Backend & Programming
  {
    name: "Python",
    category: "backend",
    categoryLabel: "Backend",
    status: "Project Experience",
    note: "Backend application logic, REST API endpoints, and Django development in PCBMS.",
  },
  {
    name: "Django",
    category: "backend",
    categoryLabel: "Backend",
    status: "Project Experience",
    note: "Backend APIs, role-based access control, models, and database workflows in PCBMS.",
  },
  {
    name: "Java",
    category: "backend",
    categoryLabel: "Backend",
    status: "Project Experience",
    note: "Object-oriented programming, Java HttpServer services, PBKDF2 authentication, and JDBC persistence in DOSTATOK.",
  },
  {
    name: "REST APIs",
    category: "backend",
    categoryLabel: "Backend",
    status: "Project Experience",
    note: "Designing and integrating backend API endpoints across Django and Java HttpServer services.",
  },
  {
    name: "C",
    category: "backend",
    categoryLabel: "Backend",
    status: "Practising",
    note: "Core procedural programming, memory fundamentals, and academic computer engineering coursework.",
  },
  {
    name: "PHP",
    category: "backend",
    categoryLabel: "Backend",
    status: "Practising",
    note: "Server-side scripting fundamentals, form processing, and session handling in early web coursework.",
  },
  {
    name: "Node.js",
    category: "backend",
    categoryLabel: "Backend",
    status: "Learning",
    note: "JavaScript/TypeScript server runtime and backend architecture explored in Classory.",
  },

  // Databases
  {
    name: "MySQL",
    category: "databases",
    categoryLabel: "Databases",
    status: "Project Experience",
    note: "Relational schema design, foreign keys, and transactional banking data persistence in PCBMS.",
  },
  {
    name: "SQLite",
    category: "databases",
    categoryLabel: "Databases",
    status: "Project Experience",
    note: "Embedded relational database storage for accounts, transactions, assets, and goals in DOSTATOK.",
  },
  {
    name: "JDBC",
    category: "databases",
    categoryLabel: "Databases",
    status: "Project Experience",
    note: "Java Database Connectivity repository layer executing parameterized SQLite queries in DOSTATOK.",
  },
  {
    name: "SQL",
    category: "databases",
    categoryLabel: "Databases",
    status: "Project Experience",
    note: "Structured querying, joins, constraints, and data integrity across MySQL and SQLite.",
  },
  {
    name: "Database Design",
    category: "databases",
    categoryLabel: "Databases",
    status: "Practising",
    note: "Entity-relationship modeling, normalization, and enforcing record ownership boundaries in DBMS.",
  },

  // Tools & Platforms
  {
    name: "Git",
    category: "tools",
    categoryLabel: "Tools & Platforms",
    status: "Project Experience",
    note: "Version control, branching, commit history management, and clean project tracking.",
  },
  {
    name: "GitHub",
    category: "tools",
    categoryLabel: "Tools & Platforms",
    status: "Project Experience",
    note: "Repository hosting, documentation, code backups, and public project showcases.",
  },
  {
    name: "VS Code",
    category: "tools",
    categoryLabel: "Tools & Platforms",
    status: "Project Experience",
    note: "Primary IDE for TypeScript, React, Python, and Java full-stack development.",
  },
  {
    name: "Vercel",
    category: "tools",
    categoryLabel: "Tools & Platforms",
    status: "Project Experience",
    note: "Cloud frontend deployment and preview hosting, used for live DOSTATOK and PCBMS frontends.",
  },
  {
    name: "Render",
    category: "tools",
    categoryLabel: "Tools & Platforms",
    status: "Project Experience",
    note: "Cloud backend hosting used for deploying the DOSTATOK Java server.",
  },
  {
    name: "Netlify",
    category: "tools",
    categoryLabel: "Tools & Platforms",
    status: "Practising",
    note: "Static web deployment and Git-connected build previews.",
  },
  {
    name: "XAMPP",
    category: "tools",
    categoryLabel: "Tools & Platforms",
    status: "Practising",
    note: "Local Apache, MySQL, and PHP stack used during academic lab work and local testing.",
  },

  // Areas of Interest
  {
    name: "Artificial Intelligence",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Exploring practical LLM integrations, AI-assisted learning tools, and applied ML concepts.",
  },
  {
    name: "Cloud Computing",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Studying cloud application hosting, managed databases, and scalable deployment architectures.",
  },
  {
    name: "Software Engineering",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Practising",
    note: "Clean modular architecture, separation of concerns, automated testing, and maintainable code.",
  },
  {
    name: "Data Science",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Exploring Python data analysis fundamentals, structured datasets, and analytical thinking.",
  },
  {
    name: "DevOps",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Learning build automation, environment configuration, and reliable application delivery.",
  },
  {
    name: "Cybersecurity",
    category: "interests",
    categoryLabel: "Areas of Interest",
    status: "Learning",
    note: "Studying authentication security, PBKDF2 password hashing, session safety, and authorization checks.",
  },
];
