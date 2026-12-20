import React from 'react'
import { LaptopIcon } from '@solar-icons/react/linear/laptop';
import { CaseIcon } from '@solar-icons/react/linear/case';
import { SquareAcademicCapIcon } from '@solar-icons/react/linear/square-academic-cap';
import { GlobalIcon } from '@solar-icons/react/linear/global';
import { LetterIcon } from '@solar-icons/react/linear/letter';
import { MapPointIcon } from '@solar-icons/react/linear/map-point';
import { HistoryIcon } from '@solar-icons/react/linear/history';
import styles from './style.module.scss';

const PORTFOLIO_URL = "https://ashhhh-portfolio.vercel.app";
const EMAIL = "its.ashwin.23@gmail.com";
const MAX_CARDS = 2;

const TIMELINE = [
  { role: "Freelance", company: null, dates: "June 2024 – onward", note: null },
  { role: "UI/UX Design Intern", company: "Recrivio", dates: "Feb 2025 – May 2025", note: null },
  { role: "Software Developer & AI Engineer Intern", company: "Chen AI", dates: "Aug 2025 – Feb 2026", note: "Hybrid" },
  {
    role: "Software Developer & Technical Trainer",
    company: "LearnLogicify Technologies LLP",
    dates: "Feb 2026 – Dec 2026",
    note: "Full-time · also handled marketing",
  },
];

const DISPLAY_ORDER = ["experience", "education", "availability", "contact"];

const QUESTION_PATTERNS = {
  contact:
    /\b(contact|e-?mail|get in touch|reach (him|ashwin|out)|how (can|do) i (reach|contact|email)|portfolio (link|url|site|website))\b/i,
  education:
    /\b(education|educated|degree|graduat(?:e|ed|ion)|college|university|institution|studied|studies|student|cgpa|gpa|kalaignar|karunanidhi)\b|\bkit\b/i,
  availability:
    /\b(available|availability|hire|hiring|open to (freelance|full[- ]?time|work|opportunities)|freelance (projects?|work|opportunities|clients?)|full[- ]?time (job|role|employment|opportunities|work)|looking for (a )?(job|role|work))\b/i,
  experience:
    /\b(professional experience|work experience|work history|employment history|career|internships?|interned|resume|\bcv\b|where (has|did) he work(?:ed)?|learnlogicify|chen ai|recrivio)\b/i,
};

const REPLY_SCORES = {
  contact: 90,
  education: 90,
  availability: 70,
  experience: 65,
};

