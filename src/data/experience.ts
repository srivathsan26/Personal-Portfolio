export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  context: string;
  period: string;
  location?: string;
  status: "active" | "completed";
  description: string;
  responsibilities: string[];
}

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: "yi-chennai-yuva-rec",
    role: "MIS — YUVA REC",
    organization: "Young Indians (Yi) Chennai",
    context: "Yi YUVA Club at Rajalakshmi Engineering College",
    period: "October 2026 – Present",
    status: "active",
    description:
      "Supporting technology and information systems for club activities, including digital registration, websites, online forms, participant information and event-related systems.",
    responsibilities: [
      "Managing participant databases and digital registration pipelines for collegiate events",
      "Configuring online Google / web forms and participant information workflows",
      "Coordinating technical systems and digital assets for club meetings and outreach initiatives",
    ],
  },
  {
    id: "femtosoft-internship",
    role: "Digital Marketing Intern",
    organization: "Femtosoft Technologies",
    context: "Professional Internship",
    location: "Pallavaram, Tamil Nadu, India",
    period: "May 2025 – May 2025 (1 month)",
    status: "completed",
    description:
      "Completed a digital marketing internship involving SEO, SEM, social media marketing, content marketing, market research and lead generation. Gained practical exposure to business outreach, marketing and analytical work.",
    responsibilities: [
      "Conducted market research and competitor visibility assessments",
      "Explored SEO / SEM fundamentals, keyword structures, and on-page optimization techniques",
      "Assisted in content marketing distribution workflows and lead generation analytics",
      "Gained user-perspective insights that now inform empathetic UI design and product usability",
    ],
  },
];
