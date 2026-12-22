export type Social = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix: string;
};

export const site = {
  name: "Adithya N P",
  initials: "ANP",
  role: "MERN Stack Developer",
  rotatingRoles: [
    "MERN Stack Developer",
    "Full-Stack Developer",
    "React & Next.js",
    "Problem Solver",
  ],
  tagline:
    "I build responsive, user-friendly full-stack web applications with React, Node.js, and MongoDB — turning ideas into reliable products people enjoy using.",
  location: "Calicut, Kerala, India",
  email: "adithyaadi085@gmail.com",
  phone: "9605125704",
  availability: "Open to MERN / Full-Stack opportunities",
  resumeUrl: "/Adithya-NP-Resume.pdf",
  about: [
    "I'm a MERN Stack Developer and MSc Computer Science graduate from Calicut, Kerala. I enjoy building responsive, user-friendly web applications end to end — from Figma designs and React interfaces to REST APIs backed by MongoDB.",
    "Through my internships at Luminar Technolab and ICT Academy of Kerala, I've worked on practical full-stack projects including an e-commerce website, a resume builder, an invitation creation app, a bookstore app, and ShareCycle, a surplus food and essentials donation platform. I've also built an EV charging slot booking system and a real-time face mask detection model.",
    "I work with JavaScript, TypeScript, React.js, Next.js, Node.js, Express.js, MongoDB, and Git, and I care about clean APIs, thoughtful UI, and continuously sharpening my skills. I value teamwork, clear communication, and solving problems that make software genuinely useful.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/Adithya29101" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/adithya-adi-60036b357",
    },
    { label: "Email", href: "mailto:adithyaadi085@gmail.com" },
  ] satisfies Social[],
  stats: [
    { label: "Internships", value: 2, suffix: "" },
    { label: "Projects built", value: 17, suffix: "" },
    { label: "Years in CS", value: 4, suffix: "+" },
    { label: "Technologies", value: 15, suffix: "+" },
  ] satisfies Stat[],
};

// Each project can have an `href` (live demo) and `source` (GitHub repo).
// When omitted, cards fall back to the GitHub profile in `site.socials`.
export type Project = {
  title: string;
  description: string;
  highlights: string[];
  tags: string[];
  category: "Web App" | "Machine Learning" | "Backend" | "Tooling" | "Experiment";
  accent: "indigo" | "blue" | "sky" | "emerald" | "amber" | "slate" | "rose";
  year: string;
  featured?: boolean;
  href?: string;
  source?: string;
};

const gh = (repo: string) => `https://github.com/Adithya29101/${repo}`;

