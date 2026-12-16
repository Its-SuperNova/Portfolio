"use client";
import { useRef, type CSSProperties } from "react";
import base from "./illustration.module.scss";
import s from "./DispatchIllustration.module.scss";
import { usePointerScene } from "./usePointerScene";

type DispatchIllustrationProps = {
  intensity?: number;
  play?: boolean;
  label?: string;
  className?: string;
};

// The canvas is 1024 units wide, so pointer depth and spread are scaled up to match the 360-unit siblings.
const layer = (depth: number, sx = 0, sy = 0, lift = 0) =>
  ({ "--depth": depth * 2.8, "--sx": sx * 2.8, "--sy": sy * 2.8, "--lift": lift * 2.8 }) as CSSProperties;

function sparklePath(r: number) {
  const k = Math.round(r * 0.28 * 100) / 100;
  return `M0 ${-r} C${k} ${-k} ${k} ${-k} ${r} 0 C${k} ${k} ${k} ${k} 0 ${r} C${-k} ${k} ${-k} ${k} ${-r} 0 C${-k} ${-k} ${-k} ${-k} 0 ${-r} Z`;
}

function Node({ className, cx, cy, fill }: { className: string; cx: number; cy: number; fill: string }) {
  return <circle className={`${className} ${fill}`} cx={cx} cy={cy} r={10} strokeWidth={5} />;
}

function Pin({
  x1,
  y1,
  x2,
  y2,
  cx,
  cy,
  fill,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  cx: number;
  cy: number;
  fill: string;
}) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={4.5} />
      <circle className={fill} cx={cx} cy={cy} r={7} strokeWidth={4} />
    </g>
  );
}

function Sparkle({
  x,
  y,
  r,
  fill,
  depth,
  delay,
}: {
  x: number;
  y: number;
  r: number;
  fill: string;
  depth: number;
  delay: number;
}) {
  return (
    <g className={base.layer} style={layer(depth)}>
      <g transform={`translate(${x} ${y})`}>
        <g className={s.sparkle}>
          <g className={s.twinkle} style={{ animationDelay: `${delay}s` }}>
            <path className={fill} d={sparklePath(r)} strokeWidth={4} />
          </g>
        </g>
      </g>
    </g>
  );
}

