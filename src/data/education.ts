export interface EducationItem {
  institution: string;
  location?: string;
  degree: string;
  field: string;
  period: string;
  statusLabel?: string;
  details?: string[];
  isConfirmedDates: boolean;
  notes: string;
}

export const EDUCATION_LIST: EducationItem[] = [
  {
    institution: "Rajalakshmi Engineering College",
    location: "Chennai",
    degree: "B.E. Computer Science and Engineering",
    field: "Computer Science and Engineering",
    period: "2026 – 2029",
    statusLabel: "Pursuing · Lateral Entry",
    details: ["Status: Pursuing", "Admission: Lateral entry"],
    isConfirmedDates: true,
    notes:
      "Pursuing undergraduate engineering studies in Computer Science and Engineering via lateral entry, focusing on core systems, algorithms, databases, and full-stack software development.",
  },
  {
    institution: "Meenakshi Krishnan Polytechnic College",
    degree: "Diploma in Computer Engineering",
    field: "Computer Engineering",
    period: "2023 – 2026",
    statusLabel: "CGPA: 9.24/10 · First Class with Distinction",
    details: ["CGPA: 9.24/10", "Achievement: First Class with Distinction"],
    isConfirmedDates: true,
    notes:
      "Completed with First Class with Distinction (9.24/10 CGPA). Built strong hands-on foundations in programming, object-oriented design, relational databases, and web application development.",
  },
  {
    institution: "Central Board of Secondary Education (CBSE)",
    degree: "Secondary School Education",
    field: "General Academics & Foundational Sciences",
    period: "Foundational Schooling",
    isConfirmedDates: false,
    notes:
      "Completed foundational schooling under the CBSE curriculum, building core analytical, mathematical, and scientific skills.",
  },
];
