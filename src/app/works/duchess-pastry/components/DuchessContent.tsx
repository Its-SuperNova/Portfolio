"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { IoChevronBack } from "react-icons/io5";
import RoundButton from "@/components/buttons/roundButton";
import SectionedPage, {
  Paragraph,
  type PageSectionGroup,
} from "@/components/SectionedPage";
import { EngineeringHighlights, TechCategories } from "./TechStack";
import VideoBanner from "../../components/VideoBanner";
import ReviewVideo from "../../components/ReviewVideo";
import PhoneShowcase from "../../components/PhoneShowcase";
import IPhoneFrame from "../../components/IPhoneFrame";
import { projects } from "../../data/projects";
import {
  duchessPastry,
  type CaseStudyScreen,
} from "../../data/duchess-pastry";

const PRIMARY_RED = "#AC0302";

const project = projects.find((p) => p.url === "duchess-pastry")!;

const {
  overview,
  challenge,
  solution,
  feedback,
  designProcess,
  storefront,
  development,
} = duchessPastry;

const Headline = ({ children }: { children: React.ReactNode }) => (
  <h3 className="max-w-[680px] text-[28px] leading-[1.25] text-black md:text-[40px]">
    {children}
  </h3>
);

const Label = ({ children }: { children: React.ReactNode }) => (
  <h4 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-black/40">
    {children}
  </h4>
);

const Paragraphs = ({ items }: { items: string[] }) => (
  <div className="flex flex-col gap-6">
    {items.map((text) => (
      <Paragraph key={text}>{text}</Paragraph>
    ))}
  </div>
);

const LinedList = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-4">
    {items.map((item) => (
      <li
        key={item}
        className="border-b border-black/10 pb-4 text-[17px] text-black/70 md:text-[19px]"
      >
        {item}
      </li>
    ))}
  </ul>
);

const SplitScreen = ({ screen }: { screen: CaseStudyScreen }) => (
  <article className="grid gap-6 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] sm:gap-10">
    <PhoneShowcase
      title={`Duchess Pastry ${screen.heading ?? screen.title} video`}
      videoSrc={screen.video}
      background={screen.image}
    />
    <div className="flex flex-col justify-start gap-2">
      <h4 className="text-[18px] text-black md:text-[20px]">
        {screen.heading ?? screen.title}
      </h4>
      <p className="text-[17px] leading-[1.3] text-black/50 md:text-[19px]">
        {screen.description}
      </p>
    </div>
  </article>
);

const LivePreviewButton = ({ href }: { href: string }) => (
  <RoundButton
    className="h-10 w-fit border-none hover:bg-black group transition-all duration-500 hover:duration-200"
    backgroundColor="blue"
    style={{
      backgroundColor: "white",
      border: "none",
      color: "#5454fe",
    }}
  >
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 text-sm z-10 h-fill w-fill group-hover:text-white transition-all duration-500 group-hover:duration-300"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" y1="14" x2="21" y2="3"></line>
      </svg>
      Live Preview
    </a>
  </RoundButton>
);

const SitePreview = () => (
  <div className="relative aspect-[16/9] overflow-hidden rounded-[24px]">
    {project.bannerVideo ? (
      <VideoBanner
        src={project.bannerVideo}
        title={project.title}
        logo={project.logo}
        logoSizes="(max-width: 1200px) 60vw, 720px"
        eager
      />
    ) : (
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 1200px) 100vw, 800px"
        className="object-cover"
      />
    )}
  </div>
);

const ClientFeedback = () => {
  const cardRef = useRef<HTMLElement>(null);
  const [videoHeight, setVideoHeight] = useState<number | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const desktop = window.matchMedia("(min-width: 1280px)");
    const update = () =>
      setVideoHeight(
        desktop.matches ? card.getBoundingClientRect().height : null,
      );

    const observer = new ResizeObserver(update);
    observer.observe(card);
    desktop.addEventListener("change", update);
    update();
    return () => {
      observer.disconnect();
      desktop.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
      <figure
        ref={cardRef}
        className="flex flex-1 flex-col justify-between gap-10 rounded-2xl bg-white p-6 md:p-8"
      >
        <div className="flex flex-col gap-5">
          <svg
            viewBox="0 0 32 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-6 w-8 text-black"
          >
            <path d="M0 24V14.4C0 6.4 4.3 1.6 12.8 0l1.6 3.2C9.6 4.5 7.2 7.2 7 11.2h6.2V24H0Zm17.6 0V14.4c0-8 4.3-12.8 12.8-14.4L32 3.2c-4.8 1.3-7.2 4-7.4 8h6.2V24H17.6Z" />
          </svg>
          <blockquote className="text-[20px] leading-[1.35] tracking-[-0.01em] text-black md:text-[24px] xl:text-[20px]">
            {feedback.quote}
          </blockquote>
        </div>
        <figcaption className="flex flex-col gap-1">
          <span className="text-[17px] text-black md:text-[19px]">
            {feedback.clientName}
          </span>
          <span className="text-[13px] text-black/50">
            {feedback.clientRole}, {feedback.business}
          </span>
        </figcaption>
      </figure>
      {project.previewVideo && (
        <div
          className="mx-auto flex w-full max-w-[280px] shrink-0 justify-center xl:mx-0 xl:h-[427px] xl:w-auto xl:max-w-none"
          style={videoHeight ? { height: videoHeight } : undefined}
        >
          <ReviewVideo
            src={project.previewVideo}
            title={`${feedback.business} client review video`}
            className="w-full max-w-[280px] xl:h-full xl:w-auto xl:max-w-none"
          />
        </div>
      )}
    </div>
  );
};

