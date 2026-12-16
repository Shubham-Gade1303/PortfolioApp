import type {
  SkillCategory,
  Project,
  ExperienceItem,
  EducationItem,
  Certification,
  ServiceItem,
  Highlight,
  SocialLink,
  CareerMilestone,
} from "@/types";

export const SITE_URL = "https://portfolio-app-one-rose.vercel.app";
export const RESUME_PDF_PATH = "/resume.pdf";
export const PROFILE_IMAGE_PATH = "/profile.png";
export const PORTFOLIO_LEETCODE_URL = "https://leetcode.com/u/Shubham-Gade1303/";
export const RESUME_LEETCODE_URL = "https://leetcode.com/u/evofox13";
export const GITHUB_USERNAME = "Shubham-Gade1303";

export const SITE = {
  name: "Shubham Gade",
  role: "Java Full Stack Developer",
  tagline:
    "I build full-stack web applications and REST APIs using Java, Spring Boot, React and MySQL. My experience includes a six-month software development internship, freelance development and projects involving authentication, database design and enterprise applications.",
  summary:
    "I am Shubham Gade, a B.Tech Computer Science and Engineering graduate with a strong interest in Java backend development and full-stack web applications. I have hands-on experience developing applications using Java, Spring Boot, Hibernate, React.js and MySQL. During my six-month internship and freelance work, I worked on REST APIs, database integration, debugging and responsive user interfaces. I am also exploring Generative AI, Retrieval-Augmented Generation and AI integration with Java applications.",
  email: "shubhampgade2003@gmail.com",
  phone: "+91 8605931438",
  location: "Pune, Maharashtra, India",
  resumeUrl: RESUME_PDF_PATH,
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "#contact" },
];

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Services", href: "#services" },
  { label: "GitHub", href: "#github" },
  { label: "LeetCode", href: "#leetcode" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: `https://github.com/${GITHUB_USERNAME}`, icon: "Github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/shubham-gade-a79905256", icon: "Linkedin" },
  { name: "LeetCode", url: PORTFOLIO_LEETCODE_URL, icon: "LeetCode" },
  { name: "Email", url: "mailto:shubhampgade2003@gmail.com", icon: "Mail" },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    icon: "LayoutTemplate",
    skills: ["Java", "SQL", "JavaScript", "TypeScript", "Python", "C"].map((name) => ({ name })),
  },
  {
    title: "Backend Development",
    icon: "Server",
    skills: ["Spring Boot", "Spring MVC", "Spring Security", "Hibernate", "JPA", "REST APIs", "JWT", "Servlets", "JSP"].map((name) => ({ name })),
  },
  {
    title: "Frontend Development",
    icon: "LayoutTemplate",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS"].map((name) => ({ name })),
  },
  {
    title: "Database",
    icon: "Database",
    skills: ["MySQL", "PL/SQL"].map((name) => ({ name })),
  },
  {
    title: "Tools and Cloud",
    icon: "Wrench",
    skills: ["Git", "GitHub", "Maven", "Postman", "IntelliJ IDEA", "AWS", "Microsoft Azure"].map((name) => ({ name })),
  },
  {
    title: "Computer Science Fundamentals",
    icon: "Workflow",
    skills: ["Object-Oriented Programming", "Data Structures and Algorithms", "Database Management Systems", "Layered Architecture", "Agile and Scrum"].map((name) => ({ name })),
  },
  {
    title: "Exploring Generative AI",
    icon: "Sparkles",
    exploring: true,
    skills: ["RAG", "LLM Integration", "AI Agents", "Prompt Engineering", "LangChain", "Model Context Protocol"].map((name) => ({ name })),
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "school-erp-system",
    name: "School ERP System",
    tagline: "Role-based school management across the student academic lifecycle",
    description:
      "A role-based school management application designed to manage the complete student academic lifecycle, administrative operations and academic records.",
    duration: "August 2026 – September 2026",
    context: "Featured project",
    techStack: ["Java", "Spring Boot", "Spring Security", "JWT", "Hibernate", "JPA", "MySQL", "React.js"],
    features: [
      "Student admission and academic enrollment",
      "Attendance, marks, promotion and exit management",
      "JWT authentication and role-based authorization for Admin, Principal and Teacher",
      "React dashboards, input validation and global exception handling",
    ],
    solution:
      "A React application communicates with a Spring Boot REST API. Requests pass through Spring Security and JWT authentication before controller, service, repository, and persistence layers.",
    architecture: "Layered backend architecture using Controller, Service, Repository, Entity and DTO components.",
    databaseOverview:
      "MySQL persistence through Spring Data JPA/Hibernate. The source includes entities for students, admissions, academic enrollment, attendance, marks, fees, classes, subjects, teachers, and users.",
    apiOverview:
      "Spring Web MVC controllers cover authentication, admissions, students, attendance, examinations, fees, academic results, teachers, and related school records.",
    architectureComponents: [
      {
        id: "frontend",
        name: "Frontend",
        technology: "React.js",
        description: "Provides the dashboards and user interface for school staff.",
        x: 24,
        y: 28,
      },
      {
        id: "api",
        name: "REST API",
        technology: "Spring Web MVC",
        description: "Carries HTTP requests from the React application to backend endpoints.",
        x: 266,
        y: 28,
      },
      {
        id: "security",
        name: "Authentication",
        technology: "Spring Security · JWT",
        description: "The JWT filter and security configuration authenticate requests and apply access rules.",
        x: 508,
        y: 28,
      },
      {
        id: "controllers",
        name: "Controller layer",
        technology: "Spring Boot",
        description: "Controller classes expose endpoints for school and student operations.",
        x: 750,
        y: 28,
      },
      {
        id: "services",
        name: "Service contracts",
        technology: "Java",
        description: "Service interfaces define application operations used by controllers.",
        x: 750,
        y: 170,
      },
      {
        id: "implementations",
        name: "Service implementations",
        technology: "Java",
        description: "Service implementation classes perform application-level operations.",
        x: 508,
        y: 170,
      },
      {
        id: "repositories",
        name: "Repository layer",
        technology: "Spring Data JPA",
        description: "Repository interfaces provide persistence access for the application entities.",
        x: 266,
        y: 170,
      },
      {
        id: "persistence",
        name: "ORM / persistence",
        technology: "Hibernate · JPA",
        description: "JPA entities and the ORM layer map application data to relational storage.",
        x: 24,
        y: 170,
      },
      {
        id: "database",
        name: "Database",
        technology: "MySQL",
        description: "Relational storage configured through the MySQL JDBC driver.",
        x: 24,
        y: 312,
      },
    ],
    galleryDirectory: "school-erp",
    backendGithub: "https://github.com/Shubham-Gade1303/school-erp-backend",
    frontendGithub: "https://github.com/Shubham-Gade1303/school-erp-frontend",
    featured: true,
  },
  {
    slug: "tailorhouse",
    name: "TailorHouse",
    tagline: "Tailoring operations, customer orders and inventory in one application",
    description:
      "A full-stack tailor management application that helps tailoring businesses manage customer orders, inventory, payment status and delivery operations.",
    duration: "May 2026 – August 2026",
    context: "Tailor Management System",
    techStack: ["Java", "Spring Boot", "Hibernate", "JPA", "MySQL", "React.js"],
    features: [
      "Customer management and order tracking",
      "Payment status, delivery notifications and customer dashboard",
      "Inventory management, REST API integration and CRUD operations",
      "Backend deployment on Railway and frontend deployment on Vercel",
      "GitHub CI/CD integration",
    ],
    galleryDirectory: "tailorhouse",
    featured: true,
  },
  {
    slug: "enterprise-rag-system",
    name: "Enterprise RAG System",
    tagline: "Enterprise knowledge retrieval with LLM integration",
    description:
      "An enterprise knowledge retrieval system using Retrieval-Augmented Generation and LLM integration.",
    context: "HackerEarth x Tata Steel",
    techStack: ["Java", "Spring Boot", "JWT", "RBAC", "Anthropic API"],
    features: [
      "Enterprise knowledge retrieval",
      "Anthropic API integration",
      "JWT authentication and role-based access control",
    ],
    galleryDirectory: "rag-system",
  },
  {
    slug: "route-suggestion-system",
    name: "Route Suggestion System",
    tagline: "Graph-based route calculation with distance and traffic weights",
    description:
      "A route suggestion system using Dijkstra's algorithm and weighted graphs to calculate routes using distance and traffic weights.",
    context: "Build and Grow AI Hackathon 2.0",
    techStack: ["Java", "Data Structures", "Graph Algorithms"],
    features: [
      "Dijkstra's algorithm",
      "Weighted graph implementation",
      "Distance-based route calculation",
      "Traffic-based route optimization",
    ],
    galleryDirectory: "route-system",
  },
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio Website",
    tagline: "Responsive developer portfolio with themes and motion",
    description:
      "A responsive personal portfolio with dark and light themes, contact functionality, smooth animations and resume integration.",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    features: [
      "Responsive user interface and theme switching",
      "Contact functionality and resume integration",
      "Smooth animations and Vercel deployment",
    ],
    github: "https://github.com/Shubham-Gade1303/PortfolioApp",
    live: SITE_URL,
  },
];

