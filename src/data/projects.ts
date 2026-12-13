export interface ProjectCaseStudy {
  problem: string;
  targetUsers?: string;
  architecture: string;
  implementedFeatures: string[];
  plannedFeatures?: string[];
  challenges: string;
  futureImprovements: string;
}

export interface ProjectData {
  id: string;
  title: string;
  badge: string;
  projectType: string;
  status: "Completed" | "Work in Progress";
  roleHighlight?: string;
  roleClarification?: string;
  shortDescription: string;
  technologies: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  hostingStatus: "live" | "local" | "in-progress";
  hostingStatusNote: string;
  caseStudy: ProjectCaseStudy;
}

export const FEATURED_PROJECTS: ProjectData[] = [
  {
    id: "dostatok",
    title: "DOSTATOK — Personal Finance Management System",
    badge: "Independently Developed Academic Project",
    projectType: "Independently Developed Academic Project",
    status: "Completed",
    roleHighlight: "Sole Developer | Independently Designed and Developed",
    roleClarification:
      "Recorded as a team project on paper for academic administration only; I independently designed and developed the entire React frontend, Java backend services, SQLite database integration, authentication, and record ownership checks myself.",
    shortDescription:
      "Developed a full-stack personal finance management application with Java backend services, React frontend, and SQLite database integration. Features authentication, password hashing, session management, record ownership checks, and modules for income, expenses, accounts, investments, assets, loans, and financial goals.",
    technologies: ["Java", "React", "SQLite", "JDBC", "Vite"],
    liveUrl: "https://dostatok.vercel.app/",
    githubUrl: "https://github.com/srivathsan26/DOSTATOK",
    hostingStatus: "live",
    hostingStatusNote: "Frontend deployed on Vercel and Java backend deployed on Render.",
    caseStudy: {
      problem:
        "Personal financial details are often scattered across disconnected tools. DOSTATOK unifies income, expenses, accounts, investments, assets, loans, and financial goals inside one structured, user-owned application.",
      targetUsers:
        "Individuals looking to record, organize, and track their personal financial records securely.",
      architecture:
        "React and Vite frontend (deployed on Vercel) communicating with a Java HttpServer backend and service layer (deployed on Render) and a JDBC repository layer persisting records to SQLite.",
      implementedFeatures: [
        "User registration, authentication, and PBKDF2 password hashing",
        "HTTP-only session management and server-side record ownership checks",
        "Modules for income, expenses, accounts, and investments",
        "Assets, loans, and financial goals tracking",
        "Frontend deployed on Vercel and backend deployed on Render",
        "Dark and light UI themes",
      ],
      challenges:
        "Building a custom Java HttpServer backend and JDBC persistence layer from the ground up to serve a modern React + Vite frontend while enforcing strict PBKDF2 hashing and server-side record ownership validation across cloud deployment.",
      futureImprovements:
        "Adding broader end-to-end automated browser test suites and extended reporting exports.",
    },
  },
  {
    id: "pcbms-graminconnect",
    title: "PCBMS — Personalized Community Banking Management System",
    badge: "Diploma Final-Year Project · O Grade",
    projectType: "Individual Academic Project",
    status: "Completed",
    shortDescription:
      "Independently developed frontend, backend, and MySQL database integration for a community banking platform. Built workflows for customer accounts, transactions, loans, and credit cards with role-based access for Field Officer, Customer Service Executive, Loan Officer, and Branch Manager. Received an O Grade as my diploma final-year project.",
    technologies: ["React", "Python", "Django", "MySQL", "REST APIs"],
    liveUrl: "https://pcbmsgraminconnect.vercel.app/",
    githubUrl:
      "https://github.com/srivathsan26/personalized-community-banking-management-system",
    hostingStatus: "live",
    hostingStatusNote: "Live demo deployed on Vercel.",
    caseStudy: {
      problem:
        "Community banking workflows involve sensitive customer, account, transaction, and loan records. The application brings these workflows into one role-aware full-stack system.",
      targetUsers:
        "Customers and bank staff working across Field Officer, Customer Service Executive, Loan Officer, and Branch Manager roles.",
      architecture:
        "React frontend connected to a Python/Django backend and MySQL relational database via REST APIs, with role-based access control governing customer accounts, transactions, loans, and credit cards.",
      implementedFeatures: [
        "Role-based access for Field Officer, Customer Service Executive, Loan Officer, and Branch Manager",
        "Customer accounts and transaction workflows",
        "Loan and credit card workflows",
        "Independent Python/Django backend and MySQL database integration",
        "Completed as a diploma final-year project and awarded an O Grade",
      ],
      challenges:
        "Integrating the React frontend, Django REST API layer, and relational MySQL schema into one cohesive application while keeping staff permissions strictly aligned with each role.",
      futureImprovements:
        "Expanding automated integration test coverage and adding production-grade observability.",
    },
  },
  {
    id: "classory",
    title: "Classory — AI-Powered Education Platform",
    badge: "Personal Project · Work in Progress",
    projectType: "Personal Project",
    status: "Work in Progress",
    shortDescription:
      "Developing a full-stack education platform inspired by modern learning management systems, focused on combining educational workflows with AI-powered capabilities. Actively building frontend, backend, and cloud deployment architecture.",
    technologies: [
      "React",
      "JavaScript",
      "TypeScript",
      "Vite",
      "Cloud Technologies",
      "AI Integration",
    ],
    liveUrl: null,
    githubUrl: "https://github.com/srivathsan26/Classory",
    hostingStatus: "in-progress",
    hostingStatusNote:
      "Work in Progress — active personal development on GitHub; not a completed or production-ready release.",
    caseStudy: {
      problem:
        "Students and educators often juggle disconnected tools for courses, exams, study planners, skill assessments, and resource drives. Classory explores bringing educational workflows together with AI-powered capabilities.",
      targetUsers:
        "Students, teachers, parents, and campus administrators within a unified learning workspace.",
      architecture:
        "React, JavaScript/TypeScript, and Vite frontend backed by a modular Node.js backend and cloud deployment architecture in active development.",
      implementedFeatures: [
        "Initial workspace routes and UI views in the repository for Dashboard, Courses, Exams, Planners, Skill Tests, Learning Paths, Student Profile, Drive, and Brand Studio",
        "Role-aware frontend routing structure (Student, Teacher, Parent, and Administrator views)",
        "Early AI study assistant (Clay AI) and Question Bank scaffolding in active development",
      ],
      plannedFeatures: [
        "End-to-end backend persistence and cloud deployment architecture",
        "Integration and refinement of AI-powered capabilities across learning workflows",
        "Campus operational roadmap modules (daily attendance alerts, fees ledger, smart timetable, staff records)",
        "Comprehensive testing, security hardening, and production readiness",
      ],
      challenges:
        "Coordinating a multi-module platform scope across distinct user roles while keeping each workflow practical, reliable, and genuinely helpful rather than over-engineered.",
      futureImprovements:
        "Completing end-to-end backend persistence, cloud deployment, and AI integrations module by module with automated tests prior to any public release.",
    },
  },
];
