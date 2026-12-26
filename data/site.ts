export const intro =
  "";

export const links = [
  { label: "GitHub", href: "https://github.com/jasonnpan" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jasonpann" },
  { label: "Email", href: "mailto:j7pan@uwaterloo.ca" },
];

export type Experience = {
  company: string;
  href?: string;
  role: string;
  dates: string;
  description: string;
};

export const experience: Experience[] = [
  {
    company: "Whatnot",
    href: "https://www.whatnot.com",
    role: "Incoming Software Engineer - App Platform",
    dates: "2027",
    description: "Returning to work on web client infrastructure for Whatnot's live shopping platform.",
  },
  {
    company: "Whatnot",
    href: "https://www.whatnot.com",
    role: "Software Engineering Intern - App Platform",
    dates: "2026",
    description: "Modernized asset upload workflows, improved Cloudflare edge routing, and owned E2E design + development of an in-house CMS.",
  },
  {
    company: "Faire",
    href: "https://www.faire.com",
    role: "Software Engineering Intern - Insider",
    dates: "2025",
    description: "Developed iOS + backend features for the Volume Pricing & Holiday Spend Challenge campaigns.",
  },
  {
    company: "Microart Services",
    href: "https://www.microartservices.com",
    role: "Software Engineering Intern - One Board Solutions",
    dates: "2024",
    description: "Built mobile features for an IoT-enabled wine inventory management app."
  },
];

export const education: Experience = {
  company: "University of Waterloo",
  href: "https://uwaterloo.ca",
  role: "Bachelor of Computer Science",
  dates: "2027",
  description: "",
};