const GROUPS: PageSectionGroup[] = [
  {
    heading: "The Story",
    sections: [
      {
        id: "overview",
        label: "Overview",
        eyebrow: "01 · Project Overview",
        content: (
          <>
            <Headline>{overview.title}</Headline>
            <Paragraphs items={overview.paragraphs} />
          </>
        ),
      },
      {
        id: "challenge",
        label: "Challenge",
        eyebrow: "02 · The Challenge",
        content: (
          <>
            <Headline>{challenge.title}</Headline>
            <Paragraphs items={challenge.paragraphs} />
            <div className="mt-4 flex flex-col gap-5">
              <Label>Key Challenges</Label>
              <LinedList items={challenge.keyChallenges} />
            </div>
          </>
        ),
      },
      {
        id: "solution",
        label: "Solution",
        eyebrow: "03 · The Solution",
        content: (
          <>
            <Headline>{solution.title}</Headline>
            <Paragraphs items={solution.paragraphs} />
            <div className="mt-4 flex flex-col gap-6">
              <Label>Key Features Delivered</Label>
              <div className="grid gap-4 sm:grid-cols-2">
                {solution.features.map((group) => (
                  <article
                    key={group.title}
                    className="flex flex-col gap-4 rounded-2xl bg-white p-6 md:p-8"
                  >
                    <h4 className="text-[22px] text-black md:text-[26px]">
                      {group.title}
                    </h4>
                    <p className="text-[16px] leading-[1.7] text-black/70 md:text-[17px]">
                      {group.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </>
        ),
      },
      {
        id: "client-feedback",
        label: "Client Feedback",
        eyebrow: "04 · Client Feedback",
        content: (
          <>
            <Headline>{feedback.title}</Headline>
            <ClientFeedback />
          </>
        ),
      },
    ],
  },
  {
    heading: "The Build",
    sections: [
      {
        id: "design-process",
        label: "Design Process",
        eyebrow: "05 · The Design Process",
        content: (
          <>
            <Headline>{designProcess.title}</Headline>
            <Paragraph>{designProcess.intro}</Paragraph>
            <ol className="mt-4 flex flex-col gap-4">
              {designProcess.stages.map((stage, index) => (
                <li
                  key={stage}
                  className="flex items-baseline gap-6 border-b border-black/10 pb-4"
                >
                  <span
                    className="w-6 shrink-0 text-[13px] font-semibold tracking-[0.14em]"
                    style={{ color: PRIMARY_RED }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[17px] text-black/70 md:text-[19px]">
                    {stage}
                  </span>
                </li>
              ))}
            </ol>
          </>
        ),
      },
      {
        id: "storefront",
        label: "Storefront",
        eyebrow: "06 · Customer Storefront",
        content: (
          <>
            <Headline>{storefront.title}</Headline>
            <Paragraph>{storefront.intro}</Paragraph>
            {storefront.screens.map((screen) => (
              <div key={screen.id} className="mt-4">
                <SplitScreen screen={screen} />
              </div>
            ))}
            <div className="mt-16 flex flex-col gap-8">
              <h4 className="text-[18px] text-black md:text-[20px]">
                {storefront.gallery.title}
              </h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
                {storefront.gallery.screens.map((screen, index) => (
                  <li key={index} className="flex justify-center">
                    <IPhoneFrame
                      videoSrc={screen.video}
                      imageSrc={screen.image}
                      title={screen.label ?? `Duchess Pastry screen ${index + 1}`}
                      sizes="(max-width: 640px) 45vw, 200px"
                      videoWidth={360}
                      className="w-full"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </>
        ),
      },
      {
        id: "development",
        label: "Development",
        eyebrow: "07 · Development",
        content: (
          <>
            <Headline>{development.title}</Headline>
            <Paragraph>{development.intro}</Paragraph>
            <div className="mt-4 flex flex-col gap-5">
              <Label>Technologies &amp; Tools</Label>
              <TechCategories stack={development.stack} />
            </div>
            <div className="mt-16 flex flex-col gap-5">
              <Headline>{development.engineeringHighlights.title}</Headline>
              <Label>{development.engineeringHighlights.subtitle}</Label>
              <EngineeringHighlights
                items={development.engineeringHighlights.items}
              />
            </div>
          </>
        ),
      },
    ],
  },
];

const ProjectHeader = () => {
  const router = useRouter();

  return (
    <header className="mb-24 flex flex-col gap-8 md:mb-32 lg:-mr-[18px] min-[1200px]:-mr-[calc((100vw-1200px)/2+18px)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <RoundButton
          onClick={() => router.push("/works")}
          className="h-10 w-fit border-none group transition-all duration-500 hover:duration-200"
          backgroundColor="black"
          style={{
            backgroundColor: "#E4E6EF",
            border: "none",
            color: "black",
          }}
        >
          <span className="relative z-10 flex items-center gap-1.5 text-sm transition-all duration-500 group-hover:text-white group-hover:duration-300">
            <IoChevronBack aria-hidden="true" /> Back to Projects
          </span>
        </RoundButton>
        {project.livePreview && <LivePreviewButton href={project.livePreview} />}
      </div>
      <div className="flex flex-col gap-6">
        <h1 className="text-[40px] leading-[1.1] text-black md:text-[64px]">
          {project.title}
        </h1>
        <Paragraph>{project.description}</Paragraph>
      </div>
      <SitePreview />
    </header>
  );
};

const DuchessContent = () => (
  <SectionedPage
    groups={GROUPS}
    navLabel="Duchess Pastry case study sections"
    accentColor={PRIMARY_RED}
    header={<ProjectHeader />}
  />
);

export default DuchessContent;