export const projects: Project[] = [
  // ---------- Featured project ----------
  {
    title: "Guardian Alert",
    description:
      "A personal safety and emergency response system connecting users, emergency contacts, and admins in real time with live location, one-touch SOS, and nearby help.",
    highlights: [
      "One-touch SOS with real-time location sharing, status timeline, and contact/admin notifications",
      "Per-alert live chat, nearby assistance broadcasts, and a Leaflet map of police, hospitals, and volunteers",
      "Admin dashboard for managing users, safety resources, feedback, and live alert statistics",
    ],
    tags: [
      "React.js",
      "Redux Toolkit",
      "Socket.IO",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Leaflet",
      "Tailwind CSS",
    ],
    category: "Web App",
    accent: "rose",
    year: "2026",
    featured: true,
  },

  // ---------- Featured projects from resume ----------
  {
    title: "ShareCycle",
    description:
      "A full-stack platform for donating surplus food and essentials, connecting people who have extra supplies with those who need them while reducing waste.",
    highlights: [
      "Built with the MERN stack during my Full Stack Developer internship",
      "Designed responsive user interfaces working from Figma designs",
      "Implemented end-to-end flows from listing items to coordinating donations",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Figma"],
    category: "Web App",
    accent: "emerald",
    year: "2026",
    featured: true,
  },
  {
    title: "Smart EV Charging Slot Booking System",
    description:
      "A system for real-time discovery and pre-booking of electric vehicle charging slots, removing manual availability checks and making long-distance trips easier to plan.",
    highlights: [
      "Enabled pre-booking and reservation tracking to reduce vehicle downtime and energy wastage",
      "Added nearby amenity suggestions such as restaurants to support trip planning",
      "Built with HTML, CSS, JavaScript, Python, and MySQL",
    ],
    tags: ["JavaScript", "Python", "MySQL", "HTML5", "CSS3"],
    category: "Web App",
    accent: "blue",
    year: "2025",
    featured: true,
  },
  {
    title: "Real-Time Face Mask Detection System",
    description:
      "A computer-vision solution that detects face masks in real time using existing CCTV infrastructure, without requiring additional detection hardware.",
    highlights: [
      "Developed a machine learning model trained on facial feature recognition datasets",
      "Integrated detection with existing CCTV feeds to improve workplace safety monitoring",
    ],
    tags: ["Python", "ASP.NET", "PHP", "Java", "Android", "MySQL"],
    category: "Machine Learning",
    accent: "rose",
    year: "2021",
  },
  {
    title: "E-Commerce Website",
    description:
      "A full-stack online store built at Luminar Technolab, covering responsive product browsing and core shopping workflows.",
    highlights: [
      "Built with MongoDB, Express.js, React.js, and Node.js",
      "Created responsive, user-friendly interfaces from Figma designs",
    ],
    tags: ["React.js", "Express.js", "Node.js", "MongoDB"],
    category: "Web App",
    accent: "sky",
    year: "2026",
  },
  {
    title: "Resume Builder Application",
    description:
      "A web application that guides users through creating structured, professional resumes with a live, responsive preview.",
    highlights: [
      "Built interactive form and preview flows in React.js",
      "Developed end to end using the MERN stack",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    category: "Web App",
    accent: "amber",
    year: "2026",
  },
  {
    title: "Bookstore Application",
    description:
      "A bookstore web app for browsing and managing books, built during my Full Stack Developer internship.",
    highlights: [
      "Designed clean, responsive catalog interfaces from Figma designs",
      "Integrated React.js components with REST APIs",
    ],
    tags: ["React.js", "REST APIs", "MongoDB", "Figma"],
    category: "Web App",
    accent: "slate",
    year: "2026",
  },

  // ---------- Projects from GitHub (@Adithya29101) ----------
  {
    title: "Personal Expense Tracker",
    description:
      "Full-stack expense tracker built with the Next.js App Router, MongoDB, and Tailwind CSS, with CRUD APIs, search, filters, and a live dashboard summary.",
    highlights: [
      "Create, edit, and delete expenses with client and server-side validation",
      "Search and filter by category, payment method, and date range",
      "Live summary of total spent, highest expense, and average expense",
    ],
    tags: ["Next.js", "TypeScript", "MongoDB", "Mongoose", "Tailwind CSS", "Axios"],
    category: "Web App",
    accent: "indigo",
    year: "2026",
    featured: true,
    href: "https://nextjsexam-coral.vercel.app",
    source: gh("nextjsexam"),
  },
  {
    title: "eHealth / OP Ticket System",
    description:
      "Full-stack web application with a React frontend and an Express/Mongoose backend for managing records and generating printable tickets or PDFs.",
    highlights: [
      "Frontend built with React, React Router, Tailwind CSS, and jsPDF",
      "REST API powered by Express.js and MongoDB (Mongoose)",
    ],
    tags: ["React.js", "Express.js", "MongoDB", "Mongoose", "Axios", "Tailwind CSS"],
    category: "Web App",
    accent: "sky",
    year: "2026",
    featured: true,
    href: "https://ehealth-tau.vercel.app",
    source: gh("ehealth"),
  },
  {
    title: "Todo App",
    description:
      "A completed to-do application (Todoexam) with a React/Vite frontend, separate backend folder, Tailwind CSS styling, and Axios API calls.",
    highlights: ["Deployed as a live Vercel app", "React + Vite frontend with Axios API calls"],
    tags: ["React.js", "Vite", "Axios", "Tailwind CSS", "JavaScript"],
    category: "Web App",
    accent: "blue",
    year: "2026",
    href: "https://todoexam-nu.vercel.app",
    source: gh("Todoexam"),
  },
  {
    title: "Movie App",
    description:
      "React single-page movie web app built with Vite and React Router.",
    highlights: ["Live deployed build on Vercel", "Built with React 19, Vite, and React Router"],
    tags: ["React.js", "Vite", "React Router", "JavaScript"],
    category: "Web App",
    accent: "rose",
    year: "2026",
    href: "https://movie-alpha-olive.vercel.app",
    source: gh("movie"),
  },
  {
    title: "ENVision",
    description:
      "Standalone HTML web page project published on GitHub.",
    highlights: ["Single-page HTML implementation"],
    tags: ["HTML5"],
    category: "Experiment",
    accent: "emerald",
    year: "2026",
    source: gh("ENVision"),
  },
  {
    title: "Recipes",
    description:
      "Static recipe web pages built with HTML, including a main index and a recipes page.",
    highlights: ["Multi-page static HTML site"],
    tags: ["HTML5", "CSS3"],
    category: "Experiment",
    accent: "amber",
    year: "2026",
    source: gh("recipes"),
  },
  {
    title: "Clock",
    description: "A browser-based clock interface built as a standalone HTML page.",
    highlights: ["Standalone clock.html page"],
    tags: ["HTML5", "JavaScript"],
    category: "Experiment",
    accent: "slate",
    year: "2026",
    source: gh("clock"),
  },
  {
    title: "Calculator",
    description: "A simple web calculator implemented as a standalone HTML page.",
    highlights: ["Standalone calculator.html page"],
    tags: ["HTML5", "JavaScript"],
    category: "Tooling",
    accent: "rose",
    year: "2026",
    source: gh("calculator"),
  },
  {
    title: "Adithya Assignment",
    description: "JavaScript assignment project from my MSc Computer Science coursework.",
    highlights: ["Published on GitHub as a coursework submission"],
    tags: ["JavaScript"],
    category: "Experiment",
    accent: "blue",
    year: "2024",
    source: gh("Adithya-assignment"),
  },
  {
    title: "CCSIT Day 1",
    description:
      "Early HTML/CSS exercises from day one of the MSc Computer Science program at CCSIT.",
    highlights: ["First-day web development practice"],
    tags: ["HTML5", "CSS3"],
    category: "Experiment",
    accent: "emerald",
    year: "2024",
    source: gh("day1_ccsit"),
  },
];

export type SkillGroup = {
  label: string;
  description: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Frontend",
    description: "Responsive interfaces and everything the user interacts with.",
    items: [
      "React.js",
      "Next.js",
      "Redux",
      "React Hooks",
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
    ],
  },
  {
    label: "Backend & Data",
    description: "APIs, authentication, and the systems powering the app.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "MySQL / SQL",
      "JWT Authentication",
      "Async JS (Promises, async/await)",
      "Python",
    ],
  },
  {
    label: "Tools & Workflow",
    description: "How I build, test, design, and ship with a team.",
    items: [
      "Git & GitHub",
      "Figma",
      "Postman",
      "Jira",
      "VS Code",
      "Docker (basics)",
      "AWS",
      "Agile / Scrum",
    ],
  },
  {
    label: "Soft Skills",
    description: "How I collaborate and approach new challenges.",
    items: [
      "Problem Solving",
      "Communication",
      "Leadership",
      "Teamwork",
      "Adaptability",
      "Creative Thinking",
      "Time Management",
    ],
  },
];

