"use client";

import React from "react";
import Image from "next/image";
import type { IconType } from "react-icons";
import {
  SiCloudinary,
  SiCss3,
  SiDatefns,
  SiDotenv,
  SiFramer,
  SiGoogle,
  SiGooglemaps,
  SiHtml5,
  SiIconify,
  SiJavascript,
  SiJest,
  SiLucide,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiOpenapiinitiative,
  SiPostcss,
  SiPostgresql,
  SiRadixui,
  SiRazorpay,
  SiReact,
  SiReacthookform,
  SiRedis,
  SiShadcnui,
  SiStyledcomponents,
  SiSupabase,
  SiSwr,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiWebauthn,
  SiZod,
} from "react-icons/si";
import {
  ChartColumn,
  Database,
  Fingerprint,
  Hash,
  Layers,
  LockKeyhole,
  Mail,
  MapPin,
  Server,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { TechCategory } from "../../data/duchess-pastry";

const PRIMARY_RED = "#AC0302";

type IconProps = {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
};

function fromSimple(Icon: IconType) {
  return function SimpleIcon({ className, size = 16, style }: IconProps) {
    return (
      <Icon className={className} size={size} style={style} aria-hidden />
    );
  };
}

function fromLucide(Icon: LucideIcon) {
  return function LucideMark({ className, size = 16, style }: IconProps) {
    return (
      <Icon
        className={className}
        size={size}
        strokeWidth={1.75}
        style={style}
        aria-hidden
      />
    );
  };
}

function LottieMark({ className }: IconProps) {
  return (
    <Image
      src="/icons/skills/lottie.png"
      alt=""
      width={16}
      height={16}
      className={className}
      aria-hidden
    />
  );
}

const ICONS: Record<
  string,
  { Icon: React.ComponentType<IconProps>; color?: string }
> = {
  TypeScript: { Icon: fromSimple(SiTypescript), color: "#3178C6" },
  JavaScript: { Icon: fromSimple(SiJavascript), color: "#F7DF1E" },
  HTML5: { Icon: fromSimple(SiHtml5), color: "#E34F26" },
  CSS3: { Icon: fromSimple(SiCss3), color: "#1572B6" },
  SQL: { Icon: fromLucide(Database), color: "#336791" },
  "Next.js": { Icon: fromSimple(SiNextdotjs), color: "#000000" },
  React: { Icon: fromSimple(SiReact), color: "#61DAFB" },
  "Tailwind CSS": { Icon: fromSimple(SiTailwindcss), color: "#06B6D4" },
  PostCSS: { Icon: fromSimple(SiPostcss), color: "#DD3A0A" },
  "Styled Components": { Icon: fromSimple(SiStyledcomponents), color: "#DB7093" },
  "Node.js": { Icon: fromSimple(SiNodedotjs), color: "#339933" },
  "Next.js App Router": { Icon: fromSimple(SiNextdotjs), color: "#000000" },
  "REST API": { Icon: fromSimple(SiOpenapiinitiative), color: "#6BA539" },
  "Server Actions": { Icon: fromLucide(Server), color: "#0070F3" },
  Middleware: { Icon: fromLucide(Layers), color: "#6366F1" },
  PostgreSQL: { Icon: fromSimple(SiPostgresql), color: "#4169E1" },
  Supabase: { Icon: fromSimple(SiSupabase), color: "#3ECF8E" },
  Redis: { Icon: fromSimple(SiRedis), color: "#FF4438" },
  ioredis: { Icon: fromSimple(SiRedis), color: "#FF4438" },
  SWR: { Icon: fromSimple(SiSwr), color: "#000000" },
  "Auth.js": { Icon: fromLucide(Fingerprint), color: "#1B1B1B" },
  "Google OAuth": { Icon: fromSimple(SiGoogle), color: "#4285F4" },
  RBAC: { Icon: fromLucide(ShieldCheck), color: "#AC0302" },
  "AES-GCM": { Icon: fromLucide(LockKeyhole), color: "#64748B" },
  "Web Crypto API": { Icon: fromSimple(SiWebauthn), color: "#0052CC" },
  "shadcn/ui": { Icon: fromSimple(SiShadcnui), color: "#000000" },
  "Radix UI": { Icon: fromSimple(SiRadixui), color: "#161618" },
  Lucide: { Icon: fromSimple(SiLucide), color: "#F56565" },
  Iconify: { Icon: fromSimple(SiIconify), color: "#1769AA" },
  "Framer Motion": { Icon: fromSimple(SiFramer), color: "#0055FF" },
  Lottie: { Icon: LottieMark },
  Razorpay: { Icon: fromSimple(SiRazorpay), color: "#072654" },
  "Google Maps API": { Icon: fromSimple(SiGooglemaps), color: "#4285F4" },
  Cloudinary: { Icon: fromSimple(SiCloudinary), color: "#3448C5" },
  Nodemailer: { Icon: fromLucide(Mail), color: "#22B14C" },
  SMTP: { Icon: fromLucide(Mail), color: "#EA4335" },
  "React Hook Form": { Icon: fromSimple(SiReacthookform), color: "#EC5990" },
  Zod: { Icon: fromSimple(SiZod), color: "#3E67B1" },
  Jest: { Icon: fromSimple(SiJest), color: "#C21325" },
  "ts-jest": { Icon: fromSimple(SiJest), color: "#C21325" },
  Recharts: { Icon: fromLucide(ChartColumn), color: "#22B5BF" },
  "Vercel Analytics": { Icon: fromSimple(SiVercel), color: "#000000" },
  npm: { Icon: fromSimple(SiNpm), color: "#CB3837" },
  dotenv: { Icon: fromSimple(SiDotenv), color: "#ECD53F" },
  "date-fns": { Icon: fromSimple(SiDatefns), color: "#770C56" },
  UUID: { Icon: fromLucide(Hash), color: "#485FC7" },
};

const HIGHLIGHT_ICONS: LucideIcon[] = [
  ShieldCheck,
  Server,
  Layers,
  LockKeyhole,
  Database,
  MapPin,
];

export const TechCategories = ({ stack }: { stack: TechCategory[] }) => (
  <dl className="grid gap-8 sm:grid-cols-2">
    {stack
      .filter((category) => category.items.length > 0)
      .map((category) => (
        <div key={category.label} className="flex flex-col gap-3">
          <dt className="text-[13px] font-semibold uppercase tracking-[0.14em] text-black/40">
            {category.label}
          </dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {category.items.map((item) => {
                const entry = ICONS[item];
                const Icon = entry?.Icon;
                return (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-[14px] text-black/70"
                  >
                    {Icon ? (
                      <Icon
                        className="size-4 shrink-0"
                        style={
                          entry.color ? { color: entry.color } : undefined
                        }
                      />
                    ) : null}
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </dd>
        </div>
      ))}
  </dl>
);

export const EngineeringHighlights = ({
  items,
}: {
  items: { title: string; body: string }[];
}) => (
  <ol className="grid gap-4 sm:grid-cols-2">
    {items.map((item, index) => {
      const Icon = HIGHLIGHT_ICONS[index] ?? ShieldCheck;
      return (
        <li key={item.title}>
          <article className="flex h-full flex-col gap-4 rounded-2xl bg-white p-6 transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)] md:p-8">
            <div className="flex items-center justify-between gap-4">
              <span
                className="text-[13px] font-semibold tracking-[0.14em]"
                style={{ color: PRIMARY_RED }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <Icon
                className="size-5 shrink-0 text-black/35"
                strokeWidth={1.75}
                size={20}
                aria-hidden
              />
            </div>
            <h4 className="text-[18px] leading-[1.3] text-black md:text-[20px]">
              {item.title}
            </h4>
            <p className="text-[16px] leading-[1.7] text-black/70 md:text-[17px]">
              {item.body}
            </p>
          </article>
        </li>
      );
    })}
  </ol>
);
