export interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  isConfirmedDates: boolean;
  notes: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: "Rajalakshmi Engineering College",
    degree: "Bachelor of Engineering (B.E.)",
    field: "Computer Science and Engineering",
    period: "July 2026 – 2029",
    isConfirmedDates: true,
    notes: "Focused on core systems programming, database management, software engineering, algorithms, and practical web architectures.",
  },
  {
    institution: "Meenakshi Krishnan Polytechnic College",
    degree: "Diploma in Computer Engineering",
    field: "Computer Engineering",
    period: "July 2023 – April 2026",
    isConfirmedDates: true,
    notes: "Comprehensive practical coursework covering hardware fundamentals, procedural & object-oriented programming, network basics, and hands-on laboratory projects.",
  },
  {
    institution: "Central Board of Secondary Education (CBSE)",
    degree: "Secondary School Education",
    field: "General Academics & Foundational Sciences",
    period: "Foundational Schooling",
    isConfirmedDates: false,
    notes: "Schooling under the CBSE curriculum building foundational mathematics, science, and analytical reasoning skills.",
  },
];
