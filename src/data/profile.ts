export interface ProfileData {
  name: string;
  headline: string;
  summary: string;
  interests: string[];
  goal: string;
  github: string;
  linkedin: string;
  email: string;
  location: string;
  portraitPath: string;
  resumePath: string;
  approaches: { step: number; title: string; desc: string }[];
}

export const PROFILE: ProfileData = {
  name: "Srivathsan V",
  headline: "Computer Science and Engineering Student | Aspiring Full-Stack Developer",
  summary:
    "Computer Engineering student actively learning and practising full-stack development. Passionate about building functional web applications, understanding core systems, and learning through hands-on project experience.",
  interests: [
    "Web Development",
    "Database-Driven Applications",
    "Software Engineering",
    "AI & Cloud Computing",
    "Photography",
  ],
  goal: "Pursue full-stack development and software engineering opportunities, contribute to useful software projects, and continue improving through practical experience.",
  github: "https://github.com/srivathsan26",
  linkedin: "https://www.linkedin.com/in/srivathsan26",
  email: "srivathsan026@gmail.com",
  location: "Greater Chennai Area, Tamil Nadu, India",
  portraitPath: "/assets/aistudio/Neon_Yellow_Portrait_Glow_593b50e1.png",
  resumePath: "/assets/aistudio/Profile_7e7185ea.pdf",
  approaches: [
    {
      step: 1,
      title: "Understand the problem",
      desc: "Analyse requirements, identify the core user need, and clarify technical constraints before writing code.",
    },
    {
      step: 2,
      title: "Design the experience and structure",
      desc: "Map user workflows, component hierarchies, and database schemas with accessibility in mind.",
    },
    {
      step: 3,
      title: "Implement the functionality",
      desc: "Write modular, readable code connecting responsive client interfaces with resilient backend logic.",
    },
    {
      step: 4,
      title: "Test and improve",
      desc: "Audit cross-device responsiveness, debug edge cases, and refine interaction ergonomics.",
    },
    {
      step: 5,
      title: "Learn from the result",
      desc: "Reflect on design tradeoffs, consolidate lessons, and carry insights forward to the next build.",
    },
  ],
};
