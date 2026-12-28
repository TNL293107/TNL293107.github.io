import {
  Blocks,
  BrainCircuit,
  CandlestickChart,
  Database,
  ServerCog,
  type LucideIcon,
} from "lucide-react";

/** All page content lives here. Figures come from each repository's README. */
export const site = {
  name: "Trần Nhất Long",
  handle: "TNL293107",
  role: "Solution Architect / Quantitative Developer",
  description:
    "Solution Architect / Quantitative Developer in Da Nang, Vietnam. I design systems where correct data comes first: quantitative research, AI pipelines and the infrastructure they run on.",
  url: "https://tnl293107.github.io",
  github: "https://github.com/TNL293107",
  linkedin:
    "https://www.linkedin.com/in/tr%E1%BA%A7n-nh%E1%BA%A5t-long-a78122325/",
  resume: "/resume/Tran-Nhat-Long-Backend-Data-Engineer.pdf",
};

/**
 * Where "Get in touch" goes. Set NEXT_PUBLIC_CONTACT_EMAIL at build time to use
 * email; without it, every contact button opens LinkedIn.
 */
const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
export const contact = contactEmail
  ? { label: contactEmail, href: `mailto:${contactEmail}` }
  : { label: "LinkedIn", href: site.linkedin };

export const pills = ["c# / .net", "python", "typescript", "postgresql"];

export const aboutStats = [
  { label: "Automated tests on PQT", value: "2,800+" },
  { label: "Recall@8 on DotCoder retrieval", value: "0.962" },
  { label: "University portals automated", value: "9" },
];

export type Project = {
  title: string;
  kind: string;
  status: string;
  description: string;
  stack: string[];
  href: string;
  live?: string;
  /** Real screenshot. Without one, the card draws a cover from `cover`. */
  image?: { src: string; alt: string };
  cover?: { icon: LucideIcon; lines: string[] };
};

export const projects: Project[] = [
  {
    title: "PQT",
    kind: "Quantitative research terminal",
    status: "In development",
    description:
      "A Bloomberg-inspired research workstation for the Vietnam market (HOSE, HNX, UPCOM), with point-in-time data, factor research and an event-driven backtester.",
    stack: ["ASP.NET Core", "React", "Python", "C++", "PostgreSQL"],
    href: "https://github.com/TNL293107/PQT",
    cover: {
      icon: CandlestickChart,
      lines: ["data", "research", "validation", "backtest"],
    },
  },
  {
    title: "CVerify",
    kind: "AI candidate evaluation",
    status: "Team of five",
    description:
      "Checks what a CV claims against the candidate's actual code. I owned the Python AI service, the C# modules behind it and the deployment on Google Cloud.",
    stack: ["FastAPI", "Claude API", ".NET", "PostgreSQL", "GCP"],
    href: "https://github.com/TNL293107/CVerify-Forked",
    live: "https://cverify.io.vn",
    image: {
      src: "/shots/CVerify1.png",
      alt: "CVerify landing page with the headline 'Hiring based on proof, not claims'",
    },
  },
  {
    title: "DotCoder",
    kind: "Offline coding assistant",
    status: "Open source",
    description:
      "A fully offline RAG assistant for .NET, WPF and SQL. Generated C# goes through the Roslyn compiler before you see it.",
    stack: ["Python", ".NET 8", "Roslyn", "llama.cpp", "BM25"],
    href: "https://github.com/TNL293107/DotCoder",
    cover: {
      icon: BrainCircuit,
      lines: ["retrieve", "generate", "compile", "repair"],
    },
  },
  {
    title: "FU-Autokit",
    kind: "Browser extension",
    status: "v3.4",
    description:
      "One login for nine FPT University portals, plus GPA and exam-score calculators. Extends the original FU-Autokit; credentials stay in the browser.",
    stack: ["JavaScript", "Manifest V3", "i18n"],
    href: "https://github.com/TNL293107/FU-Autokit",
    image: {
      src: "/shots/FU-Autokit.png",
      alt: "FU-Autokit popup with shortcuts for FAP, EduNext, Coursera, CMS, FLM and other portals",
    },
  },
];

export const services = [
  {
    service: "Solution Architecture",
    description:
      "Modular systems with clear boundaries, where every significant decision is written down with the alternatives it beat.",
    icon: Blocks,
  },
  {
    service: "Quantitative Development",
    description:
      "Point-in-time datasets, factor research and backtesting under real Vietnamese market rules.",
    icon: CandlestickChart,
  },
  {
    service: "Backend & Data",
    description:
      "Services and data models in C#/.NET, Python and Java, on PostgreSQL, SQL Server and Redis.",
    icon: Database,
  },
  {
    service: "AI Engineering",
    description:
      "LLM and retrieval pipelines whose output is measured, validated and tested rather than trusted.",
    icon: BrainCircuit,
  },
  {
    service: "Cloud & Infrastructure",
    description:
      "Docker, nginx, GitHub Actions and Google Cloud, with the backups and health checks that keep a system up.",
    icon: ServerCog,
  },
];

export const credentials = [
  {
    name: "Bachelor of Software Engineering",
    issuer: "FPT University, 100% scholarship",
    date: "Since 2024",
  },
  {
    name: "Software Engineering Specialization",
    issuer: "The Hong Kong University of Science and Technology",
    date: "Apr 2026",
    href: "https://coursera.org/share/eb6b29f0296148a4faca819d9e72fc77",
  },
  {
    name: "Generative AI in Software Development",
    issuer: "Amazon",
    date: "Feb 2026",
    href: "https://coursera.org/share/6a1f2907d1ce41297760af7915663c04",
  },
  {
    name: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "Jul 2025",
    href: "/certificates/ccna.webp",
  },
  { name: "IELTS 7.0", issuer: "IDP Vietnam", date: "Sep 2023" },
];
