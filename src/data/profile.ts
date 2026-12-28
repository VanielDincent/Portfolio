/**
 * Single source of truth for the portfolio's personal content.
 * Edit this file to update the site — every page reads from here.
 *
 * Privacy rule for this file: no phone number, GPA, home address or
 * links to private repositories!! please keep this content public-safe. If you want to include a phone number or other private info, add it to the .env file and read it from there instead.
 */

export const profile = {
  name: "Daniel Vincent",
  initials: "DV",
  headline: "Computer Science · Software Engineering · IT",
  intro:
    "Computer Science student graduating May 2027 with hands-on experience developing, testing and troubleshooting software, authentication and backend integrations.",
  location: "Clarksville, TN",
  graduation: "May 2027",
  email: "daniel08vincent@gmail.com",
  links: {
    github: "https://github.com/VanielDincent",
    linkedin: "https://www.linkedin.com/in/daniel-vincent-1428312b3",
  },
  // The PDF lives at public/Daniel-Vincent-Resume.pdf (see README).
  resumePdf: "/Daniel-Vincent-Resume.pdf",
  // Save your headshot here (square crop works best). 
  photo: "/images/headshot.jpg",
  siteUrl: "https://daniel-vincent-portfolio.vercel.app",
};

/** Verified numbers from the résumé, shown as animated counters on the homepage. */
export const stats = [
  { value: 33, suffix: "", label: "learning topics built into Learn2Day!" },
  { value: 7, suffix: "", label: "programming languages introduced in Learn2Day!" },
  { value: 80, suffix: "+", label: "residents supported as a Resident Assistant" },
  { value: 5, suffix: "", label: "app areas contributed to on Maintenance Buddy" },
];

export const about = {
  paragraphs: [
    "I have a strong passion for software development, computer hardware and building custom gaming PCs. I enjoy researching hardware components, assembling systems, optimizing performance, and troubleshooting hardware and software issues.",
    "As a Computer Science student at Austin Peay State University, I have experience in full-stack development, database integration, software architecture, software testing and UI/UX design. I enjoy applying that knowledge through hands-on projects, exploring emerging technologies and developing practical solutions to complex problems.",
    "Outside the classroom I've spent years in student leadership, as a Resident Assistant, Orientation Leader, fraternity Vice President and NPHC Parliamentarian. That work taught me to document issues, communicate clearly with very different audiences and keep a team moving. I'm always looking to expand my skill set across software engineering and information technology.",
  ],
  careerPaths: [
    {
      title: "Software Engineering",
      body: "Junior and new-grad software engineering roles, with a focus on TypeScript, JavaScript, Python, SQL and well-tested application code.",
    },
    {
      title: "Information Technology",
      body: "Enterprise IT, systems and infrastructure roles where troubleshooting, hardware diagnostics and security fundamentals matter.",
    },
    {
      title: "Technical Leadership",
      body: "Combining a technical background with leadership experience, including aspirations toward service as an Army Signal Officer.",
    },
  ],
};

/** Hands-on hardware work: custom PC builds and system troubleshooting. */
export const hardware = {
  title: "Software Engineering / Hardware Troubleshooting!",
  lead: "I build and tune custom gaming PCs, so I understand the machine underneath the code, from component research to a stable, optimized system.",
  items: [
    { title: "Component research", body: "Choosing parts for performance, budget and compatibility." },
    { title: "System assembly", body: "Building custom PCs from the motherboard up." },
    { title: "BIOS configuration", body: "Boot order, memory profiles and firmware settings." },
    { title: "OS & drivers", body: "Clean operating system installs and driver management." },
    { title: "Compatibility", body: "Matching sockets, chipsets, power and form factors." },
    { title: "Stability & tuning", body: "Boot and performance troubleshooting until it's rock solid." },
  ],
};

export const education = {
  school: "Austin Peay State University",
  location: "Clarksville, TN",
  degree: "B.S. in Computer Science",
  concentration: "Software Engineering and General Computer Science",
  minor: "Minor in Mathematics",
  graduation: "Expected May 2027",
  coursework: [
    "Software Testing",
    "Software Design and Architecture",
    "Operating Systems",
    "Information Security",
    "Database Management",
    "Algorithms",
    "Data Structures",
    "Programming Languages",
    "Data Communications and Networking",
    "Discrete Mathematics and Graph Theory",
    "Project Management",
    "Computer Ethics",
  ],
};

/* ------------------------------------------------------------------ */
/* Skills — split by evidence: used in a project vs. studied/familiar. */
/* ------------------------------------------------------------------ */