export const ACADEMIC_PROJECTS: Project[] = [
  {
    slug: "home-price-prediction-system",
    name: "Home Price Prediction System",
    tagline: "Academic web application for residential property price estimates",
    description:
      "A web application to estimate residential property prices from user-provided inputs, built with Java Servlets, JSP and JDBC.",
    context: "Academic project",
    techStack: ["Java Servlets", "JSP", "JDBC", "HTML", "CSS", "Bootstrap", "JavaScript"],
    features: [
      "Residential price estimation from user-provided inputs",
      "MVC architecture",
      "Responsive user interface",
    ],
  },
];

export const ARCHIVED_PROJECTS: Project[] = [
  {
    slug: "shop-management-system",
    name: "Shop Management System",
    tagline: "End-to-end shop management for local tailoring businesses",
    description:
      "A full-stack application for managing tailoring shop customers, measurements and billing in a searchable digital workflow.",
    techStack: ["Java", "Spring Boot", "MySQL", "Thymeleaf", "Spring Security"],
    features: ["Customer management", "Measurement records", "Bill generation", "Role-based authentication", "Admin dashboard"],
  },
  {
    slug: "employee-directory",
    name: "Employee Directory",
    tagline: "Searchable directory with department-level access control",
    description:
      "An internal directory application with search, department filters and CRUD operations backed by a REST API.",
    techStack: ["Java", "Spring Boot", "React", "MySQL"],
    features: ["Employee CRUD operations", "Department filtering", "Search with pagination", "REST API integration"],
  },
  {
    slug: "student-management-system",
    name: "Student Management System",
    tagline: "Academic records and attendance management",
    description:
      "A system for institutions to manage student records, attendance and grades with dashboards for teachers and administrators.",
    techStack: ["Java", "Spring MVC", "Hibernate", "MySQL"],
    features: ["Student record management", "Attendance tracking", "Grade book", "Role-based dashboards"],
  },
  {
    slug: "ecommerce-website",
    name: "E-Commerce Website",
    tagline: "Shopping flow from catalog to checkout",
    description:
      "An e-commerce platform with product catalog, cart and order flow, backed by a Spring Boot REST API and JWT-secured checkout.",
    techStack: ["Java", "Spring Boot", "React", "JWT", "MySQL"],
    features: ["Product catalog and search", "Cart and checkout flow", "JWT authentication", "Order history"],
  },
  {
    slug: "banking-application",
    name: "Banking Application",
    tagline: "Core banking operations with secure transactions",
    description:
      "A simulated banking application for account management, fund transfers and transaction history.",
    techStack: ["Java", "Spring Boot", "Spring Security", "MySQL"],
    features: ["Account management", "Secure fund transfers", "Transaction history", "Input validation and audit logs"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Software Development Intern",
    organization: "CreazeOne Software",
    period: "April 2025 – October 2025",
    location: "Pune, Maharashtra",
    points: [
      "Developed and maintained Java web applications in an Agile/Scrum environment.",
      "Built and consumed REST APIs, integrating frontend and backend applications.",
      "Tested APIs using Postman and performed debugging and unit testing.",
      "Used Git and GitHub for version control.",
    ],
  },
  {
    role: "Freelance Developer",
    points: [
      "Developed custom web applications for clients using Java, Spring Boot, React and Node.js.",
      "Designed REST APIs and database schemas.",
      "Collaborated with clients to understand requirements and deliver applications based on their needs.",
    ],
  },
];

export const CAREER_MILESTONES: CareerMilestone[] = [
  {
    date: "January 2021",
    title: "Started B.Tech",
    organization: "DBATU University",
    description: "Began a B.Tech in Computer Science and Engineering.",
    technologies: ["Computer Science", "Programming"],
  },
  {
    date: "June 2025",
    title: "Completed B.Tech",
    organization: "DBATU University",
    description: "Completed a B.Tech in Computer Science and Engineering.",
    technologies: ["Computer Science and Engineering"],
  },
  {
    date: "April–October 2025",
    title: "Software Development Internship",
    organization: "CreazeOne Software · Pune",
    description:
      "Developed and maintained Java web applications, built and consumed REST APIs, and tested and debugged application flows.",
    technologies: ["Java", "REST APIs", "Postman", "Git", "Agile/Scrum"],
  },
  {
    date: "May–August 2026",
    title: "TailorHouse Development",
    organization: "TailorHouse",
    description:
      "Built a tailoring management application for customer orders, inventory, payment status, and delivery operations.",
    technologies: ["Java", "Spring Boot", "Hibernate", "JPA", "MySQL", "React.js"],
  },
  {
    date: "August–September 2026",
    title: "School ERP Development",
    organization: "School ERP System",
    description:
      "Developed a role-based school management application for student lifecycle and academic administration.",
    technologies: ["Java", "Spring Boot", "Spring Security", "JWT", "JPA", "MySQL", "React.js"],
  },
  {
    date: "August 2026–August 2028",
    title: "Oracle Generative AI Professional Certification",
    organization: "Oracle",
    description:
      "Certification covering Generative AI, agents, prompt engineering, LangChain, and Model Context Protocol.",
    technologies: ["Generative AI", "AI Agents", "Prompt Engineering", "LangChain", "MCP"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "DBATU University",
    period: "January 2021 – June 2025",
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Maharashtra State Board",
    period: "2021",
    score: "88.33%",
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Maharashtra State Board",
    period: "2019",
    score: "79.20%",
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    name: "Oracle Generative AI Professional Certification",
    issuer: "Oracle",
    validity: "August 2026 – August 2028",
    issueDate: "August 2026",
    expiryDate: "August 2028",
    skills: ["Generative AI", "AI Agents", "Prompt Engineering", "LangChain", "Model Context Protocol"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Java Development",
    description: "Clean, maintainable backend logic built on core Java and OOP principles.",
    icon: "Coffee",
  },
  {
    title: "Spring Boot Development",
    description: "Production-ready services with Spring Boot, Spring MVC, and Spring Security.",
    icon: "Cog",
  },
  {
    title: "REST API Development",
    description: "Well-documented, secure REST APIs with JWT authentication.",
    icon: "Plug",
  },
  {
    title: "Frontend Development",
    description: "Responsive interfaces with React, TypeScript, and Tailwind CSS.",
    icon: "MonitorSmartphone",
  },
  {
    title: "Database Design",
    description: "Normalized schemas and efficient queries across MySQL and PostgreSQL.",
    icon: "Database",
  },
  {
    title: "Responsive Websites",
    description: "Interfaces that work cleanly across mobile, tablet, and desktop.",
    icon: "Smartphone",
  },
];

export const HIGHLIGHTS: Highlight[] = [
  {
    label: "Six-month software development internship",
    detail: "CreazeOne Software, Pune · April–October 2025",
  },
  {
    label: "Oracle Generative AI Professional Certification",
    detail: "Valid August 2026–August 2028",
  },
];
