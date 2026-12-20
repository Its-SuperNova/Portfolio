import { ownerSource, source, verified } from "./helpers";
import type { ProfileKnowledge } from "./schema/profile";

const legacyFile = source(
  "knowledge.ts",
  "src/lib/ashwin-llm/knowledge/adapters/legacy-knowledge.ts",
  "Historical profile copy previously stored in knowledge.ts",
);
const footerFile = source("footer", "src/components/Footer/index.tsx");

/**
 * Canonical public profile.
 * The live Gemini prompt reads this through the public chatbot adapter.
 */
export const profile: ProfileKnowledge = {
  id: "profile",
  name: verified("Ashwin Chandrasekar", [legacyFile]),
  nickname: verified("Ashhhh", [legacyFile]),
  publicRole: verified("Creative Developer & Designer", [legacyFile]),
  location: verified("Coimbatore, India", [legacyFile]),
  timezone: verified("India Standard Time (IST, UTC+5:30)", [legacyFile]),
  status: verified(
    "B.E. Computer Science and Engineering graduate (2026) from KIT — Kalaignar Karunanidhi Institute of Technology. Not a current student. Not currently employed at LearnLogicify Technologies LLP.",
    [ownerSource],
  ),
  tagline: verified("From the first sketch to the final line of code, I bring ideas to life.", [legacyFile]),
  bio: verified(
    [
      "Ashwin is a creative developer and designer who works across the whole journey of a product — from early sketches and UI/UX design to the final, polished frontend code.",
      "He is driven by curiosity and a love for design, and cares a lot about smooth animations, micro-interactions, clean typography and responsive layouts.",
      "He describes his approach as the blend of designing and developing: designing interfaces with intent, then building them with modern web technology so the final product feels as good as it looks.",
    ],
    [legacyFile],
  ),
  contact: {
    email: verified("its.ashwin.23@gmail.com", [legacyFile]),
    phone: verified("(+91) 8248669086", [legacyFile]),
    responseTime: verified("Usually replies to email within 24 hours.", [legacyFile]),
  },
  links: [
    { label: "Portfolio", href: "https://ashhhh-portfolio.vercel.app", kind: "portfolio", visibility: "public" },
    { label: "Contact", href: "https://ashhhh-portfolio.vercel.app/contact", kind: "portfolio", visibility: "public" },
    { label: "GitHub", href: "https://github.com/Its-SuperNova", kind: "github", visibility: "public" },
    { label: "LinkedIn", href: "https://linkedin.com/in/ashwin-chandrasekar", kind: "social", visibility: "public" },
    { label: "Twitter", href: "https://twitter.com/ashwin_chandrasekar", kind: "social", visibility: "public" },
    { label: "Behance", href: "https://www.behance.net/ashhhh", kind: "social", visibility: "public" },
    { label: "Dribbble", href: "https://dribbble.com/ashhhh", kind: "social", visibility: "public" },
    { label: "Figma", href: "https://www.figma.com/@ashhhh", kind: "social", visibility: "public" },
    { label: "Instagram", href: "https://instagram.com/ashhhh", kind: "social", visibility: "public" },
  ],
  availability: verified(
    "Open to freelance opportunities and full-time employment opportunities. Specific dates, capacity and start times aren't listed — the visitor should email Ashwin to check.",
    [ownerSource, footerFile],
  ),
  services: verified(
    [
      "Web development — modern, responsive websites and web apps",
      "UI/UX design — interfaces, user journeys and prototypes in Figma",
      "Frontend development — React / Next.js builds with polished animation and interaction",
      "Creative solutions — motion, micro-interactions and distinctive visual ideas",
    ],
    [legacyFile],
  ),
};