export type Strength = {
  name: string;
  description: string;
};

export const strengths: Strength[] = [
  {
    name: "Problem Solving",
    description: "Breaking down requirements into practical, manageable steps.",
  },
  {
    name: "Communication & Teamwork",
    description: "Collaborating in Agile teams and sharing clear updates.",
  },
  {
    name: "Adaptability",
    description: "Picking up new tools and technologies quickly.",
  },
  {
    name: "Creative Thinking",
    description: "Turning designs into thoughtful, usable interfaces.",
  },
  {
    name: "Leadership & Time Management",
    description: "Staying organized and keeping deliverables on track.",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  achievements: string[];
  tech: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Developer — Intern",
    company: "Luminar Technolab",
    period: "Jun 2026 — Present",
    location: "Calicut, Kerala",
    summary:
      "Building full-stack web applications with the MERN stack, translating Figma designs into responsive interfaces, and shipping practical products.",
    achievements: [
      "Develop full-stack applications using MongoDB, Express.js, React.js, and Node.js",
      "Build responsive, user-friendly UIs with HTML5, CSS3, JavaScript, and React.js from Figma designs",
      "Deliver projects including an E-commerce Website, Resume Builder, Invitation Creation app, Bookstore app, and ShareCycle",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Figma"],
  },
  {
    role: "Full Stack Internship (MERN)",
    company: "ICT Academy of Kerala",
    period: "Sep 2024 — Oct 2024",
    location: "Kerala, India",
    summary:
      "Gained hands-on experience building REST APIs, React interfaces, authentication, and cloud deployments in an Agile team.",
    achievements: [
      "Developed RESTful APIs with Node.js, Express.js, and MongoDB, handling asynchronous request flows",
      "Built React.js UI components and integrated APIs using Axios",
      "Implemented JWT-based authentication and deployed applications using Docker and AWS",
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Axios", "JWT", "Docker", "AWS"],
  },
];

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  detail: string;
};

export const education: EducationItem[] = [
  {
    degree: "Master of Science in Computer Science",
    school: "Centre for Computer Science and Information Technology (CCSIT), Vadakara",
    period: "2023 — 2025",
    detail: "Postgraduate degree in Computer Science at CCSIT, Vadakara.",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Hi-Tech Arts and Science College, Kallachi",
    period: "2021",
    detail: "Undergraduate degree in Computer Science.",
  },
];
