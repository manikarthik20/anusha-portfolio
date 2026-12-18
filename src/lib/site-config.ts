/** Update contact links and optional GitHub as needed. */
export const siteConfig = {
  name: "Anusha Jagari",
  role: "Java Backend Developer",
  resumeHeadlineRole: "Java Backend Developer",
  resumeHeadlineStack: "Java | Spring Boot | Microservices | REST APIs",
  phone: "+91 95057 75302",
  /** Used for tel: links (digits with country code). */
  phoneTel: "+919505775302",
  githubUrl: "",
  tagline:
    "Java backend developer focused on secure banking and enterprise systems, including Core Banking modules, authentication, SSO, and Redis-backed sessions.",
  techSubtitle: "Java · Spring Boot · REST APIs · Spring Security · Microservices",
  experienceYears: "4 years and 11 months",
  location: "India",
  languages: ["Telugu", "English", "Hindi"],
  email: "anushajagari@gmail.com",
  linkedin: "https://www.linkedin.com/in/anusha-jagari-b8b09a183/",
  resumeUrl: "/api/resume",
  resumeDownloadFilenameRole: "",
  education: {
    degree: "B.Tech — Electronics and Communication Engineering",
    institution:
      "Nova College of Engineering & Technology, Hyderabad — Affiliated to JNTUH",
    period: "",
  },
  skillCategories: [
    {
      title: "Java & backend",
      items: ["Java", "Spring Boot", "Spring MVC", "Spring", "Microservices", "REST APIs", "Maven"],
    },
    { title: "Security & identity", items: ["Spring Security", "RBAC", "MFA", "JWT", "OAuth2", "SAML", "LDAP"] },
    { title: "Data & sessions", items: ["MySQL", "Redis", "RedisTemplate", "Redis-backed sessions"] },
    { title: "Frontend", items: ["JavaScript", "React.js", "Next.js", "HTML", "CSS"] },
    { title: "Tools", items: ["Git", "GitHub", "Bitbucket", "IntelliJ IDEA", "Eclipse", "STS"] },
  ],
  projects: [
    {
      title: "Core Banking & Security (CBS)",
      description:
        "Backend work on Core Banking System modules with a focus on account lifecycle, transaction processing, and compliance-friendly workflows. Partnered on integrating CBS with authentication services so financial operations stay secure end to end.",
      tech: ["Java", "Spring Boot", "CBS", "Security"],
      resumeBullets: [
        "Applied RBAC and MFA patterns for high-security banking-facing applications.",
        "Integrated CBS with authentication services for consistent, auditable access to financial operations.",
        "Extended CBS modules covering accounts, transactions, and compliance-oriented flows.",
      ],
    },
    {
      title: "Enterprise SSO & Session Platform",
      description:
        "Built enterprise authentication and session capabilities covering session lifecycle, token validation, and Redis-backed storage. Delivered SAML and OAuth2-based Single Sign-On with LDAP directory integration. On the Next.js frontend, built reusable React components and custom hooks and used React hooks in the application.",
      tech: ["Spring Security", "OAuth2", "SAML", "LDAP", "Redis", "JWT", "React.js", "Next.js"],
      resumeBullets: [
        "Built and maintained authentication, session management, and token validation services.",
        "Implemented Redis-backed session storage for scalable, low-latency session handling.",
        "Integrated SSO using SAML and OAuth2 across enterprise consumers.",
        "Built reusable React components and custom hooks for the Enterprise SSO & Session Platform frontend in Next.js.",
      ],
    },
    {
      title: "Oneable — Integrations & Activity Insights",
      description:
        "Integration layer for a user performance and activity tracking product, pulling structured data from engineering and collaboration tools into a unified view.",
      tech: ["Java", "Spring Boot", "REST APIs", "Jira", "Git", "Microsoft Teams"],
      resumeBullets: [
        "Developed the integration module tracking user activity across applications and web surfaces.",
        "Built APIs sourcing live data from Jira, Git, and Microsoft Teams (issues, tasks, meetings, commits).",
      ],
    },
    {
      title: "Construction Management System",
      description:
        "Contributed to a construction-sector CMS improving budgeting, stakeholder communication, and day-to-day operations—from inventory to equipment and materials planning.",
      tech: ["Java", "Spring", "MySQL"],
      resumeBullets: [
        "Shipped features for budget visibility, communication, and operational decision support.",
        "Extended modules for inventory, materials, and equipment to streamline distribution and tracking.",
      ],
    },
  ],
  awards: [
    {
      title: "Star Performer",
      organization: "Veefin",
      date: "January 2026",
      description:
        "Recognized for dedicated performance and contributions toward Veefin’s vision.",
      image: "/awards/star-performer-veefin.jpg",
    },
  ],
  jobs: [
    {
      company: "Veefin",
      location: "Mumbai, India",
      role: "Java Developer",
      period: "Feb 2025 – Present",
      bullets: [
        "Develop Java and Spring Boot features for Core Banking System account, transaction, and compliance workflows.",
        "Integrate CBS modules with authentication services to support secure access to banking operations.",
        "Implement RBAC and MFA controls for banking applications.",
      ],
    },
    {
      company: "OJAS (client: Veefin)",
      location: "Mumbai, India",
      role: "Java Developer",
      period: "Mar 2024 – Jan 2025",
      bullets: [
        "Built authentication and session services for enterprise users, including session lifecycle management and token validation.",
        "Implemented Redis-backed session storage to support horizontally scalable session handling.",
        "Delivered enterprise SSO integrations using SAML and OAuth2, with LDAP directory integration.",
        "Built reusable React components and custom hooks for the Enterprise SSO & Session Platform frontend in Next.js.",
      ],
    },
    {
      company: "OJAS (Oneable)",
      location: "Hyderabad, India",
      role: "Java Developer",
      period: "Jan 2023 – Mar 2024",
      bullets: [
        "Developed the Oneable activity-tracking integration module across application and web surfaces.",
        "Built APIs to ingest real-time issues, tasks, meetings, and commits from Jira, Git, and Microsoft Teams.",
      ],
    },
    {
      company: "OJAS (client: Texed)",
      location: "Dehradun, India",
      role: "Java Developer",
      period: "Jan 2022 – Dec 2022",
      bullets: [
        "Developed Construction Management System features for budgeting and day-to-day project operations.",
        "Extended inventory, materials, and equipment management features using Java, Spring, and MySQL.",
      ],
    },
  ],
} as const;

/** First letters of the first two name parts (e.g. "Anusha Jagari" → "AJ"). */
export function getNameInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

export function getResumeDownloadFilename(): string {
  const nameSlug = siteConfig.name.replace(/\s+/g, "-");
  const custom = siteConfig.resumeDownloadFilenameRole.trim();
  const roleSlug = custom
    ? custom.replace(/\s+/g, "-")
    : siteConfig.role.replace(/\s+/g, "-");
  return `${nameSlug}-${roleSlug}.pdf`;
}
