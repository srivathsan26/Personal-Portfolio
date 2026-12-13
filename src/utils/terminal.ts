export interface CommandResult {
  output: string[];
  clear?: boolean;
}

export const ALLOWED_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "experience",
  "contact",
  "whoami",
  "approach",
  "clear",
] as const;

export function executeTerminalCommand(input: string): CommandResult {
  const trimmed = input.trim().toLowerCase();

  switch (trimmed) {
    case "":
      return { output: [] };

    case "help":
      return {
        output: [
          "AVAILABLE COMMANDS:",
          "  help        - List all supported interactive commands",
          "  about       - Brief background and learning journey",
          "  projects    - Overview of featured projects (PCBMS, DOSTATOK, Classory)",
          "  skills      - Technical stack and core tools",
          "  experience  - Club involvement & internship history",
          "  contact     - Direct contact channels & links",
          "  whoami      - Identity and current focus",
          "  approach    - 5-step engineering mindset",
          "  clear       - Clear this terminal output",
        ],
      };

    case "whoami":
      return {
        output: [
          "Srivathsan V",
          "Role: Full-Stack Developer | Computer Science Engineering Student",
          "Location: Greater Chennai Area, Tamil Nadu, India",
        ],
      };

    case "about":
      return {
        output: [
          "Srivathsan V is a Computer Science & Engineering student at Rajalakshmi Engineering College, Chennai (2026–2029, Lateral entry).",
          "Completed Diploma in Computer Engineering at Meenakshi Krishnan Polytechnic College (2023–2026, CGPA: 9.24/10, First Class with Distinction).",
          "Experienced in React, Java, Python, Django, MySQL, SQLite, authentication, and role-based access control.",
        ],
      };

    case "projects":
      return {
        output: [
          "PROJECTS (3):",
          "1. DOSTATOK — Personal Finance Management System [Completed]",
          "   - Sole Developer | Independently Designed and Developed (Vercel + Render)",
          "   - Stack: Java, React, SQLite, JDBC, Vite",
          "   - Live: https://dostatok.vercel.app/",
          "   - GitHub: https://github.com/srivathsan26/DOSTATOK",
          "",
          "2. PCBMS — Personalized Community Banking Management System [Completed · O Grade]",
          "   - Individual diploma final-year project | Stack: React, Python, Django, MySQL, REST APIs",
          "   - Live: https://pcbmsgraminconnect.vercel.app/",
          "   - GitHub: https://github.com/srivathsan26/personalized-community-banking-management-system",
          "",
          "3. Classory — AI-Powered Education Platform [Work in Progress]",
          "   - Personal project exploring LMS workflows + AI-powered capabilities",
          "   - Stack: React, JavaScript, TypeScript, Vite, Cloud Technologies, AI Integration",
          "   - GitHub: https://github.com/srivathsan26/Classory",
        ],
      };

    case "skills":
      return {
        output: [
          "CORE TOOLKIT:",
          "  Frontend         : HTML, CSS, JavaScript, TypeScript, React, Vite, Tailwind CSS",
          "  Backend          : Python, Django, Java, REST APIs, C, PHP, Node.js",
          "  Databases        : MySQL, SQLite, JDBC, SQL, Database Design",
          "  Tools & Platforms: Git, GitHub, VS Code, Vercel, Render, Netlify, XAMPP",
          "  Interests        : Artificial Intelligence, Cloud Computing, Software Engineering, Data Science, DevOps, Cybersecurity",
        ],
      };

    case "experience":
      return {
        output: [
          "EXPERIENCE & ACTIVITIES:",
          "• Young Indians (Yi) — Yi YUVA Club, REC | Board Member, MIS (AY 2026–27 · Oct 2026 – Present)",
          "  Digital systems, website management, registration workflows, and participant information management.",
          "• Femtosoft Technologies — Digital Marketing Intern (May 2025, Pallavaram, Chennai)",
          "  SEO, SEM, social media marketing, content marketing, market research, and lead generation.",
        ],
      };

    case "contact":
      return {
        output: [
          "CONTACT DETAILS:",
          "  Email   : srivathsan026@gmail.com",
          "  GitHub  : https://github.com/srivathsan26",
          "  LinkedIn: https://www.linkedin.com/in/srivathsan26",
        ],
      };

    case "approach":
      return {
        output: [
          "HOW I APPROACH BUILDING SOFTWARE:",
          "  1. Understand the problem",
          "  2. Design the experience and structure",
          "  3. Implement the functionality",
          "  4. Test and improve",
          "  5. Learn from the result",
        ],
      };

    case "clear":
      return {
        output: [],
        clear: true,
      };

    default:
      return {
        output: [
          `Command not recognized: "${input}"`,
          "Type 'help' to inspect the list of available commands.",
        ],
      };
  }
}