export default function DispatchIllustration({
  intensity = 0.5,
  play = false,
  label = "An AI workspace: a language-model chip in a window, connected to documents, a database, an agent, code and media",
  className,
}: DispatchIllustrationProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  usePointerScene(rootRef, { intensity, play });

  return (
    <div ref={rootRef} className={`${base.root} ${className ?? ""}`} role="img" aria-label={label}>
      <svg className={s.theme} viewBox="0 0 1024 1024" aria-hidden="true" focusable="false">
        <g data-name="connectors">
          <path className={`${s.dash} ${s.dashSlow}`} d="M374 292 H648" />
          <path className={s.dash} d="M240 362 V412 Q240 435 263 435 H320" />
          <path className={`${s.dash} ${s.dashFast}`} d="M238 537 H320" />
          <path className={`${s.dash} ${s.dashFast}`} d="M684 530 H740" />
          <path className={s.dash} d="M790 350 V464" />
          <path className={`${s.dash} ${s.dashSlow}`} d="M790 580 V692" />
          <path className={`${s.dash} ${s.dashSlow}`} d="M172 616 V676 Q172 700 196 700 H316 Q340 700 340 726" />
          <path className={s.dash} d="M548 768 H712" />

          <Node className={s.node} cx={460} cy={292} fill={s.fGreen} />
          <Node className={`${s.node} ${s.nodeB}`} cx={575} cy={292} fill={s.fOrange} />
          <Node className={`${s.node} ${s.nodeC}`} cx={280} cy={537} fill={s.fGreen} />
          <Node className={`${s.node} ${s.nodeB}`} cx={713} cy={530} fill={s.fOrange} />
          <Node className={s.node} cx={790} cy={428} fill={s.fBlue} />
          <Node className={`${s.node} ${s.nodeC}`} cx={790} cy={635} fill={s.fBlue} />
          <Node className={`${s.node} ${s.nodeB}`} cx={293} cy={700} fill={s.fBlue} />
          <Node className={s.node} cx={630} cy={768} fill={s.fOrange} />
        </g>

        <g data-name="docs" className={base.layer} style={layer(6, -4, -5, 2)}>
          <g className={s.docs}>
            <rect className={base.shadow} x={209} y={237} width={92} height={130} rx={14} />
            <rect className={s.fLavender} x={200} y={228} width={92} height={130} rx={14} strokeWidth={6.5} />
            <line x1={214} y1={262} x2={228} y2={262} strokeWidth={5} />
            <line x1={214} y1={286} x2={228} y2={286} strokeWidth={5} />
            <line x1={214} y1={310} x2={228} y2={310} strokeWidth={5} />
            <line x1={214} y1={334} x2={228} y2={334} strokeWidth={5} />
            <rect className={base.shadow} x={244} y={206} width={130} height={133} rx={14} />
            <rect x={235} y={197} width={130} height={133} rx={14} strokeWidth={6.5} />
            <path className={s.fOrange} d="M320 197 L365 242 V211 Q365 197 351 197 Z" strokeWidth={6} />
            <path className={base.fNone} d="M320 197 V230 Q320 242 332 242 H365" strokeWidth={6} />
            <line x1={260} y1={236} x2={300} y2={236} strokeWidth={5.5} />
            <line x1={260} y1={258} x2={338} y2={258} strokeWidth={5.5} />
            <line x1={260} y1={280} x2={338} y2={280} strokeWidth={5.5} />
            <line x1={260} y1={302} x2={318} y2={302} strokeWidth={5.5} />
          </g>
        </g>

        <g data-name="database" className={base.layer} style={layer(8, -5, 2, 2)}>
          <g className={s.database}>
            <rect className={base.shadow} x={121} y={494} width={120} height={124} rx={22} />
            <rect x={112} y={485} width={120} height={124} rx={22} strokeWidth={6.5} />
            <path
              className={s.fBlue}
              d="M138 522 V574 C138 586 154 592 172 592 C190 592 206 586 206 574 V522 Z"
              strokeWidth={5.5}
            />
            <path className={base.fNone} d="M138 548 C138 560 154 566 172 566 C190 566 206 560 206 548" strokeWidth={5.5} />
            <ellipse className={s.fSky} cx={172} cy={522} rx={34} ry={12} strokeWidth={5.5} />
          </g>
        </g>

        <g data-name="console" className={base.layer} style={layer(4, 0, -2, 2)}>
          <rect className={base.shadow} x={331} y={377} width={358} height={247} rx={22} />
          <rect x={322} y={368} width={358} height={247} rx={22} strokeWidth={7} />
          <path className={s.fPurple} d="M322 390 Q322 368 344 368 H658 Q680 368 680 390 V408 H322 Z" strokeWidth={7} />
          <circle className={s.fGreen} cx={358} cy={389} r={9} strokeWidth={4.5} />
          <circle className={s.fOrange} cx={388} cy={389} r={9} strokeWidth={4.5} />
          <circle className={s.fBlue} cx={418} cy={389} r={9} strokeWidth={4.5} />
          <rect className={s.fPanel} x={342} y={424} width={322} height={176} rx={14} stroke="none" />

          <g className={s.chip}>
            <Pin x1={412} y1={462} x2={412} y2={447} cx={412} cy={440} fill={s.fLavender} />
            <Pin x1={446} y1={462} x2={446} y2={447} cx={446} cy={440} fill={s.fLavender} />
            <Pin x1={480} y1={462} x2={480} y2={447} cx={480} cy={440} fill={s.fLavender} />
            <Pin x1={412} y1={572} x2={412} y2={587} cx={412} cy={594} fill={s.fLavender} />
            <Pin x1={446} y1={572} x2={446} y2={587} cx={446} cy={594} fill={s.fLavender} />
            <Pin x1={480} y1={572} x2={480} y2={587} cx={480} cy={594} fill={s.fLavender} />
            <Pin x1={390} y1={487} x2={371} y2={487} cx={364} cy={487} fill={s.fLavender} />
            <Pin x1={390} y1={517} x2={371} y2={517} cx={364} cy={517} fill={s.fLavender} />
            <Pin x1={390} y1={547} x2={371} y2={547} cx={364} cy={547} fill={s.fLavender} />
            <Pin x1={502} y1={487} x2={521} y2={487} cx={528} cy={487} fill={s.fLavender} />
            <Pin x1={502} y1={517} x2={521} y2={517} cx={528} cy={517} fill={s.fLavender} />
            <Pin x1={502} y1={547} x2={521} y2={547} cx={528} cy={547} fill={s.fLavender} />
            <rect className={s.fPurple} x={390} y={462} width={112} height={110} rx={22} strokeWidth={6.5} />
            <text
              x={446}
              y={535}
              textAnchor="middle"
              fill="#1a1b32"
              stroke="none"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontSize="50"
              fontWeight="800"
              letterSpacing="-0.04em"
            >
              AI
            </text>
          </g>

          <rect x={555} y={445} width={103} height={142} rx={16} strokeWidth={5.5} />
          <circle className={s.fGreen} cx={583} cy={474} r={10} strokeWidth={4.5} />
          <line x1={603} y1={474} x2={638} y2={474} strokeWidth={5} />
          <circle className={s.fOrange} cx={583} cy={513} r={10} strokeWidth={4.5} />
          <line x1={603} y1={513} x2={638} y2={513} strokeWidth={5} />
          <circle className={s.fBlue} cx={583} cy={552} r={10} strokeWidth={4.5} />
          <line x1={603} y1={552} x2={638} y2={552} strokeWidth={5} />
        </g>

        <g data-name="prompt" className={base.layer} style={layer(10, 0, 4, 2)}>
          <g className={s.prompt}>
            <rect className={base.shadow} x={229} y={739} width={325} height={75} rx={37.5} />
            <rect x={220} y={730} width={325} height={75} rx={37.5} strokeWidth={6.5} />
            <path className={s.fLavender} transform="translate(263 768)" d={sparklePath(16)} strokeWidth={4.5} />
            <rect className={s.fPurple} x={298} y={750} width={138} height={9} rx={4.5} stroke="none" />
            <rect className={s.fPurple} x={298} y={773} width={98} height={9} rx={4.5} stroke="none" />
            <rect className={s.fGreen} x={468} y={747} width={60} height={42} rx={13} strokeWidth={5.5} />
            <path className={base.fNone} d="M491 758 L505 768 L491 778" strokeWidth={5.5} />
          </g>
        </g>

        <g data-name="code" className={base.layer} style={layer(12, 5, -3, 2)}>
          <g className={s.code}>
            <rect className={base.shadow} x={752} y={477} width={132} height={106} rx={16} />
            <rect className={s.fPanel} x={743} y={468} width={132} height={106} rx={16} strokeWidth={6.5} />
            <path className={s.fBlue} d="M743 484 Q743 468 759 468 H859 Q875 468 875 484 V486 H743 Z" strokeWidth={6.5} />
            <path className={base.fNone} d="M792 508 L774 524 L792 540" strokeWidth={5.5} />
            <path className={base.fNone} d="M826 508 L844 524 L826 540" strokeWidth={5.5} />
            <line x1={817} y1={504} x2={801} y2={544} strokeWidth={5.5} />
          </g>
        </g>

        <g data-name="media" className={base.layer} style={layer(11, 4, 5, 3)}>
          <g className={s.media}>
            <rect className={base.shadow} x={724} y={704} width={140} height={118} rx={20} />
            <rect x={715} y={695} width={140} height={118} rx={20} strokeWidth={6.5} />
            <rect className={s.fSky} x={729} y={709} width={112} height={90} rx={8} strokeWidth={4.5} />
            <circle className={s.fOrange} cx={817} cy={730} r={13} strokeWidth={4.5} />
            <path className={s.fGreen} d="M729 799 L775 752 L800 776 L818 760 L841 786 V799 Z" strokeWidth={4.5} />
          </g>
        </g>

        <g data-name="robot" className={base.layer} style={layer(14, 4, -6, 3)}>
          <g className={s.robot}>
            <line x1={738} y1={235} x2={738} y2={210} strokeWidth={6} />
            <circle className={s.fLavender} cx={738} cy={199} r={12} strokeWidth={5.5} />
            <rect className={base.shadow} x={677} y={244} width={142} height={110} rx={26} />
            <rect className={s.fGreen} x={650} y={270} width={24} height={42} rx={12} strokeWidth={5.5} />
            <rect className={s.fGreen} x={804} y={270} width={24} height={42} rx={12} strokeWidth={5.5} />
            <rect x={668} y={235} width={142} height={110} rx={26} strokeWidth={6.5} />
            <rect className={base.fInk} x={695} y={268} width={88} height={44} rx={22} stroke="none" />
            <circle className={base.fPaper} cx={718} cy={290} r={8} stroke="none" />
            <circle className={base.fPaper} cx={760} cy={290} r={8} stroke="none" />
          </g>
        </g>

        <g data-name="sparkles">
          <Sparkle x={465} y={185} r={18} fill={s.fLavender} depth={18} delay={0} />
          <Sparkle x={862} y={237} r={15} fill={s.fGreen} depth={16} delay={0.7} />
          <Sparkle x={160} y={395} r={14} fill={s.fLavender} depth={15} delay={1.4} />
          <Sparkle x={880} y={637} r={16} fill={s.fLavender} depth={17} delay={1.9} />
          <Sparkle x={158} y={767} r={14} fill={s.fGreen} depth={16} delay={2.3} />
          <Sparkle x={622} y={822} r={15} fill={s.fSky} depth={15} delay={1.1} />
        </g>
      </svg>
    </div>
  );
}
