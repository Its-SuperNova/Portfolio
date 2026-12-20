export type LogoSource =
  | { type: "image"; src: string }
  | { type: "icon"; name: IconName; color: string };

export type IconName =
  | "c"
  | "cplusplus"
  | "java"
  | "python"
  | "javascript"
  | "typescript"
  | "html5"
  | "css3"
  | "react"
  | "nextjs"
  | "tailwind"
  | "figma"
  | "framer"
  | "nodejs"
  | "nestjs"
  | "express"
  | "postgresql"
  | "neon"
  | "redis"
  | "mysql"
  | "gemini"
  | "gsap"
  | "framermotion"
  | "lottiefiles"
  | "jest"
  | "vitest"
  | "git"
  | "github"
  | "docker"
  | "postman"
  | "vercel"
  | "claudecode";

export type Technology = {
  name: string;
  logo?: LogoSource;
  emphasis?: boolean;
};

export type ConceptIcon =
  | "dsa"
  | "oop"
  | "dbms"
  | "os"
  | "networks"
  | "system-design";

export type Concept = {
  name: string;
  icon: ConceptIcon;
};

export type IllustrationId =
  | "programming"
  | "frontend"
  | "design"
  | "foundations";

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  technologies: Technology[];
  tags?: string[];
  concepts?: Concept[];
  illustration?: IllustrationId;
  accent?: "programming" | "frontend" | "design" | "ai" | "foundations";
};

export type ToolGroup = {
  id: string;
  title: string;
  tools: Technology[];
};

export const PAGE_INTRO = {
  heading: "Things I build with.",
  description:
    "A collection of technologies, tools and disciplines I use to design digital experiences and build software products.",
} as const;

export const CORE_EXPERTISE: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    description:
      "Building programming foundations and developing solutions using multiple programming languages, with an emphasis on problem-solving and application development.",
    technologies: [
      { name: "C", logo: { type: "image", src: "/icons/skills/program/c.svg" } },
      {
        name: "C++",
        logo: { type: "icon", name: "cplusplus", color: "#00599C" },
      },
      { name: "Java", logo: { type: "icon", name: "java", color: "#E76F00" } },
      {
        name: "Python",
        logo: { type: "image", src: "/icons/skills/program/py.svg" },
      },
      {
        name: "JavaScript",
        logo: { type: "image", src: "/icons/skills/frontend/js.svg" },
      },
      {
        name: "TypeScript",
        logo: { type: "image", src: "/icons/skills/frontend/ts.svg" },
      },
    ],
    illustration: "programming",
    accent: "programming",
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description:
      "Building responsive, interactive web applications and polished user interfaces using modern frontend technologies.",
    technologies: [
      {
        name: "HTML5",
        logo: { type: "image", src: "/icons/skills/frontend/html.svg" },
      },
      {
        name: "CSS3",
        logo: { type: "image", src: "/icons/skills/styles/css.svg" },
      },
      {
        name: "React",
        logo: { type: "image", src: "/icons/skills/frontend/react.svg" },
        emphasis: true,
      },
      {
        name: "Next.js",
        logo: { type: "image", src: "/icons/skills/frontend/nextjs.svg" },
        emphasis: true,
      },
    ],
    illustration: "frontend",
    accent: "frontend",
  },
  {
    id: "uiux-product-design",
    title: "UI/UX & Product Design",
    description:
      "Designing intuitive digital experiences, translating ideas into thoughtful interfaces, prototypes and user-centred products.",
    technologies: [
      { name: "Figma", logo: { type: "image", src: "/icons/skills/figma.svg" } },
      { name: "Framer", logo: { type: "icon", name: "framer", color: "#FFFFFF" } },
    ],
    tags: ["Wireframing", "Prototyping", "UX Design"],
    illustration: "design",
    accent: "design",
  },
  {
    id: "engineering-foundations",
    title: "Engineering Foundations",
    description:
      "Applying computer science fundamentals and software engineering principles to develop efficient, maintainable and scalable solutions.",
    technologies: [],
    concepts: [
      { name: "Data Structures & Algorithms (DSA)", icon: "dsa" },
      { name: "Object-Oriented Programming (OOP)", icon: "oop" },
      { name: "Database Management Systems (DBMS)", icon: "dbms" },
      { name: "Operating Systems", icon: "os" },
      { name: "Computer Networks", icon: "networks" },
      { name: "System Design", icon: "system-design" },
    ],
    illustration: "foundations",
    accent: "foundations",
  },
];

