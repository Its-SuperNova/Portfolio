"use client";

import React from "react";
import Image from "next/image";
import { Caveat } from "next/font/google";
import SectionedPage, {
  Chips,
  Paragraph,
  type PageSectionGroup,
} from "@/components/SectionedPage";
import { knowledge } from "@/lib/ashwin-llm/knowledge";
import JourneyTimeline from "./JourneyTimeline";
import { journey } from "../data/journey";

const caveat = Caveat({ subsets: ["latin"], weight: ["500"] });

const PRIMARY_RED = "#AC0302";

const SkillGroup = ({ title, items }: { title: string; items: string[] }) => (
  <div className="flex flex-col gap-3">
    <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-black/40">
      {title}
    </h3>
    <Chips items={items} />
  </div>
);

const NoticePin = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 36 36"
    aria-hidden
    className={className}
    style={{ filter: "drop-shadow(2px 4px 3px rgba(0,0,0,0.3))" }}
  >
    <circle cx="18" cy="18" r="13" fill="#7a0201" />
    <circle cx="18" cy="16.5" r="12" fill={PRIMARY_RED} />
    <circle cx="18" cy="16.5" r="7" fill="#c41a19" />
    <ellipse
      cx="13.5"
      cy="11.5"
      rx="4"
      ry="2.6"
      fill="#fff"
      opacity="0.55"
      transform="rotate(-35 13.5 11.5)"
    />
  </svg>
);

const Polaroid = ({
  src,
  alt,
  note,
}: {
  src: string;
  alt: string;
  note: string;
}) => (
  <figure className="relative mx-auto w-[240px] shrink-0 rotate-[4deg] bg-white p-3 pb-0 shadow-[0_10px_30px_rgba(0,0,0,0.12),0_2px_6px_rgba(0,0,0,0.08)] ring-1 ring-black/5 transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.03] motion-reduce:transition-none md:mx-0 md:w-[220px] lg:w-[240px]">
    <NoticePin className="absolute -top-4 left-1/2 z-10 h-9 w-9 -translate-x-1/2 -rotate-[8deg]" />
    <div className="relative aspect-square overflow-hidden bg-neutral-100">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="240px"
        className="object-cover object-left"
      />
    </div>
    <figcaption
      className={`${caveat.className} py-3 text-center text-[24px] leading-none text-black/80`}
    >
      {note}
    </figcaption>
  </figure>
);

const { profile, contact, skills, experience, services } = knowledge;

const GROUPS: PageSectionGroup[] = [
  {
    heading: "About",
    sections: [
      {
        id: "introduction",
        label: "Introduction",
        content: (
          <>
            <p className="text-[28px] leading-[1.25] text-black md:text-[40px]">
              {profile.tagline}
            </p>
            <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-12">
              <div className="flex flex-1 flex-col gap-6">
                <Paragraph>
                  I&apos;m a creative developer and designer who works across
                  the whole journey of a product, from early sketches and UI/UX
                  design to the final, polished frontend code.
                </Paragraph>
                <Paragraph>
                  I&apos;m driven by curiosity and a love for design, and I care
                  a lot about smooth animations, micro-interactions, clean
                  typography and responsive layouts.
                </Paragraph>
              </div>
              <Polaroid
                src="/images/about/me-working.png"
                alt="Ashwin at his desk giving a thumbs up, with code on his monitor"
                note="@Workinnn.."
              />
            </div>
          </>
        ),
      },
      {
        id: "journey",
        label: "Journey",
        content: (
          <>
            <p className="mb-10 max-w-[640px] text-[28px] leading-[1.25] text-black md:mb-16 md:text-[40px]">
              From a curious CS student to designing, building and leading.
            </p>
            <JourneyTimeline items={journey} />
          </>
        ),
      },
      {
        id: "experience",
        label: "Experience",
        content: (
          <div className="flex flex-col gap-8">
            {experience.map((item) => (
              <article
                key={item.company}
                className="flex flex-col gap-3 border-l-2 pl-6"
                style={{ borderColor: PRIMARY_RED }}
              >
                <h3 className="text-[22px] text-black md:text-[26px]">
                  {item.role}
                </h3>
                <p className="text-[15px] uppercase tracking-[0.1em] text-black/40">
                  {item.company}
                </p>
                <Paragraph>{item.summary}</Paragraph>
              </article>
            ))}
          </div>
        ),
      },
    ],
  },
  {
    heading: "Skills",
    sections: [
      {
        id: "design",
        label: "Design",
        content: (
          <>
            <Paragraph>
              I design interfaces with intent: clear user journeys, considered
              typography and layouts that respond well on every screen. Most
              of my design work happens in Figma, from early wireframes to
              interactive prototypes.
            </Paragraph>
            <SkillGroup title="Design" items={skills.design} />
          </>
        ),
      },
      {
        id: "development",
        label: "Development",
        content: (
          <>
            <Paragraph>
              On the build side I work mostly in React and Next.js, with a lot
              of attention on motion and micro-interactions so the final
              product feels as good as it looks.
            </Paragraph>
            <SkillGroup title="Frontend" items={skills.frontend} />
            <SkillGroup title="Styling" items={skills.styling} />
            <SkillGroup title="Animation" items={skills.animation} />
            <SkillGroup title="Backend" items={skills.backend} />
            <SkillGroup title="Databases" items={skills.databases} />
          </>
        ),
      },
      {
        id: "tools",
        label: "Tools",
        content: (
          <>
            <Paragraph>
              The tools and platforms I use to ship, collaborate and deploy.
            </Paragraph>
            <SkillGroup title="Tools & Cloud" items={skills.toolsAndCloud} />
            <SkillGroup title="Mobile" items={skills.mobile} />
            <SkillGroup title="Languages" items={skills.languages} />
          </>
        ),
      },
    ],
  },
  {
    heading: "More",
    sections: [
      {
        id: "interests",
        label: "Interests",
        content: (
          <>
            <Paragraph>
              What I enjoy working on most: smooth animations,
              micro-interactions, clean typography and responsive layouts.
            </Paragraph>
            <ul className="flex flex-col gap-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="border-b border-black/10 pb-4 text-[17px] text-black/70 md:text-[19px]"
                >
                  {service}
                </li>
              ))}
            </ul>
          </>
        ),
      },
      {
        id: "contact",
        label: "Contact",
        content: (
          <>
            <Paragraph>
              I&apos;m open to freelance work, collaborations and remote
              projects. Drop me an email and I usually reply within 24 hours.
            </Paragraph>
            <dl className="grid gap-6 sm:grid-cols-2">
              {[
                { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
                { label: "Phone", value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, "")}` },
                { label: "GitHub", value: "Its-SuperNova", href: contact.github },
                { label: "LinkedIn", value: "ashwin-chandrasekar", href: contact.linkedin },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.14em] text-black/40">
                    {item.label}
                  </dt>
                  <dd>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="text-[17px] text-black underline-offset-4 hover:underline md:text-[19px]"
                    >
                      {item.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </>
        ),
      },
    ],
  },
];

const AboutContent = () => (
  <SectionedPage
    groups={GROUPS}
    navLabel="About sections"
    accentColor={PRIMARY_RED}
  />
);

export default AboutContent;
