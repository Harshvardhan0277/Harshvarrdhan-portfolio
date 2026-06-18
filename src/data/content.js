// ─────────────────────────────────────────────────────────────────────────
// Centralized content for the portfolio.
// All copy here is derived from Harshvardhan's resume but rewritten to read
// as a narrative rather than a list of resume bullets.
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Harshvardhan Sasane',
  initials: 'HS',
  roles: ['Software Engineer', 'Full-Stack Developer', 'Java Developer'],
  location: 'Hyderabad, India',
  email: 'harshvarrdhansasane@gmail.com',
  phone: '+91 74988 76441',
  linkedin: 'https://www.linkedin.com/in/harshvarrdhan-s-a4256928a/',
  github: 'https://github.com/', // placeholder — update with real handle
  resumeFile: '/Harshvardhan_Sasane_Resume.pdf',
  tagline:
    "I build the systems that sit underneath good products — APIs that don't fall over, UIs that feel instant, and pipelines that catch bugs before users do.",
}

// Hero "status readout" — the signature element. Real, verifiable numbers
// pulled straight from the resume, presented like a system diagnostics panel.
export const heroStats = [
  { label: 'CGPA', value: '9.08', suffix: '/10.0', detail: 'B.Tech, Computer Engineering' },
  { label: 'GATE 2025', value: 'QUALIFIED', suffix: '', detail: 'All-India CS examination' },
  { label: 'EXPERIENCE', value: '2', suffix: '+ YRS', detail: 'Industry + internships' },
  { label: 'ENTERPRISE CLIENTS', value: '3', suffix: '+', detail: 'Shipped to production' },
]

export const about = {
  eyebrow: 'About',
  heading: 'I turn ambiguous requirements into software that ships.',
  paragraphs: [
    "My path into engineering started in the classroom — a 9.08/10 CGPA in Computer Engineering and a GATE 2025 qualification, which meant the fundamentals (data structures, databases, systems design) were solid before I ever touched a production codebase. That foundation earned me a research seat at the Korea Institute of Science and Technology in Seoul, where I spent a summer studying energy-efficient artificial neuron architectures — a sharp reminder that good engineering is as much about constraints (power, area, latency) as it is about features.",
    "From there, I went looking for the opposite kind of problem: real users, real deadlines, real data. Over a year of internships, I built a Java REST API managing 500+ patient records for a healthcare team, then architected a school management portal used daily by 800+ students and 50+ staff — both shipped to production, both still running.",
    "Today I'm an Associate Software Engineer at Xoriant, where I build features for an enterprise low-code platform used by multiple Fortune-scale clients. I work across the stack — React on the front end, REST APIs and workflow logic on the back end — and I've built out the Cypress test suite that now catches regressions before they reach QA.",
    "What I'm good at: taking a vague business requirement, asking the right questions, and turning it into a feature that's fast, tested, and maintainable. What I'm looking for: a team building something with real users and real constraints, where I can own a meaningful slice of the product.",
  ],
  highlights: [
    { label: 'Specializes in', value: 'React front ends, Java/REST back ends, MySQL data layers' },
    { label: 'Strongest at', value: 'Translating business requirements into production-ready code' },
    { label: 'Currently', value: 'Building enterprise features at Xoriant, Hyderabad' },
    { label: 'Also', value: 'Wrote the Cypress E2E suite that cut QA time by 60%' },
  ],
}

