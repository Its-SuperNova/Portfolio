export interface JourneyEntry {
  title: string;
  description: string;
  company?: string;
  logo?: string;
  period?: string;
  workMode?: string;
  image?: { src: string; alt: string };
}

export interface JourneyYear {
  year: string;
  category: string;
  entries: JourneyEntry[];
}

export const journey: JourneyYear[] = [
  {
    year: "2022",
    category: "The Beginning",
    entries: [
      {
        title: "Started My Engineering Journey",
        description:
          "Began my B.E. in Computer Science and Engineering, exploring programming, technology and problem-solving. This was where my curiosity about building things with technology started taking shape.",
      },
    ],
  },
  {
    year: "2023",
    category: "Exploration",
    entries: [
      {
        title: "Building My Technical Foundation",
        description:
          "Started experimenting with programming, learning different technologies and developing an interest in creating digital products. Gradually strengthened my understanding of software development and problem-solving.",
      },
    ],
  },
  {
    year: "2024",
    category: "Design Meets Development",
    entries: [
      {
        title: "Discovered UI/UX Design",
        description:
          "Started exploring the creative side of technology, learning interface design, Figma, frontend development and visual storytelling. Discovered how design and development can come together to create meaningful digital experiences.",
      },
    ],
  },
  {
    year: "2025",
    category: "First Professional Experience",
    entries: [
      {
        title: "UI/UX Designer Intern",
        period: "February 2025 – May 2025",
        workMode: "Remote",
        description:
          "Started my professional journey as a UI/UX Designer Intern, gaining practical experience in interface design, visual communication and understanding user-centered digital experiences.",
      },
      {
        title: "Software Engineer",
        company: "ChenAi",
        period: "September 2025 – March 2026",
        workMode: "Hybrid",
        description:
          "Stepped into a full-time Software Engineer role, gaining professional experience and working across web design, development and communication. This experience helped me understand real-world product workflows and professional collaboration.",
      },
    ],
  },
  {
    year: "2026",
    category: "A New Chapter",
    entries: [
      {
        title: "Marketing Director",
        company: "LearnLogicify Technologies LLP",
        period: "March 2026 – Present",
        workMode: "On-site, Coimbatore",
        description:
          "Joined LearnLogicify Technologies LLP as Marketing Director, taking on responsibilities across marketing, technical training and creative initiatives. This role gave me opportunities to work with students, communicate technical concepts, mentor learners and explore leadership.",
      },
      {
        title: "Exploring Entrepreneurship",
        description:
          "Started exploring SaaS entrepreneurship and working on Driplingua, a platform combining school management workflows with course creation. Continuing to build digital experiences, work with clients and develop my independent career.",
        image: {
          src: "/images/project/Driplingua-Branding.png",
          alt: "Driplingua brand identity: white Driplingua wordmark on a blue gradient",
        },
      },
    ],
  },
];
