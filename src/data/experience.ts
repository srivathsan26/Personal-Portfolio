export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  context: string;
  period: string;
  location?: string;
  status: "active" | "completed";
  sectionHeading: string;
  description: string;
  responsibilities: string[];
}

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "yi-chennai-yuva-rec",
    role: "Board Member, MIS (Management Information Systems)",
    organization: "Young Indians (Yi)",
    context: "Yi YUVA Club, REC",
    period: "AY 2026–27 · October 2026 – Present",
    status: "active",
    sectionHeading: "Responsibilities",
    description:
      "Supporting digital systems, website management, registration workflows, and participant information management for Yi YUVA Club at Rajalakshmi Engineering College.",
    responsibilities: [
      "Digital registration and form management",
      "Participant and member information management",
      "Supporting event-related digital systems",
      "Maintaining digital records and organisational information",
      "Supporting website and technology-related activities",
    ],
  },
  {
    id: "femtosoft-internship",
    role: "Digital Marketing Intern",
    organization: "Femtosoft Technologies",
    context: "Internship",
    location: "Pallavaram, Chennai",
    period: "May 2025",
    status: "completed",
    sectionHeading: "Exposure",
    description:
      "Completed a digital marketing internship focused on practical search, content, and outreach fundamentals.",
    responsibilities: [
      "Search Engine Optimization (SEO)",
      "Search Engine Marketing (SEM)",
      "Social media marketing",
      "Content marketing",
      "Market research",
      "Lead generation",
    ],
  },
];
