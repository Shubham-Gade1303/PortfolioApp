import type { ResumeData } from "@/types/resume";

export const resumeData: ResumeData = {
  name: "Shubham Gade",
  designation: "Java Full Stack Developer",
  profileImage: "/profile.png",
  contact: {
    location: "Pune, Maharashtra, India",
    phone: "+91 8605931438",
    email: "shubhampgade2003@gmail.com",
    github: "https://github.com/Shubham-Gade1303",
    linkedin: "https://linkedin.com/in/shubham-gade-a79905256",
    portfolio: "https://portfolio-app-gadeshubhams-projects.vercel.app",
    leetcode: "https://leetcode.com/u/evofox13",
  },
  summary:
    "Java Full Stack Developer with hands-on experience in Spring Boot, Hibernate and React.js. Completed a six-month Java development internship and built and deployed full-stack applications with JWT authentication, role-based access control and REST APIs. Strong foundation in object-oriented programming, data structures, algorithms and clean layered architecture.",
  skillCategories: [
    {
      name: "Programming Languages",
      skills: ["Java (Java 8)", "SQL", "JavaScript", "TypeScript", "Python", "C"],
    },
    {
      name: "Backend Development",
      skills: [
        "Spring Boot",
        "Spring Security",
        "JWT",
        "Hibernate",
        "JPA",
        "REST APIs",
        "MVC",
        "Servlets",
        "JSP",
      ],
    },
    {
      name: "Frontend Development",
      skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    { name: "Databases", skills: ["MySQL", "PL/SQL"] },
    {
      name: "Tools and Cloud",
      skills: [
        "Git",
        "GitHub",
        "Maven",
        "Postman",
        "IntelliJ IDEA",
        "AWS",
        "Microsoft Azure",
      ],
    },
    {
      name: "Core Concepts",
      skills: [
        "Object-Oriented Programming",
        "Data Structures and Algorithms",
        "Agile and Scrum",
        "RAG",
        "LLM Integration",
      ],
    },
  ],
  experience: [
    {
      role: "Software Development Intern",
      organization: "CreazeOne Software, Pune",
      duration: "April 2025 - October 2025",
      responsibilities: [
        "Developed and maintained Java-based web applications within an Agile/Scrum team.",
        "Implemented new features and resolved application bugs.",
        "Built and consumed REST APIs connecting frontend and backend applications.",
        "Tested API endpoints using Postman.",
        "Improved code quality through unit testing and debugging.",
        "Used Git and GitHub for version control.",
      ],
    },
    {
      role: "Freelance Developer",
      responsibilities: [
        "Built custom web applications for clients using Java, Spring Boot, React and Node.js.",
        "Designed REST APIs and database schemas.",
        "Collaborated with clients to understand requirements and deliver projects on time.",
      ],
    },
  ],
  projects: [
    {
      name: "School ERP System",
      duration: "August 2026 - September 2026",
      technologies: [
        "Java",
        "Spring Boot",
        "Spring Security",
        "JWT",
        "Hibernate",
        "JPA",
        "MySQL",
        "React.js",
      ],
      achievements: [
        "Developed a role-based School ERP application for student admission, enrollment, attendance, marks, promotion and exit processes.",
        "Designed 25+ MySQL database tables and developed 60+ REST API endpoints.",
        "Implemented layered architecture using Controller, Service, Repository, Entity and DTO.",
        "Implemented JWT authentication and role-based authorization for Admin, Principal and Teacher.",
        "Added input validation and exception handling, and integrated React dashboards with backend APIs.",
      ],
      statistics: [
        { label: "REST APIs", value: "60+" },
        { label: "Database tables", value: "25+" },
      ],
      links: [
        {
          label: "Backend repository",
          url: "https://github.com/Shubham-Gade1303/school-erp-backend",
        },
        {
          label: "Frontend repository",
          url: "https://github.com/Shubham-Gade1303/school-erp-frontend",
        },
      ],
    },
    {
      name: "TailorHouse",
      context: "Tailor Management System",
      duration: "May 2026 - August 2026",
      technologies: ["Java", "Spring Boot", "Hibernate", "JPA", "MySQL", "React.js"],
      achievements: [
        "Built order tracking and management, payment status management, delivery notifications and a customer dashboard.",
        "Developed inventory management and CRUD APIs with validation, and tested APIs using Postman.",
        "Deployed the backend on Railway and frontend on Vercel, with GitHub CI/CD integration.",
      ],
    },
    {
      name: "Enterprise RAG System",
      context: "HackerEarth x Tata Steel",
      technologies: ["Java", "Spring Boot", "JWT", "RBAC", "Anthropic API"],
      achievements: [
        "Developed a backend for a RAG-based enterprise knowledge system.",
        "Integrated the Anthropic API, JWT authentication and role-based access control.",
      ],
    },
    {
      name: "Route Suggestion System",
      context: "Build and Grow AI Hackathon 2.0",
      technologies: ["Java", "Data Structures", "Graph Algorithms"],
      achievements: [
        "Implemented Dijkstra's algorithm using weighted graphs with distance and traffic weights to calculate optimal routes.",
      ],
    },
    {
      name: "Personal Portfolio Website",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      achievements: [
        "Built a responsive portfolio website with Framer Motion animations.",
        "Deployed on Vercel with continuous deployment using GitHub.",
      ],
      links: [
        {
          label: "Live portfolio",
          url: "https://portfolio-app-gadeshubhams-projects.vercel.app",
        },
      ],
    },
  ],
  education: [
    {
      qualification: "B.Tech — Computer Science and Engineering",
      institution: "DBATU University",
      period: "January 2021 - June 2025",
      result: "CGPA: 7.00",
    },
    {
      qualification: "Higher Secondary Certificate (HSC)",
      institution: "Maharashtra State Board",
      period: "2021",
      result: "88.33%",
    },
    {
      qualification: "Secondary School Certificate (SSC)",
      institution: "Maharashtra State Board",
      period: "2019",
      result: "79.20%",
    },
  ],
  certification: {
    name: "Oracle Generative AI Professional Certification",
    validity: "August 2026 to August 2028",
    skills: [
      "Generative AI",
      "AI Agents",
      "Prompt Engineering",
      "LangChain",
      "Model Context Protocol (MCP)",
    ],
  },
};