// Experience — ordered most-recent first. The "log" framing is intentional:
// this is a real reverse-chronological timeline, so sequence carries meaning.
export const experience = [
  {
    id: 'xoriant',
    company: 'Xoriant',
    role: 'Associate Software Engineer',
    location: 'Hyderabad, India',
    period: 'Sep 2025 — Present',
    current: true,
    summary:
      'Building feature modules for an enterprise low-code/no-code platform (CloudIO) used by multiple large clients to accelerate internal app development.',
    achievements: [
      'Shipped features on a low-code platform that cut client application development time by 70%, working across React UI and REST API layers.',
      'Built workflow engines, authentication flows, and client-facing UI components for 3+ enterprise clients — turning business requirements directly into production code.',
      'Designed and implemented a Cypress end-to-end test suite, reducing QA cycle time by 60% and improving release reliability across projects.',
    ],
    tech: ['React', 'REST APIs', 'CloudIO', 'Cypress', 'JavaScript'],
  },
  {
    id: 'ssrb',
    company: 'SSRB Gujar Prashala',
    role: 'Software Developer Intern',
    location: 'Pune, India',
    period: 'Jul 2024 — Dec 2024',
    current: false,
    summary:
      'Took a school from paper-based record-keeping to a live web portal — owning the build from architecture to deployment.',
    achievements: [
      'Architected and delivered a school management web portal serving 800+ students and 50+ staff, digitizing manual workflows and enabling real-time record access.',
      'Built a fully responsive front end (HTML/CSS/JS) with cross-browser compatibility, cutting average page-load time by 30%.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 'vasp',
    company: 'VASP Solutions LLP',
    role: 'Software Developer Intern',
    location: 'Pune, India',
    period: 'Jan 2024 — Jun 2024',
    current: false,
    summary:
      'Designed the data layer and API for a healthcare records system handling sensitive, time-critical information.',
    achievements: [
      'Designed and implemented a Java REST API managing 500+ patient records and 200+ medications across emergency kits and appointments, cutting data-retrieval time by 40%.',
      'Engineered a normalized MySQL schema supporting concurrent multi-user access with zero data-integrity failures across 6 months in production.',
    ],
    tech: ['Java', 'MySQL', 'REST API', 'JDBC'],
  },
  {
    id: 'kist',
    company: 'Korea Institute of Science and Technology (KIST)',
    role: 'Research Assistant',
    location: 'Seoul, South Korea',
    period: 'Jul 2023 — Aug 2023',
    current: false,
    summary:
      'An international research placement focused on hardware-level efficiency — a different lens on the same engineering tradeoffs.',
    achievements: [
      'Conducted research on energy- and area-efficient artificial neuron architectures, exploring neural network optimizations to improve computational performance and hardware resource efficiency.',
    ],
    tech: ['Research', 'Neural Network Architecture', 'Hardware Efficiency'],
  },
  {
    id: 'ieee',
    company: 'IEEE Bombay Section',
    role: 'Full-Stack Developer Intern',
    location: 'Remote',
    period: 'Dec 2022 — Feb 2023',
    current: false,
    summary:
      'My first full-stack role — building features for a live audience of chapter members.',
    achievements: [
      'Engineered full-stack web solutions, translating business requirements into scalable features and seamless user experiences for 200+ chapter members.',
    ],
    tech: ['Full-Stack Development', 'JavaScript'],
  },
]

// Skills grouped by category, with a simple proficiency indicator (1-5)
// used for a subtle visual bar — not a gimmick, just a quick scan aid.
export const skillGroups = [
  {
    title: 'Programming Languages',
    items: [
      { name: 'Java', level: 5 },
      { name: 'JavaScript', level: 5 },
      { name: 'TypeScript', level: 4 },
      { name: 'SQL', level: 4 },
      { name: 'HTML / CSS', level: 5 },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', level: 5 },
      { name: 'HTML5', level: 5 },
      { name: 'CSS3', level: 5 },
      { name: 'Cypress (E2E Testing)', level: 4 },
    ],
  },
  {
    title: 'Backend & APIs',
    items: [
      { name: 'REST API Design', level: 5 },
      { name: 'JDBC', level: 4 },
      { name: 'Java Servlets', level: 4 },
      { name: 'Node.js (working knowledge)', level: 3 },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'MySQL', level: 5 },
      { name: 'Schema Design & Normalization', level: 4 },
      { name: 'Query Optimization', level: 4 },
    ],
  },
  {
    title: 'Tools & Practices',
    items: [
      { name: 'Git & GitHub', level: 5 },
      { name: 'Postman', level: 5 },
      { name: 'VS Code', level: 5 },
      { name: 'Agile / SDLC', level: 4 },
      { name: 'CI/CD', level: 3 },
    ],
  },
  {
    title: 'CS Fundamentals',
    items: [
      { name: 'Data Structures & Algorithms', level: 5 },
      { name: 'Object-Oriented Programming', level: 5 },
      { name: 'DBMS', level: 5 },
      { name: 'System Design', level: 4 },
    ],
  },
]