function hasVerifiedContact(reply) {
  if (!reply) return false;
  if (reply.toLowerCase().includes(EMAIL)) return true;
  return /(?:https?:\/\/)?ashhhh-portfolio\.vercel\.app\/?(?:$|[\s).,!?;:'"])/i.test(reply);
}

function hasVerifiedEducation(reply) {
  if (!reply) return false;
  const hasDegree = /\b(?:b\.?\s*e\.?|bachelor(?:'s)?(?:\s+of)?|computer science and engineering)\b/i.test(reply);
  const hasInstitution = /\b(?:kalaignar(?:\s+karunanidhi)?(?:\s+institute(?:\s+of\s+technology)?)?|karunanidhi institute of technology)\b/i.test(reply)
    || /\bkit\b/i.test(reply);
  return hasDegree && hasInstitution;
}

function hasAvailability(reply) {
  if (!reply) return false;
  const freelance =
    /\b(?:open to|available for|accepts?|taking on)\b[\s\S]{0,48}\bfreelance\b/i.test(reply)
    || /\bfreelance\b[\s\S]{0,48}\b(?:opportunities|projects|collaborations|clients?|work)\b/i.test(reply);
  const fullTime =
    /\b(?:open to|available for)\b[\s\S]{0,48}\bfull[- ]?time\b/i.test(reply)
    || /\bfull[- ]?time employment opportunities\b/i.test(reply);
  return freelance || fullTime;
}

function hasExperience(reply) {
  if (!reply) return false;
  const companies = ["recrivio", "chen ai", "learnlogicify"].filter((name) =>
    reply.toLowerCase().includes(name),
  );
  if (companies.length >= 2) return true;
  if (/\b(?:professional experience|work history|employment history|career background|interned at|internship at|worked (?:at|as)|ui\/ux design intern)\b/i.test(reply)) {
    return true;
  }
  return companies.length === 1 && /\b(?:intern|internship|worked|employed|designation|role at)\b/i.test(reply);
}

function questionAsksExperience(question) {
  if (!question) return false;
  if (QUESTION_PATTERNS.experience.test(question)) return true;
  return /\bexperience\b/i.test(question) && !/\b(?:user experience|ux experience)\b/i.test(question);
}

function questionMatch(key, question) {
  if (!question) return false;
  if (key === "experience") return questionAsksExperience(question);
  return QUESTION_PATTERNS[key].test(question);
}

function replyMatch(key, reply) {
  if (key === "contact") return hasVerifiedContact(reply);
  if (key === "education") return hasVerifiedEducation(reply);
  if (key === "availability") return hasAvailability(reply);
  return hasExperience(reply);
}

/** Picks trusted cards from the visitor's question and Gemini's plain-text reply. */
export function getReplyCards(question, reply) {
  const scored = DISPLAY_ORDER.flatMap((key) => {
    const fromQuestion = questionMatch(key, question);
    const fromReply = replyMatch(key, reply);
    if (!fromQuestion && !fromReply) return [];
    return [{
      key,
      score: (fromQuestion ? 100 : 0) + (fromReply ? REPLY_SCORES[key] : 0),
    }];
  });

  return scored
    .sort((a, b) => b.score - a.score || DISPLAY_ORDER.indexOf(a.key) - DISPLAY_ORDER.indexOf(b.key))
    .slice(0, MAX_CARDS)
    .sort((a, b) => DISPLAY_ORDER.indexOf(a.key) - DISPLAY_ORDER.indexOf(b.key))
    .map((item) => item.key);
}

function CardGlyph({ icon: Icon, className, size, color }) {
  return (
    <Icon
      className={className}
      size={size}
      color={color}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}

function CardHeading({ icon: Icon, children }) {
  return (
    <div className={styles.cardHeading}>
      <CardGlyph icon={Icon} className={styles.cardIcon} size={18} color="#ffffff" />
      <span>{children}</span>
    </div>
  );
}

function ContactCard() {
  return (
    <div className={styles.card}>
      <CardHeading icon={LetterIcon}>Contact</CardHeading>
      <ul className={styles.contactList}>
        <li>
          <CardGlyph icon={GlobalIcon} className={styles.rowIcon} size={15} color="rgba(255, 255, 255, 0.78)" />
          <span className={styles.rowLabel}>Portfolio</span>
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">ashhhh-portfolio.vercel.app</a>
        </li>
        <li>
          <CardGlyph icon={LetterIcon} className={styles.rowIcon} size={15} color="rgba(255, 255, 255, 0.78)" />
          <span className={styles.rowLabel}>Email</span>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </li>
      </ul>
    </div>
  );
}

function AvailabilityCards() {
  return (
    <div className={styles.availability}>
      <div className={styles.card}>
        <CardHeading icon={LaptopIcon}>Freelance</CardHeading>
        <p className={styles.cardText}>Available for freelance projects and client collaborations.</p>
      </div>
      <div className={styles.card}>
        <CardHeading icon={CaseIcon}>Full-time</CardHeading>
        <p className={styles.cardText}>Open to full-time employment opportunities.</p>
      </div>
    </div>
  );
}

function EducationCard() {
  return (
    <div className={styles.card}>
      <CardHeading icon={SquareAcademicCapIcon}>Education</CardHeading>
      <p className={styles.cardTitle}>B.E. Computer Science and Engineering</p>
      <p className={styles.cardText}>KIT — Kalaignar Karunanidhi Institute of Technology</p>
      <div className={styles.metaRow}>
        <span>Graduated 2026</span>
        <span className={styles.metaItem}>
          <CardGlyph icon={MapPointIcon} className={styles.rowIcon} size={15} color="rgba(255, 255, 255, 0.78)" />
          Coimbatore, Tamil Nadu, India
        </span>
      </div>
    </div>
  );
}

function ExperienceTimeline() {
  return (
    <div className={styles.card}>
      <CardHeading icon={HistoryIcon}>Professional experience</CardHeading>
      <ol className={styles.timeline}>
        {TIMELINE.map((item) => (
          <li key={item.role} className={styles.timelineItem}>
            <span className={styles.timelineDot} aria-hidden="true" />
            <span className={styles.timelineDates}>{item.dates}</span>
            <p className={styles.cardTitle}>{item.role}</p>
            {item.company && <p className={styles.cardText}>{item.company}</p>}
            {item.note && <p className={styles.timelineNote}>{item.note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}

const CARDS = {
  experience: ExperienceTimeline,
  education: EducationCard,
  availability: AvailabilityCards,
  contact: ContactCard,
};

export default function ReplyCards({ cards }) {
  if (!cards.length) return null;
  return (
    <div className={styles.cards}>
      {cards.map((key) => {
        const Card = CARDS[key];
        return <Card key={key} />;
      })}
    </div>
  );
}
