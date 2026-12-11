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
          "  projects    - Overview of featured full-stack projects",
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
          "Role: Computer Science and Engineering Student | Aspiring Full-Stack Developer",
          "Location: Greater Chennai Area, Tamil Nadu, India",
        ],
      };

    case "about":
      return {
        output: [
          "Srivathsan V is a Computer Science & Engineering student at Rajalakshmi Engineering College (previously Diploma at Meenakshi Krishnan Polytechnic).",
          "Actively building practical web applications, mastering database systems, and developing full-stack problem-solving abilities.",
        ],
      };

    case "projects":
      return {
        output: [
          "FEATURED PROJECTS (2):",
          "1. PCBMS / GraminConnect",
          "   - Personalized Community Banking Management System",
          "   - Stack: React, Django, MySQL, REST APIs, Vercel",
          "   - Live: https://pcbmsgraminconnect.vercel.app/",
          "",
          "2. DOSTATOK — Personal Finance Management System",
          "   - Finance records, authentication and database-backed workflows",
          "   - Stack: Java, React, SQLite, JDBC, Vite",
          "   - GitHub: https://github.com/srivathsan26/DOSTATOK",
        ],
      };

    case "skills":
      return {
        output: [
          "CORE TOOLKIT:",
          "  Frontend : React, JavaScript, HTML, CSS",
          "  Backend  : Django, Python, Java",
          "  Databases: MySQL, SQLite, SQL, Relational Schema Design",
          "  Tools    : Git, GitHub, VS Code, XAMPP, Vercel, Netlify",
          "  Interests: AI & Machine Learning, Cloud Computing, DevOps",
        ],
      };

    case "experience":
      return {
        output: [
          "EXPERIENCE & INVOLVEMENT:",
          "• Young Indians (Yi) Chennai — MIS, YUVA REC (Oct 2026 – Present)",
          "  Information systems, participant registrations, digital operations.",
          "• Femtosoft Technologies — Digital Marketing Intern (May 2025)",
          "  SEO, market research, content distribution, lead generation.",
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