export type SkillGroup = {
  category: string;
  applied: string[]; // used in a project or hands-on work on this site
  studied: string[]; // coursework or working familiarity
};

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    applied: ["TypeScript", "JavaScript", "Python", "SQL", "HTML", "CSS"],
    studied: ["Java", "C", "C++", "C#", "Rust", "Haskell", "Racket"],
  },
  {
    category: "Application development",
    applied: ["React Native", "Expo", "Expo Router", "Node.js", "Express", "EJS", "TanStack Query", "Pydantic", "Claude API"],
    studied: [],
  },
  {
    category: "Databases",
    applied: ["SQL Server", "Supabase (PostgreSQL)", "SQLite", "ER modeling", "Normalization (3NF)", "Database integration"],
    studied: [],
  },
  {
    category: "Tools",
    applied: ["Git", "GitHub", "Docker", "VS Code", "GanttProject", "Microsoft Excel"],
    studied: [],
  },
  {
    category: "Testing & engineering",
    applied: ["Debugging", "Issue reproduction", "Software testing", "pytest", "Playwright", "Authentication", "AI-assisted development"],
    studied: ["JUnit 5", "Software design & architecture", "Design patterns"],
  },
  {
    category: "Hardware & systems",
    applied: ["Custom PC assembly", "Hardware diagnostics", "BIOS configuration", "OS & driver installation", "Boot & performance troubleshooting"],
    studied: ["Operating systems", "Networking"],
  },
  {
    category: "Security",
    applied: ["Input validation", "Content Security Policy", "Row-level security", "Parameterized SQL"],
    studied: ["Information security", "Cryptography", "Access control"],
  },
  {
    category: "Mathematics",
    applied: [],
    studied: ["Algorithms", "Data structures", "Discrete math & graph theory", "Linear algebra", "Calculus"],
  },
];

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Role = {
  title: string;
  org: string;
  dates?: string;
  points: string[];
  resumePoints?: string[]; // shorter points for the résumé page; defaults to points
  tags?: string[];
};

export const experience: Role[] = [
  {
    title: "Resident Assistant",
    org: "Austin Peay State University · Residence Life and Housing",
    dates: "Aug 2024 – May 2026",
    points: [
      "Supported 80+ residents: documented incidents, prioritized concerns and coordinated resolution or escalation with staff.",
      "Designed and ran programs on academic success, wellness, diversity and community.",
    ],
    tags: ["Incident documentation", "Escalation", "Mentorship"],
  },
  {
    title: "Orientation Leader",
    org: "Austin Peay State University",
    dates: "Jan 2026 – May 2027",
    points: [
      "Guide incoming students and families through university processes, explaining resources to audiences with very different needs.",
      "Coordinate orientation programming with fellow leaders and university staff.",
    ],
    tags: ["Communication", "Customer-facing support"],
  },
];

export const leadership: Role[] = [
  {
    title: "Vice President & MTA Chairman",
    org: "Kappa Alpha Psi Fraternity, Inc. · Theta Beta Chapter",
    dates: "2024 – Present",
    points: [
      "Helped launch an NPHC mentorship initiative connecting underclassmen with student leaders.",
      "Increased event participation 40% through coordinated outreach.",
      "Led meetings and facilitated discussions to ensure effective decision-making.",
    ],
    resumePoints: [
      "Increased event participation 40% through coordinated outreach; helped launch an NPHC mentorship program pairing underclassmen with student leaders.",
    ],
  },
  {
    title: "Parliamentarian",
    org: "National Pan-Hellenic Council (NPHC) · APSU",
    dates: "Apr 2024 – May 2025",
    points: [
      "Represented student interests to campus administration and partner organizations, translating stakeholder needs into clear recommendations.",
      "Served on the NPHC Bylaws Committee, where I helped review, revise and document governing procedures for consistency and accountability.",
      "Drafted and refined policies and meeting processes, applying structured analysis and version control principles to organize complex changes.",
      "Facilitated meetings with clear agendas, balanced competing perspectives and communicated decisions to council members and stakeholders.",
    ],
    resumePoints: [
      "Served on the Bylaws Committee, reviewing and revising governing procedures and documenting each change.",
    ],
  },
  {
    title: "Student Government Association",
    org: "Austin Peay State University",
    dates: "2023 – 2026",
    points: [
      "Planned and supported major campus events, including G.H.O.S.T., the APSU Mudbowl and Spring Spectacular.",
      "Participated in the legislative process and helped pass legislation improving the student experience.",
    ],
    resumePoints: [
      "Helped pass student-experience legislation and plan major campus events, including the APSU Mudbowl and Spring Spectacular.",
    ],
  },
];

// Earlier roles. 
export const earlierRoles: Role[] = [
  { title: "Head Lifeguard", org: "YMCA 2021-2024", points: [] },
  { title: "Camp Counselor", org: "YMCA 2021-2025", points: [] },
];
