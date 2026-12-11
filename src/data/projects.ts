export interface ProjectCaseStudy {
  problem: string;
  targetUsers?: string;
  architecture: string;
  implementedFeatures: string[];
  challenges: string;
  futureImprovements: string;
}

export interface ProjectData {
  id: string;
  title: string;
  badge: string;
  shortDescription: string;
  technologies: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  hostingStatus: "live" | "archived" | "educational-demo";
  hostingStatusNote: string;
  caseStudy: ProjectCaseStudy;
}

export const FEATURED_PROJECTS: ProjectData[] = [
  {
    id: "pcbms-graminconnect",
    title: "PCBMS / GraminConnect",
    badge: "Personalized Community Banking Management System",
    shortDescription:
      "A full-stack community banking application built to manage customer accounts, transactions, loans and staff workflows with role-based access control.",
    technologies: ["React", "Django", "Python", "MySQL", "REST APIs"],
    liveUrl: "https://pcbmsgraminconnect.vercel.app/",
    githubUrl: "https://github.com/srivathsan26/personalized-community-banking-management-system",
    hostingStatus: "live",
    hostingStatusNote: "Live demo deployment",
    caseStudy: {
      problem:
        "Community banking workflows involve sensitive customer, account, transaction and loan records. The application brings these workflows into one role-aware system.",
      targetUsers:
        "Customers and bank staff working in field officer, customer service executive, loan officer and branch manager roles.",
      architecture:
        "React frontend connected to a Django backend and MySQL relational database. Backend endpoints and role checks support the application's account, transaction and loan workflows.",
      implementedFeatures: [
        "Role-based access for Field Officer, Customer Service Executive, Loan Officer and Branch Manager",
        "Customer and account management",
        "Transaction records and account workflows",
        "Loan and credit-card related workflows",
        "Frontend, backend and database integration",
      ],
      challenges:
        "Building the frontend, backend and relational data layer as one consistent application, while keeping staff permissions aligned with their responsibilities.",
      futureImprovements:
        "Add broader automated integration tests, production-grade monitoring and independently verified deployment hardening.",
    },
  },
  {
    id: "dostatok",
    title: "DOSTATOK — Personal Finance Management System",
    badge: "Java OOP & Database Management Project",
    shortDescription:
      "A personal finance application for managing income, expenses, accounts, investments, assets, loans and financial goals.",
    technologies: ["Java", "React", "SQLite", "JDBC", "Vite"],
    liveUrl: null,
    githubUrl: "https://github.com/srivathsan26/DOSTATOK",
    hostingStatus: "educational-demo",
    hostingStatusNote: "Source code available on GitHub; local application, not a public hosted demo.",
    caseStudy: {
      problem:
        "Personal financial information can be scattered across separate records. DOSTATOK provides a single application for organising common personal finance records.",
      targetUsers:
        "Individuals who want to record and review their personal financial activity.",
      architecture:
        "React and Vite frontend communicating with a Java HttpServer backend. Java services apply application rules, JDBC repositories access SQLite, and authentication uses server-managed sessions.",
      implementedFeatures: [
        "User registration, login and session-based authentication",
        "Password hashing and backend-side ownership checks",
        "Personal finance records for income, expenses, accounts and investments",
        "Additional finance modules for assets, loans and goals",
        "Java backend and SQLite database integration",
      ],
      challenges:
        "Connecting a Java backend to a modern React interface without a heavyweight framework, while enforcing authentication and record ownership at the server.",
      futureImprovements:
        "Continue validating financial calculations and end-to-end browser workflows; add deployment and operational hardening only after security and reliability testing.",
    },
  },
];
