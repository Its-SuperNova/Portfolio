import { caseStudies } from "@/app/works/data/case-studies";
import { projects } from "@/app/works/data/projects";

/**
 * Everything Ashwin LLM is allowed to state as fact about Ashwin.
 *
 * Edit this file to update the bot. Anything not written here (or in the works data it pulls
 * from) is treated as unknown, and the bot will say it doesn't know rather than guess.
 * Projects and case studies are read from `src/app/works/data/`, so new work shows up
 * automatically.
 */
export const knowledge = {
  profile: {
    name: "Ashwin Chandrasekar",
    nickname: "Ashhhh",
    role: "Creative Developer & Designer",
    location: "Coimbatore, India",
    timezone: "India Standard Time (IST, UTC+5:30)",
    status: "Student — always learning and exploring new tools and ideas.",
    tagline: "From the first sketch to the final line of code, I bring ideas to life.",
    bio: [
      "Ashwin is a creative developer and designer who works across the whole journey of a product — from early sketches and UI/UX design to the final, polished frontend code.",
      "He is driven by curiosity and a love for design, and cares a lot about smooth animations, micro-interactions, clean typography and responsive layouts.",
      "He describes his approach as the blend of designing and developing: designing interfaces with intent, then building them with modern web technology so the final product feels as good as it looks.",
      "His footer calls him \"your friendly chaos creator\".",
    ],
  },

  contact: {
    email: "its.ashwin.23@gmail.com",
    phone: "(+91) 8248669086",
    responseTime: "Usually replies to email within 24 hours.",
    portfolio: "https://ashhhh-portfolio.vercel.app",
    contactPage: "https://ashhhh-portfolio.vercel.app/contact",
    github: "https://github.com/Its-SuperNova",
    linkedin: "https://linkedin.com/in/ashwin-chandrasekar",
    twitter: "https://twitter.com/ashwin_chandrasekar",
  },

  availability:
    "Open to freelance work, collaborations and remote projects. Specific dates, capacity and start times aren't listed — the visitor should email Ashwin to check.",

  services: [
    "Web development — modern, responsive websites and web apps",
    "UI/UX design — interfaces, user journeys and prototypes in Figma",
    "Frontend development — React / Next.js builds with polished animation and interaction",
    "Creative solutions — motion, micro-interactions and distinctive visual ideas",
  ],

  skills: {
    frontend: ["HTML", "JavaScript", "TypeScript", "React", "Redux", "Next.js"],
    styling: ["CSS", "Tailwind CSS", "Sass", "Bootstrap", "Material UI"],
    animation: ["Framer Motion", "GSAP", "Lottie", "Lenis (smooth scroll)"],
    design: ["Figma", "Adobe Creative Suite", "UI/UX design", "UX research", "Prototyping"],
    backend: ["Node.js", "Express", "Django", "Ruby on Rails"],
    databases: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
    mobile: ["React Native"],
    languages: ["C", "C++", "Python"],
    toolsAndCloud: ["Git", "GitHub", "GitLab", "Docker", "AWS", "Azure", "Vercel"],
    fundamentals: ["Data structures & algorithms", "OOP", "Operating systems", "Computer networks", "System design"],
    softSkills: ["Communication", "Leadership", "Problem solving", "Time management"],
  },

  experience: [
    {
      role: "Frontend Development Intern",
      company: "LearnLogicify Technologies",
      summary:
        "Took ownership of building the company's official website and LMS frontend from scratch (Home, About, Team, Courses, Contact and more), including a courses section with 50+ courses, filtering and dynamic routes. Built with Next.js, React, Tailwind CSS, Framer Motion, GSAP and Lenis. Live at https://learnlogicify.com.",
    },
  ],

  projects: projects.map((project) => ({
    title: project.title,
    type: project.freelance ? `${project.category} (client/internship work)` : `${project.category} (personal project)`,
    description: project.description,
    whyBuilt: project.whyIBuiltThis?.description,
    learned: project.whatILearned?.map((item) => item.title),
    technologies: project.technologies ?? project.tags,
    caseStudyPage: `https://ashhhh-portfolio.vercel.app${project.link}`,
    livePreview: project.livePreview,
    sourceCode: project.sourceCode,
  })),

  caseStudies: caseStudies.map((study) => ({
    title: study.title,
    focus: study.tags,
    page: `https://ashhhh-portfolio.vercel.app/works/${study.url}`,
  })),

  /** Topics the bot must not make up answers for. */
  unknowns: [
    "Pricing, rates or quotes",
    "Exact availability dates or current workload",
    "University, degree, graduation year or grades",
    "Years of professional experience beyond what's listed",
    "Employers, clients or projects not listed here",
    "Age, family, relationships, home address or other private details",
    "Personal opinions, hobbies or preferences not stated here",
  ],
};