export const TECHNICAL_TOOLKIT: SkillCategory[] = [
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    description:
      "Developing server-side applications, API integrations and modular backend architectures.",
    technologies: [
      {
        name: "Node.js",
        logo: { type: "image", src: "/icons/skills/backend/node.svg" },
      },
      {
        name: "NestJS",
        logo: { type: "icon", name: "nestjs", color: "#E0234E" },
      },
      {
        name: "Express.js",
        logo: { type: "icon", name: "express", color: "#FFFFFF" },
      },
    ],
    tags: ["REST APIs", "Microservices"],
  },
  {
    id: "database-engineering",
    title: "Database Engineering",
    description:
      "Working with relational databases, data management and caching technologies to support application backends.",
    technologies: [
      {
        name: "PostgreSQL",
        logo: { type: "icon", name: "postgresql", color: "#4169E1" },
      },
      { name: "Neon", logo: { type: "icon", name: "neon", color: "#00E599" } },
      { name: "Redis", logo: { type: "icon", name: "redis", color: "#FF4438" } },
      { name: "MySQL", logo: { type: "icon", name: "mysql", color: "#7DD3FC" } },
    ],
  },
  {
    id: "ai-application-engineering",
    title: "AI Application Engineering",
    description:
      "Exploring and building AI-powered applications by integrating large language models and intelligent workflows into software products.",
    technologies: [
      {
        name: "Gemini API",
        logo: { type: "icon", name: "gemini", color: "#C4B5FD" },
      },
    ],
    tags: ["LLM Integration", "RAG", "AI Agents"],
    accent: "ai",
  },
  {
    id: "motion-interaction",
    title: "Motion & Interaction",
    description:
      "Creating expressive web experiences through animation, smooth scrolling, motion design and interactive elements.",
    technologies: [
      { name: "GSAP", logo: { type: "icon", name: "gsap", color: "#88CE02" } },
      {
        name: "Framer Motion",
        logo: { type: "image", src: "/icons/skills/framer-motion.png" },
      },
      { name: "Lenis" },
      {
        name: "LottieFiles",
        logo: { type: "icon", name: "lottiefiles", color: "#00DDB3" },
      },
    ],
  },
  {
    id: "testing-quality",
    title: "Testing & Quality Engineering",
    description:
      "Improving application reliability and maintaining code quality through automated testing and debugging practices.",
    technologies: [
      { name: "Jest", logo: { type: "icon", name: "jest", color: "#C21325" } },
      {
        name: "Vitest",
        logo: { type: "icon", name: "vitest", color: "#6E9F18" },
      },
    ],
    tags: ["Testing", "Debugging", "Code Quality"],
  },
];

export const DEVELOPER_TOOLS = {
  title: "Developer Tools & Workflow",
  description:
    "Tools and platforms used throughout the development, collaboration, testing and deployment workflow.",
  groups: [
    {
      id: "version-control",
      title: "Version control & collaboration",
      tools: [
        { name: "Git", logo: { type: "image", src: "/icons/skills/git.svg" } },
        {
          name: "GitHub",
          logo: { type: "image", src: "/icons/skills/github.svg" },
        },
      ],
    },
    {
      id: "infrastructure",
      title: "Developer infrastructure & deployment",
      tools: [
        {
          name: "Docker",
          logo: { type: "image", src: "/icons/skills/docker.svg" },
        },
        {
          name: "Vercel",
          logo: { type: "icon", name: "vercel", color: "#FFFFFF" },
        },
      ],
    },
    {
      id: "api-tools",
      title: "API development & testing",
      tools: [
        {
          name: "Postman",
          logo: { type: "icon", name: "postman", color: "#FF6C37" },
        },
      ],
    },
    {
      id: "ai-assisted",
      title: "AI-assisted development",
      tools: [
        {
          name: "Claude Code",
          logo: { type: "icon", name: "claudecode", color: "#D97757" },
        },
      ],
    },
  ] satisfies ToolGroup[],
} as const;
