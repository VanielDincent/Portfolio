/**
 * Project case studies. Only include claims you can back up in an interview.
 * Optional sections are hidden automatically when left empty.
 */

export type Status = "Active development" | "Completed" | "Personal tool";
export type Category = "independent" | "team" | "course";

export type ArchitectureLayer = { label: string; detail: string };

/** A project screenshot. Put files in public/images/projects/<slug>/. */
export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  device?: "browser" | "phone"; // frame to show it in; defaults to browser
};

export type Project = {
  slug: string;
  title: string;
  kind: string; // label shown on cards, e.g. "Team project"
  category: Category;
  tagline: string;
  summary: string;
  status: Status;
  featured: boolean;
  flagship?: boolean;
  highlights?: { value: string; label: string }[];
  stack: string[];
  problem: string;
  contributions: string[];
  resumeBullets?: string[]; // shorter bullets for the résumé page; defaults to contributions
  resumeStack?: string[]; // stack shown on the résumé page; defaults to the first 4 of stack
  resumeKind?: string; // label shown on the résumé page; defaults to kind
  architecture?: ArchitectureLayer[];
  challenges?: { challenge: string; solution: string }[];
  testing?: string[];
  screenshots?: Screenshot[]; // the first one is shown large under the project title
  repo?: string;
  live?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "learn2day",
    title: "Learn2Day!",
    kind: "Independent project",
    category: "independent",
    tagline: "A fundamentals-first learning lab",
    summary:
      "A browser-based learning workspace where students practice software engineering, IT and cybersecurity, then download starter programs for VS Code.",
    status: "Active development",
    featured: true,
    flagship: true,
    highlights: [
      { value: "33", label: "learning topics" },
      { value: "3", label: "technical tracks" },
      { value: "7", label: "languages introduced" },
      { value: "6", label: "workspace views" },
    ],
    stack: ["JavaScript", "HTML", "CSS", "localStorage", "Content Security Policy", "Python"],
    problem:
      "New learners often jump straight into frameworks before they understand the fundamentals underneath. Learn2Day! organizes software engineering, IT and cybersecurity into one fundamentals-first path where students draft code, permissions tables, test cases and troubleshooting notes, then compare their work with a checkpoint.",
    contributions: [
      "Developed 33 learning topics across 3 technical tracks, with introductions to 7 programming languages and 14 follow-on exercises.",
      "Implemented 6 workspace views with browser-based practice, progress tracking, saved notes and code examples.",
      "Verified 6 starter examples; addressed script-injection risks through input validation, a Content Security Policy and removal of inline event handlers.",
      "Designed hands-on labs, such as ordering DNS resolution and the HTTP exchange, with targeted feedback for incorrect answers.",
    ],
    resumeBullets: [
      "Built a browser-based learning workspace for software engineering, IT and cybersecurity: 33 topics in 3 tracks, with exercises that check answers and give targeted feedback.",
      "Hardened it against script injection with input validation, a Content Security Policy and removal of all inline event handlers.",
      "Saved progress and notes in localStorage with no accounts or server, plus a page where users can see and clear everything stored.",
    ],
    resumeStack: ["JavaScript", "HTML", "CSS", "Python"],
    resumeKind: "Independent",
    architecture: [
      { label: "Interface", detail: "Static HTML and CSS workspace: learning paths, labs, progress, notes and an About page with storage controls" },
      { label: "Curriculum", detail: "curriculum.js defines the course roadmap: tracks, topics and follow-on exercises" },
      { label: "Practice engine", detail: "practice.js renders exercises and checks answers, with targeted feedback" },
      { label: "App shell", detail: "app.js handles navigation, notes and progress tracking" },
      { label: "Storage", detail: "Browser localStorage keeps study sessions on the device; users can inspect and clear saved work" },
    ],
    challenges: [
      {
        challenge: "A learning site that accepts typed input is an easy target for script injection.",
        solution: "Validated input, added a Content Security Policy and removed inline event handlers so injected markup can't execute.",
      },
      {
        challenge: "Saving progress without accounts, a server or personal data.",
        solution: "Kept sessions in browser localStorage and added an About page where users can see exactly what's stored and clear it.",
      },
      {
        challenge: "Seven language examples that should teach the same idea.",
        solution: "Built one guided calculator shared by all seven examples, with a downloadable starter file for each language that runs in its own environment.",
      },
    ],
    testing: [
      "Verified all 6 starter examples.",
      "Persistence checked by saving a reflection, marking a topic for review and reloading.",
    ],
    screenshots: [
      {
        src: "/images/projects/learn2day/dashboard.webp",
        alt: "Learn2Day! learning dashboard showing a featured topic, the Software Engineering, Cybersecurity and IT Fundamentals learning paths, a practice queue and an overall mastery panel",
        width: 1948,
        height: 1161,
        caption: "Learning dashboard",
      },
      {
        src: "/images/projects/learn2day/learning-paths.webp",
        alt: "Learn2Day! learning paths page with a Programming I roadmap of first programs in Python, JavaScript, TypeScript, Java, C#, SQL and C++",
        width: 1897,
        height: 1271,
        caption: "Learning paths · Programming I roadmap",
      },
    ],
    repo: "https://github.com/VanielDincent/Learn2Day-",
  },
  {
    slug: "maintenance-buddy",
    title: "Maintenance Buddy",
    kind: "Team project",
    category: "team",
    tagline: "Vehicle maintenance, in your pocket",
    summary:
      "A cross-platform iOS and Android app for managing vehicles, service history, appointments, notifications and reports, built by a three-person team.",
    status: "Completed",
    featured: true,
    highlights: [
      { value: "3", label: "person team" },
      { value: "5", label: "app areas" },
      { value: "2", label: "mobile platforms" },
    ],
    stack: ["React Native", "Expo", "Expo Router", "TypeScript", "Supabase", "PostgreSQL", "TanStack Query", "Git & GitHub"],
    problem:
      "Vehicle owners rarely keep service records in one place, so maintenance gets missed and history is lost when it's needed for repairs or resale. Maintenance Buddy keeps vehicles, service records, appointments and reminders together in one cross-platform app.",
    contributions: [
      "Collaborated in a 3-member team developing a vehicle maintenance application for iOS and Android.",
      "Contributed to 5 application areas: authentication, dashboards, notifications, reporting and navigation.",
      "Integrated Supabase-backed data into React Native screens, including PDF and document export.",
      "Troubleshot routing, authentication, dependencies and Expo configuration across 2 mobile development environments.",
      "Worked in a team Git workflow with feature branches, rebasing and merge-conflict resolution.",
    ],
    resumeBullets: [
      "Built features across authentication, dashboard, notifications, reports and navigation for an iOS and Android vehicle-maintenance app.",
      "Connected React Native screens to Supabase (PostgreSQL) data and added PDF and document export of service records.",
      "Reproduced and fixed platform-specific routing, authentication and Expo configuration bugs, verifying each fix on both iOS and Android.",
    ],
    resumeStack: ["TypeScript", "React Native", "Expo", "Supabase"],
    resumeKind: "Team of 3",
    architecture: [
      { label: "Client", detail: "React Native + Expo Router: auth, tabs (dashboard, notifications, reports, settings), vehicle, service and appointment screens" },
      { label: "Data layer", detail: "TanStack Query for fetching and caching; typed Supabase client generated from the database schema" },
      { label: "Backend", detail: "Supabase Auth + PostgreSQL with SQL migrations, views and functions" },
      { label: "Security", detail: "Row-level security policies so users only reach their own vehicles and records" },
    ],
    challenges: [
      {
        challenge: "The same code behaved differently across mobile environments: routing, authentication and dependencies each broke in platform-specific ways.",
        solution: "Reproduced each issue in the affected environment, isolated it to routing, auth or Expo configuration, and verified the fix on both platforms.",
      },
      {
        challenge: "Several developers changing the same screens at once.",
        solution: "Used feature branches and rebasing, and resolved merge conflicts before integrating into the shared branch.",
      },
    ],
    testing: ["Manually verified features on iOS and Android during development."],
    screenshots: [
      {
        src: "/images/projects/maintenance-buddy/home-dashboard.webp",
        alt: "Maintenance Buddy dashboard on iPhone showing a garage overview with 2 active vehicles and 2 upcoming appointments, quick actions for adding vehicles, services and appointments, analytics, and a vehicle list",
        width: 780,
        height: 1615,
        caption: "Dashboard with vehicles",
        device: "phone",
      },
      {
        src: "/images/projects/maintenance-buddy/home-empty.webp",
        alt: "Maintenance Buddy dashboard on iPhone in its empty state, prompting a new user to add their first vehicle",
        width: 780,
        height: 1615,
        caption: "First-run empty state",
        device: "phone",
      },
    ],
    repo: "https://github.com/ashtonh2022/Maintenance-Buddy",
  },
  {
    slug: "gathering-manager",
    title: "Gathering Manager",
    kind: "Software Design project",
    category: "course",
    tagline: "Events and attendance, by design",
    summary:
      "A TypeScript web application for creating gatherings, registering attendees and viewing attendance statistics, extended with database persistence.",
    status: "Completed",
    featured: true,
    stack: ["TypeScript", "Node.js", "Express", "EJS", "SQLite", "Docker"],
    problem:
      "Organizers need a simple way to create events, register people and see who attended. The original in-memory application lost all data on restart, so the goal was durable persistence without rewriting the existing domain classes.",
    contributions: [
      "Developed 5 TypeScript modules for people, gatherings and manager operations, including database loading and insertion.",
      "Added a persistence module with load and insert methods for people, gatherings and attendance records.",
      "Wrote automated tests for the persistence layer alongside the existing manager tests.",
    ],
    resumeBullets: [
      "Added SQLite persistence to an in-memory Express event app without changing its domain classes, so events, attendees and attendance survive restarts.",
      "Used parameterized SQL and foreign keys throughout, and wrote a persistence test suite that runs against a separate temporary database.",
    ],
    resumeStack: ["TypeScript", "Node.js", "Express", "SQLite", "Docker"],
    resumeKind: "Software Design course",
    architecture: [
      { label: "Views", detail: "Server-rendered EJS pages: admin, create event, register, submit attendance, statistics" },
      { label: "Web server", detail: "Express routes that validate input and call the manager" },
      { label: "Domain", detail: "Manager, Gathering and Person modules, unchanged from the original design" },
      { label: "Persistence", detail: "SQLite with primary and foreign keys; parameterized queries" },
    ],
    challenges: [
      {
        challenge: "Adding a database without breaking the original manager classes and views.",
        solution: "Isolated all SQL in a separate persistence module. The server restores people, then gatherings, then attendance before accepting requests, and saves each change before updating the in-memory manager.",
      },
      {
        challenge: "Keeping user input from being interpreted as SQL and keeping relationships valid.",
        solution: "Used parameterized SQL throughout and enforced relationships with primary and foreign keys.",
      },
      {
        challenge: "Tests that would overwrite real data.",
        solution: "Pointed the test suite at a separate temporary database file, configurable through an environment variable.",
      },
    ],
    testing: [
      "Integration tests for the manager and a dedicated persistence test suite.",
      "Data survives a server restart: create entries, restart and confirm they remain.",
    ],
    note: "Coursework source code is available on request.",
  },
  {
    slug: "job-search-assistant",
    title: "Job Search Assistant",
    kind: "Personal tool",
    category: "independent",
    tagline: "An AI-assisted job search workflow",
    summary:
      "A local job-search workflow that ranks openings, tracks applications and syncs status updates from Gmail to Notion through an AI coding agent.",
    status: "Personal tool",
    featured: true,
    stack: ["Python", "JSON", "unittest", "Gmail", "Notion", "GPT Codex"],
    problem:
      "Tracking dozens of applications across job boards, email and notes is error-prone. I wanted one local tracker that ranks roles against my preferences, keeps an application history and pulls status changes from email, without storing credentials or applying automatically.",
    contributions: [
      "Adapted the open-source ai-job-search project into a focused workflow for my own search.",
      "Set up a JSON application tracker with a transparent scoring model: track, matched skills and location, with penalties for uncertain eligibility.",
      "Added an on-demand sync planner that compares the local tracker with a Notion board and proposes only verified creates and updates.",
      "Included a plain-text résumé renderer with PDF layout checks, plus synthetic unit tests.",
    ],
    resumeBullets: [
      "Adapted an open-source project into a Python CLI that tracks applications and ranks openings with a transparent scoring model (role, skill matches, location, eligibility).",
      "Wrote a sync planner that diffs the tracker against a Notion board and proposes only verified changes, and set guardrails so the AI agent driving it never submits or sends anything on its own.",
    ],
    resumeStack: ["Python", "unittest"],
    architecture: [
      { label: "Agent", detail: "An AI coding agent follows a written operating guide (AGENTS.md) for search, tailoring and sync" },
      { label: "Tracker", detail: "Python CLI over a local JSON store: import, list, status history" },
      { label: "Sync", detail: "Planner diffs the tracker against Notion and emits a reviewable change plan" },
      { label: "Privacy", detail: "Personal data lives in a git-ignored folder; no credentials stored in the repo" },
    ],
    challenges: [
      {
        challenge: "Letting an AI agent work with email and job postings without letting it take risky actions.",
        solution: "Wrote explicit guardrails: nothing is submitted or sent without direction, postings and emails are treated as data rather than instructions, and ambiguous matches are shown for review.",
      },
    ],
    testing: ["Unit tests run on synthetic data with python -m unittest."],
    screenshots: [
      {
        src: "/images/projects/job-search-assistant/tracker-dashboard.webp",
        alt: "Job Search Assistant career tracker dashboard with tabs for latest applications, previous batches and prior materials, application cards, and a searchable ranking table with location, track and requirement filters. Employer names, salaries and dates are blurred for privacy.",
        width: 1218,
        height: 1283,
        caption: "Career tracker dashboard · private details blurred",
      },
    ],
    note: "Private repository, since it works with personal application data. Happy to walk through it in an interview.",
  },
  {
    slug: "movie-database",
    title: "Movie Database System",
    kind: "Database project",
    category: "course",
    tagline: "A clean relational schema",
    summary:
      "A five-table SQL Server database modeling movies, actors and genres, normalized to Third Normal Form, with join and aggregate reporting queries.",
    status: "Completed",
    featured: false,
    highlights: [
      { value: "5", label: "tables" },
      { value: "2", label: "many-to-many relationships" },
      { value: "3NF", label: "normalized" },
    ],
    stack: ["SQL Server", "SQL", "ER modeling", "3NF"],
    problem:
      "Movies have many actors and genres, and actors appear in many movies. The schema needed to model those many-to-many relationships cleanly and support search, aggregation and reliable inserts.",
    contributions: [
      "Designed a 5-table relational schema normalized to 3NF, modeling 2 many-to-many relationships with junction tables.",
      "Documented the design in a full ER diagram.",
      "Implemented joins and aggregate reporting queries, plus search and data insertion.",
    ],
    resumeBullets: [
      "Designed a 5-table schema in 3NF with junction tables for 2 many-to-many relationships, plus join, aggregate and search queries.",
    ],
    resumeStack: ["SQL Server"],
    resumeKind: "Database Management course",
    architecture: [
      { label: "Entities", detail: "Movie, Actor, Genre" },
      { label: "Junctions", detail: "Movie–Actor and Movie–Genre for many-to-many relationships" },
      { label: "Queries", detail: "Joins, aggregates and search across the normalized schema" },
    ],
  },
  {
    slug: "cyber-center-website",
    title: "Cyber-Center Website",
    kind: "Project Management project",
    category: "course",
    tagline: "Planning a $51,000 initiative",
    summary:
      "A full project management plan for a departmental cybersecurity website, from business case to change control.",
    status: "Completed",
    featured: false,
    stack: ["GanttProject", "Microsoft Excel", "WBS", "NPV / ROI"],
    problem:
      "A department needed a cybersecurity center website. Before development could start, the initiative needed a business case, scope, schedule, budget and a way to control changes.",
    contributions: [
      "Produced seven core deliverables, including the business case, project charter, weighted scoring model and stakeholder register.",
      "Built a Work Breakdown Structure and Gantt chart with cost tracking in GanttProject.",
      "Ran NPV, ROI and payback analysis in Excel; wrote a Requirements Traceability Matrix and change control strategy.",
    ],
  },
];

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "independent", label: "Independent" },
  { id: "team", label: "Team" },
  { id: "course", label: "Coursework" },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Projects shown on the résumé page, in order. */
export const resumeProjectSlugs = ["learn2day", "maintenance-buddy", "gathering-manager", "job-search-assistant"];