// Projects — real projects rewritten as case studies, plus suggested
// future projects (clearly marked as in-progress / planned).
export const projects = [
  {
    id: 'job-portal',
    title: 'Job Portal Web Application',
    status: 'shipped',
    period: 'Personal Project',
    tagline: 'An end-to-end recruitment platform built for scale from day one.',
    problem:
      'Job platforms need to handle three very different users — candidates, recruiters, and admins — without the experience feeling bolted together, while staying fast as listings grow into the thousands.',
    solution:
      'Built a recruitment platform covering the full hiring loop: candidates upload resumes and track applications, recruiters post and manage roles, and the database schema was designed up front to support 1,000+ concurrent job listings without degrading query performance.',
    features: [
      'Resume upload and candidate profile management',
      'Role-based dashboards for candidates, recruiters, and admins',
      'Job filtering and search across multiple criteria',
      'End-to-end application tracking from submission to decision',
    ],
    challenges:
      'The hardest part was the data model: listings, applications, and user roles all needed to relate cleanly without creating slow joins at scale. I normalized the schema and indexed the columns used in filtering and search, validating it against a simulated 1,000+ listing dataset.',
    results: 'Schema and API verified to support 1,000+ concurrent job listings with responsive filtering.',
    tech: ['JavaScript', 'MySQL', 'REST API'],
    links: { github: '', demo: '' },
  },
  {
    id: 'emergency-health-api',
    title: 'Emergency Health Management API',
    status: 'shipped',
    period: 'Personal Project',
    tagline: 'A REST backend for the moments when data retrieval speed actually matters.',
    problem:
      'In emergency care, every second spent searching for a patient record or medication is a second that matters. Healthcare systems need APIs that surface the right information fast, even as the dataset grows.',
    solution:
      'Engineered a modular Java REST backend that manages patient records, medication inventories (including emergency kits), and appointment scheduling — built around a normalized MySQL schema for fast, reliable lookups.',
    features: [
      'CRUD APIs for patient records and medication inventory',
      'Emergency kit tracking with stock-level visibility',
      'Appointment scheduling endpoints',
      'Modular API design separating records, medications, and scheduling',
    ],
    challenges:
      'Balancing normalization with read performance: emergency lookups needed to stay fast even as records and medication entries scaled, which shaped how I indexed and structured the patient/medication relationship.',
    results: 'Manages 500+ patient records and 200+ medications, cutting data-retrieval latency by 40%.',
    tech: ['Java', 'MySQL', 'REST API', 'JDBC'],
    links: { github: '', demo: '' },
  },
  {
    id: 'task-flow',
    title: 'TaskFlow — Real-Time Collaborative Workspace',
    status: 'planned',
    period: 'In Progress',
    tagline: 'A Linear-style task board with live multi-user sync.',
    problem:
      'Most personal-project task apps are single-user CRUD apps — they don\'t demonstrate real-time systems thinking, which is core to modern full-stack roles.',
    solution:
      'A Trello/Linear-style kanban board where multiple users see updates instantly via WebSockets — covering optimistic UI updates, conflict resolution, and presence indicators.',
    features: [
      'Real-time board updates via WebSockets',
      'Drag-and-drop task management with optimistic UI',
      'Multi-user presence indicators',
      'Role-based workspace permissions',
    ],
    challenges:
      'Designing for eventual consistency: handling two users editing the same card simultaneously without jarring UI jumps.',
    results: 'Planned — will be added with a live demo link once deployed.',
    tech: ['React', 'Node.js', 'WebSockets', 'PostgreSQL'],
    links: { github: '', demo: '' },
  },
  {
    id: 'commerce-microservices',
    title: 'Microservice E-Commerce Platform',
    status: 'planned',
    period: 'In Progress',
    tagline: 'A Spring Boot microservices system to showcase backend architecture depth.',
    problem:
      'Java Developer roles increasingly expect familiarity with microservice architecture, containerization, and inter-service communication — beyond a single monolithic REST API.',
    solution:
      'A small but realistic e-commerce backend split into independent services (catalog, orders, inventory, auth), each in Spring Boot, containerized with Docker and communicating over REST/messaging.',
    features: [
      'Independent catalog, order, inventory, and auth services',
      'Spring Boot + Spring Security for auth',
      'Dockerized services with docker-compose orchestration',
      'React storefront consuming the service APIs',
    ],
    challenges:
      'Service boundaries and data ownership — deciding what each service owns versus what it queries from others, and handling failures gracefully across service calls.',
    results: 'Planned — will be added with architecture diagram and repo link once built.',
    tech: ['Java', 'Spring Boot', 'Docker', 'MySQL', 'React'],
    links: { github: '', demo: '' },
  },
]

// Achievements / academic & competitive milestones
export const achievements = [
  {
    title: 'GATE 2025 Qualified',
    description:
      'Cleared the Graduate Aptitude Test in Engineering (Computer Science) — one of the most competitive national-level exams in India, testing CS fundamentals against hundreds of thousands of candidates.',
    tag: 'National Exam',
  },
  {
    title: 'Research Assistant, KIST Seoul',
    description:
      'Selected for an international research placement at the Korea Institute of Science and Technology, studying energy- and area-efficient artificial neuron architectures.',
    tag: 'International Research',
  },
  {
    title: '9.08 / 10.0 CGPA',
    description:
      'B.Tech in Computer Engineering, Vishwakarma Institute of Information Technology, Pune — graduating in the top tier of the program.',
    tag: 'Academics',
  },
  {
    title: 'Naukri Young Turks — AIR 386 (Round 1)',
    description:
      "Ranked 386th All-India in Round 1 of Naukri's Young Turks competition, a nationwide assessment for early-career tech talent.",
    tag: 'Competitive Ranking',
  },
  {
    title: 'NCAT — AIR 868',
    description: 'Ranked 868th All-India in the National Coding Aptitude Test.',
    tag: 'Competitive Ranking',
  },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
