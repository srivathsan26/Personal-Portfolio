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
      "A community banking management system exploring role-based access, banking workflows, database-driven applications and full-stack architecture.",
    technologies: ["React", "Django", "MySQL", "REST APIs", "Vercel"],
    liveUrl: "https://pcbmsgraminconnect.vercel.app/",
    githubUrl: "https://github.com/srivathsan26/personalized-community-banking-management-system",
    hostingStatus: "live",
    hostingStatusNote: "Active deployment live on Vercel",
    caseStudy: {
      problem:
        "Local and community financial collectives often struggle with transparent record management, tracking individual member savings, processing loan schedules, and enforcing clear authorization boundaries between community members and coordinators.",
      targetUsers:
        "Community banking members, loan review coordinators, and village/neighborhood administrators needing dedicated role-segregated portals.",
      architecture:
        "Decoupled full-stack architecture featuring a dynamic React frontend communicating with a structured Django backend. Relational MySQL persistence enforces schema integrity for accounts, transactional ledgers, and authentication credentials.",
      implementedFeatures: [
        "Role-based authentication routing separating members, officers, and administrators",
        "Community member registration and personalized account overview",
        "Deposit and withdrawal tracking with relational audit timestamps",
        "Loan request submission and administrative review workflow",
        "Tabular transaction ledger views with real-time balance calculations",
      ],
      challenges:
        "Ensuring state synchronization between the asynchronous React client and Django transactional constraints, while designing a normalized MySQL schema capable of preventing invalid withdrawal states.",
      futureImprovements:
        "Integrating SMS / WhatsApp notification alerts for transaction receipts, automated monthly statement generation, and progressive offline caching for low-connectivity rural usage.",
    },
  },
  {
    id: "kanthazon",
    title: "Kanthazon — E-commerce Website",
    badge: "Full-Stack E-Commerce & Payment Flow Prototype",
    shortDescription:
      "An e-commerce project built to practise full-stack integration, database connectivity, shopping-cart functionality and UPI QR payment handling.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "UPI QR Flow"],
    liveUrl: null, // Legacy host kanthazon.ct.ws is inactive/dormant
    githubUrl: "https://github.com/srivathsan26/kanthazon",
    hostingStatus: "educational-demo",
    hostingStatusNote:
      "Repository verified on GitHub. Free-tier InfinityFree host (kanthazon.ct.ws) is currently dormant; full codebase & architecture documented below.",
    caseStudy: {
      problem:
        "Understanding fundamental e-commerce mechanics from first principles: building an interactive product store, managing persistent client-side shopping carts, writing server-side PHP data handling, and experimenting with India's UPI QR instant payment interface.",
      architecture:
        "Classic multi-tier web application built with semantic HTML/CSS and vanilla JavaScript for real-time cart calculations and DOM interactions, backed by PHP handling server sessions, customer credentials, and relational MySQL database queries.",
      implementedFeatures: [
        "Interactive storefront catalog showcasing products with price and category filtering",
        "Dedicated navigation with About and Contact communication channels",
        "Client-side shopping cart with dynamic item incrementing, quantity controls, and total math",
        "PHP session-based user authentication and login state management",
        "Customer billing and checkout form data capture into MySQL tables",
        "Experimental UPI QR code generation interface allowing customers to scan and simulate payment",
      ],
      challenges:
        "Handling session states across page transitions without a single-page application framework, and navigating the constraints of free-tier PHP hosting environments while attempting mobile QR payment handoffs.",
      futureImprovements:
        "Migrating to modern tokenized payment gateway APIs (e.g., Razorpay/Stripe webhooks), implementing true asynchronous transaction verification, and converting the frontend to modern React components.",
    },
  },
];
