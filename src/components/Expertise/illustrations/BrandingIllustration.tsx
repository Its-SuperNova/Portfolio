"use client";
import { useCallback, useId, useRef, type CSSProperties } from "react";
import base from "./illustration.module.scss";
import s from "./BrandingIllustration.module.scss";
import { usePointerScene, type SceneFrame } from "./usePointerScene";

type BrandingIllustrationProps = {
  /** How strongly the figure follows the pointer, 0 (subtle) to 1 (strong). */
  intensity?: number;
  /** Loops through the hover animation on its own until the pointer arrives. */
  play?: boolean;
  label?: string;
  className?: string;
};

type Point = readonly [number, number];
type Motion = Pick<SceneFrame, "x" | "y" | "h1" | "h2" | "h3">;
type Box = { x0: number; y0: number; x1: number; y1: number };

// The logo on the sketchbook page: a disc cut by a lens made from two equal circles.
const CENTER: Point = [184, 186];
const RADIUS = 34;
const OUTER = 48;

const BOOK_PIVOT: Point = [184, 184];
const BOOK_ANGLE = -3;
const BOOK_DEPTH = 6;
const BOOK_LIFT: Point = [-2, -3];

const PENCIL_ANGLE = 42;
const PENCIL_FLOAT = 3;
const PENCIL_SILHOUETTE = "M0 0 L22 -7.5 L100 -7.5 Q104 -7.5 104 -3.5 L104 3.5 Q104 7.5 100 7.5 L22 7.5 Z";
const TAG = "M58 222 H88 L100 234 V278 Q100 284 94 284 H52 Q46 284 46 278 V234 Z";

const SWATCHES = [
  { cx: 193, fill: s.fBlue, k: 1.2, lift: -3 },
  { cx: 211, fill: base.fGreen, k: 2.2, lift: -5 },
  { cx: 229, fill: base.fMint, k: 1.6, lift: -2 },
  { cx: 247, fill: s.fPurple, k: 2.6, lift: -4 },
  { cx: 265, fill: base.fPaper, k: 1.8, lift: -3 },
  { cx: 283, fill: base.fInk, k: 1.4, lift: -4 },
];

const SPARKLES = [
  { x: 244, y: 50, r: 9, fill: base.fGreen, depth: 20, delay: 0 },
  { x: 352, y: 262, r: 6, fill: s.fPurple, depth: 18, delay: 0.9 },
  { x: 56, y: 200, r: 7, fill: base.fPaper, depth: 16, delay: 1.7 },
  { x: 340, y: 354, r: 8, fill: base.fMint, depth: 20, delay: 2.5 },
];

const round = (n: number) => Math.round(n * 100) / 100;
const pt = ([px, py]: Point) => `${round(px)} ${round(py)}`;
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
const scale = (a: Point, k: number): Point => [a[0] * k, a[1] * k];
const rad = (deg: number) => (deg * Math.PI) / 180;

const layer = (depth: number, sx = 0, sy = 0, lift = 0) =>
  ({ "--depth": depth, "--sx": sx, "--sy": sy, "--lift": lift }) as CSSProperties;

function rotateAround([px, py]: Point, [ox, oy]: Point, deg: number): Point {
  const c = Math.cos(rad(deg));
  const sn = Math.sin(rad(deg));
  const dx = px - ox;
  const dy = py - oy;
  return [ox + dx * c - dy * sn, oy + dx * sn + dy * c];
}

const onOuter = (deg: number): Point => [CENTER[0] + OUTER * Math.cos(rad(deg)), CENTER[1] + OUTER * Math.sin(rad(deg))];

function circlePath([cx, cy]: Point, r: number) {
  return `M${round(cx + r)} ${round(cy)} A${r} ${r} 0 1 1 ${round(cx - r)} ${round(cy)} A${r} ${r} 0 1 1 ${round(cx + r)} ${round(cy)}`;
}

function lensPath(tipA: Point, tipB: Point, r: number) {
  return `M${pt(tipA)} A${r} ${r} 0 0 1 ${pt(tipB)} A${r} ${r} 0 0 1 ${pt(tipA)} Z`;
}

/** The Bézier handle at a lens tip, tangent to the circle the arc belongs to. */
function tangentHandle(tip: Point, center: Point, toward: Point, length: number): Point {
  let tx = -(tip[1] - center[1]) / RADIUS;
  let ty = (tip[0] - center[0]) / RADIUS;
  if (tx * toward[0] + ty * toward[1] < 0) {
    tx = -tx;
    ty = -ty;
  }
  return [tip[0] + tx * length, tip[1] + ty * length];
}

const corners = ({ x0, y0, x1, y1 }: Box): Point[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

function sparklePath(r: number) {
  const k = round(r * 0.28);
  return `M0 ${-r} C${k} ${-k} ${k} ${-k} ${r} 0 C${k} ${k} ${k} ${k} 0 ${r} C${-k} ${k} ${-k} ${k} ${-r} 0 C${-k} ${-k} ${-k} ${-k} 0 ${-r} Z`;
}

/** Everything in the figure that is computed rather than transformed from CSS. */
function geometry({ x, y, h1, h2 }: Motion) {
  // The construction axes turn with the pointer's height; its width sets how full the lens is.
  const theta = rad(-45 + y * 5);
  const u: Point = [Math.cos(theta), Math.sin(theta)];
  const v: Point = [-Math.sin(theta), Math.cos(theta)];
  const offset = 20 - x * 2.5 - h2 * 2;
  const half = Math.sqrt(RADIUS ** 2 - offset ** 2);

  const tipA = add(CENTER, scale(u, half));
  const tipB = add(CENTER, scale(u, -half));
  const guideA = add(CENTER, scale(v, offset));
  const guideB = add(CENTER, scale(v, -offset));
  const handleLength = 14 * h2;
  const handles: [Point, Point][] = [
    [tipA, tangentHandle(tipA, guideA, scale(u, -1), handleLength)],
    [tipA, tangentHandle(tipA, guideB, scale(u, -1), handleLength)],
    [tipB, tangentHandle(tipB, guideA, u, handleLength)],
    [tipB, tangentHandle(tipB, guideB, u, handleLength)],
  ];
  const axisLength = 46 + h1 * 12;

  // On hover the pencil traces the outer guide from 45° up to 15°, and its tip stays on the page.
  const arcEnd = onOuter(45 - 30 * h2);
  const bookOffset: Point = [x * BOOK_DEPTH + h2 * BOOK_LIFT[0], y * BOOK_DEPTH + h2 * BOOK_LIFT[1]];
  const pencilTip = add(rotateAround(arcEnd, BOOK_PIVOT, BOOK_ANGLE), add(bookOffset, [x * PENCIL_FLOAT, y * PENCIL_FLOAT]));

  return {
    lens: lensPath(tipA, tipB, RADIUS),
    tips: [tipA, tipB],
    guides: [guideA, guideB],
    draw: 0.35 + 0.65 * h1,
    handles,
    sides: [add(CENTER, scale(v, RADIUS - offset)), add(CENTER, scale(v, offset - RADIUS))],
    sideSize: 6 * h2,
    dot: add(CENTER, scale(v, -24)),
    axes: [
      [add(CENTER, scale(u, -axisLength)), add(CENTER, scale(u, axisLength))],
      [add(CENTER, scale(v, -axisLength)), add(CENTER, scale(v, axisLength))],
    ] as [Point, Point][],
    trace: `M${pt(onOuter(45))} A${OUTER} ${OUTER} 0 0 0 ${pt(arcEnd)}`,
    pencil: `translate(${pt(pencilTip)}) rotate(${round(PENCIL_ANGLE + x * 5 - y * 3 + h2 * 6)})`,
    pencilShadow: `translate(${pt(add(pencilTip, [5 - x * 2, 5 - y * 2]))}) rotate(${round(PENCIL_ANGLE + x * 5 - y * 3 + h2 * 6)})`,
    // The type selection widens from "a" to take in the whole "Aa" pair.
    typeBox: { x0: 326 - 37 * h2, y0: 174, x1: 350, y1: 199 },
  };
}

const REST = geometry({ x: 0, y: 0, h1: 0, h2: 0, h3: 0 });

type MarkProps = { cx: number; cy: number; r: number; disc: string; lens: string; dot: string; strokeWidth: number };

/** The finished logo, drawn at any size. */
function Mark({ cx, cy, r, disc, lens, dot, strokeWidth }: MarkProps) {
  const k = Math.SQRT1_2;
  const offset = (r * 20) / 34;
  const half = Math.sqrt(r * r - offset * offset);
  const dotDistance = (r * 24) / 34;
  return (
    <g data-name="logo-mark">
      <circle className={disc} cx={cx} cy={cy} r={r} strokeWidth={strokeWidth} />
      <path className={lens} d={lensPath([cx + k * half, cy - k * half], [cx - k * half, cy + k * half], r)} strokeWidth={strokeWidth} />
      <circle className={dot} cx={round(cx - k * dotDistance)} cy={round(cy - k * dotDistance)} r={round((r * 4.5) / 34)} stroke="none" />
    </g>
  );
}

export default function BrandingIllustration({
  intensity = 0.5,
  play = false,
  label = "A sketchbook with a logo under construction, a pencil, a typography specimen, a colour palette and brand cards",
  className,
}: BrandingIllustrationProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const partsRef = useRef<{ svg: SVGSVGElement; map: Map<string, Element[]> } | null>(null);
  const uid = useId().replace(/:/g, "");
  const gridId = `${uid}-grid`;

  const onFrame = useCallback((frame: SceneFrame) => {
    const svg = svgRef.current;
    if (!svg) return;
    if (partsRef.current?.svg !== svg) {
      const map = new Map<string, Element[]>();
      svg.querySelectorAll("[data-part]").forEach((el) => {
        const name = el.getAttribute("data-part")!;
        map.set(name, [...(map.get(name) ?? []), el]);
      });
      partsRef.current = { svg, map };
    }
    const { map } = partsRef.current;
    const set = (name: string, attrs: Record<string, string | number>, index = 0) => {
      const el = map.get(name)?.[index];
      if (!el) return;
      for (const key in attrs) el.setAttribute(key, String(attrs[key]));
    };

    const g = geometry(frame);
    set("lens", { d: g.lens });
    g.guides.forEach((center, i) =>
      set(`guide-${i}`, { d: circlePath(center, RADIUS), "stroke-dashoffset": round(1 - g.draw) }),
    );
    g.axes.forEach(([from, to], i) =>
      set(`axis-${i}`, { x1: round(from[0]), y1: round(from[1]), x2: round(to[0]), y2: round(to[1]) }),
    );
    set("dot", { cx: round(g.dot[0]), cy: round(g.dot[1]) });
    g.tips.forEach(([tx, ty], i) => set(`tip-${i}`, { x: round(tx - 3), y: round(ty - 3) }));
    g.sides.forEach(([sx, sy], i) =>
      set(`side-${i}`, {
        x: round(sx - g.sideSize / 2),
        y: round(sy - g.sideSize / 2),
        width: round(g.sideSize),
        height: round(g.sideSize),
      }),
    );
    set("lens-handles", { opacity: round(Math.min(1, frame.h2 * 3)) });
    g.handles.forEach(([from, to], i) => {
      set(`handle-${i}`, { x1: round(from[0]), y1: round(from[1]), x2: round(to[0]), y2: round(to[1]) });
      set(`knob-${i}`, { cx: round(to[0]), cy: round(to[1]) });
    });
    set("trace", { d: g.trace, opacity: frame.h2 > 0.01 ? 1 : 0 });
    set("pencil", { transform: g.pencil });
    set("pencil-shadow", { transform: g.pencilShadow });

    const box = g.typeBox;
    set("type-selection", { x: round(box.x0), width: round(box.x1 - box.x0) });
    corners(box).forEach(([cx, cy], i) => set("type-handle", { x: round(cx - 2.5), y: round(cy - 2.5) }, i));
  }, []);

  usePointerScene(rootRef, { intensity, play, onFrame });

  return (
    <div ref={rootRef} className={`${base.root} ${className ?? ""}`} role="img" aria-label={label}>
      <svg ref={svgRef} className={s.theme} viewBox="24 19 360 360" aria-hidden="true" focusable="false">
        <defs>
          <pattern id={gridId} x={110} y={100} width={12} height={12} patternUnits="userSpaceOnUse">
            <path className={s.gridLine} d="M12 0 H0 V12" fill="none" strokeWidth={0.8} />
          </pattern>
        </defs>

        <g data-name="accent-ring" className={base.layer} style={layer(16)}>
          <circle className={base.fNone} cx={178} cy={56} r={5} strokeWidth={1.8} />
        </g>

        <g data-name="guidelines" className={s.lateLayer} style={layer(4, -8, -4)}>
          <g transform="rotate(-8 98 118)">
            <rect className={base.shadow} x={55} y={63} width={96} height={120} rx={8} />
            <rect x={50} y={58} width={96} height={120} rx={8} strokeWidth={2.2} />
            <rect className={s.fBlue} x={58} y={66} width={80} height={18} rx={4} strokeWidth={1.6} />
            <circle cx={68} cy={75} r={4.5} strokeWidth={1.2} />
            <line className={s.paperLine} x1={77} y1={75} x2={96} y2={75} strokeWidth={2.2} />
            {[base.fInk, s.fBlue, base.fGreen, s.fPurple].map((fill, i) => (
              <rect key={i} className={fill} x={58 + i * 15} y={92} width={12} height={12} rx={2} strokeWidth={1.4} />
            ))}
            <g data-name="construction-mark">
              <circle className={`${base.fNone} ${s.guide}`} cx={72} cy={128} r={12} strokeWidth={1.2} />
              <circle className={`${base.fNone} ${s.guide}`} cx={72} cy={128} r={6} strokeWidth={1.2} />
              <path className={s.guide} d="M56 128 H88 M72 112 V144" strokeWidth={1} strokeDasharray="2 2.5" />
              <path className={`${base.fNone} ${s.accentStroke}`} d="M72 116 A12 12 0 0 1 84 128" strokeWidth={1.8} />
            </g>
            <line className={base.muted} x1={58} y1={154} x2={96} y2={154} strokeWidth={2.2} />
            <line className={base.muted} x1={58} y1={162} x2={84} y2={162} strokeWidth={2.2} />
            <line className={base.muted} x1={58} y1={170} x2={90} y2={170} strokeWidth={2.2} />
          </g>
        </g>

        <g data-name="sketchbook" className={base.layer} style={layer(BOOK_DEPTH, BOOK_LIFT[0], BOOK_LIFT[1], 3)}>
          <g className={s.sketchTilt}>
            <g transform={`rotate(${BOOK_ANGLE} ${BOOK_PIVOT[0]} ${BOOK_PIVOT[1]})`}>
              <rect className={base.shadow} x={108} y={94} width={164} height={192} rx={10} />
              <rect x={102} y={88} width={164} height={192} rx={10} strokeWidth={2.5} />
              <rect x={110} y={100} width={148} height={172} rx={4} fill={`url(#${gridId})`} stroke="none" />

              <g data-name="construction">
                <circle className={`${base.fNone} ${s.guide}`} cx={CENTER[0]} cy={CENTER[1]} r={OUTER} strokeWidth={1.2} strokeDasharray="3 4" />
                {REST.axes.map(([from, to], i) => (
                  <line
                    key={i}
                    data-part={`axis-${i}`}
                    className={s.guide}
                    x1={round(from[0])}
                    y1={round(from[1])}
                    x2={round(to[0])}
                    y2={round(to[1])}
                    strokeWidth={1.1}
                    strokeDasharray="3 4"
                  />
                ))}
                {REST.guides.map((center, i) => (
                  <path
                    key={i}
                    data-part={`guide-${i}`}
                    className={`${base.fNone} ${s.guide}`}
                    d={circlePath(center, RADIUS)}
                    pathLength={1}
                    strokeDasharray="1 1"
                    strokeDashoffset={round(1 - REST.draw)}
                    strokeWidth={1.3}
                  />
                ))}
              </g>

              <g data-name="logo-sketch">
                <circle className={s.fBlue} cx={CENTER[0]} cy={CENTER[1]} r={RADIUS} strokeWidth={2.2} />
                <path data-part="lens" className={s.lens} d={REST.lens} strokeWidth={2.2} />
                <circle data-part="dot" className={base.fGreen} cx={round(REST.dot[0])} cy={round(REST.dot[1])} r={4.5} stroke="none" />
                <path data-part="trace" className={`${base.fNone} ${s.accentStroke}`} d={REST.trace} strokeWidth={2.4} opacity={0} />
              </g>

              <g data-name="vector-points">
                <g data-part="lens-handles" opacity={0}>
                  {REST.handles.map(([from, to], i) => (
                    <g key={i}>
                      <line data-part={`handle-${i}`} className={s.accentStroke} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} strokeWidth={1.2} />
                      <circle data-part={`knob-${i}`} className={s.anchor} cx={to[0]} cy={to[1]} r={2.6} strokeWidth={1.3} />
                    </g>
                  ))}
                </g>
                {REST.sides.map(([sx, sy], i) => (
                  <rect key={i} data-part={`side-${i}`} className={s.anchor} x={sx} y={sy} width={0} height={0} strokeWidth={1.4} />
                ))}
                {REST.tips.map(([tx, ty], i) => (
                  <rect
                    key={i}
                    data-part={`tip-${i}`}
                    className={i === 0 ? s.anchorActive : s.anchor}
                    x={round(tx - 3)}
                    y={round(ty - 3)}
                    width={6}
                    height={6}
                    strokeWidth={1.5}
                  />
                ))}
              </g>

              <g data-name="notes">
                <line className={base.muted} x1={116} y1={258} x2={150} y2={258} strokeWidth={2.2} />
                <line className={base.muted} x1={116} y1={266} x2={136} y2={266} strokeWidth={2.2} />
              </g>

              <g data-name="spiral">
                {Array.from({ length: 9 }, (_, i) => (
                  <rect key={i} x={113 + i * 17.5} y={80} width={6} height={16} rx={3} strokeWidth={1.8} />
                ))}
              </g>
            </g>
          </g>
        </g>

        <g data-name="logo-tag" className={s.lateLayer} style={layer(9, -6, -8, 2)}>
          <g transform="rotate(-10 73 252)">
            <g transform="translate(4 4)">
              <path className={base.shadow} d={TAG} />
            </g>
            <path className={base.fInk} d={TAG} strokeWidth={2} />
            <circle cx={73} cy={232} r={3.6} strokeWidth={1.4} />
            <path className={`${base.fNone} ${base.muted}`} d="M73 232 C73 220 82 212 90 208" strokeWidth={1.4} />
            <Mark cx={73} cy={259} r={14} disc={base.fPaper} lens={base.fGreen} dot={base.fInk} strokeWidth={1.6} />
          </g>
        </g>

        <g data-name="business-card" className={s.lateLayer} style={layer(12, 5, 5)}>
          <g transform="rotate(4 116 309)">
            <rect className={base.shadow} x={67} y={283} width={108} height={62} rx={6} />
            <rect x={62} y={278} width={108} height={62} rx={6} stroke="none" />
            <path className={s.fPurple} d="M62 328 H170 V334 Q170 340 164 340 H68 Q62 340 62 334 Z" stroke="none" />
            <line x1={62} y1={328} x2={170} y2={328} strokeWidth={2} />
            <rect className={base.fNone} x={62} y={278} width={108} height={62} rx={6} strokeWidth={2.2} />
            <Mark cx={82} cy={302} r={11} disc={s.fBlue} lens={base.fPaper} dot={base.fGreen} strokeWidth={1.5} />
            <line x1={100} y1={296} x2={152} y2={296} strokeWidth={2.6} />
            <line className={base.muted} x1={100} y1={305} x2={136} y2={305} strokeWidth={2.2} />
            <line className={base.muted} x1={100} y1={313} x2={144} y2={313} strokeWidth={2.2} />
          </g>
        </g>

        <g data-name="palette" className={base.layer} style={layer(11, 0, -3, 2)}>
          <rect className={base.shadow} x={181} y={315} width={136} height={32} rx={16} />
          <rect x={176} y={310} width={136} height={32} rx={16} strokeWidth={2.2} />
          {SWATCHES.map((swatch) => (
            <circle
              key={swatch.cx}
              className={`${s.swatch} ${swatch.fill}`}
              style={{ "--k": swatch.k, "--lift-y": swatch.lift } as CSSProperties}
              cx={swatch.cx}
              cy={326}
              r={7}
              strokeWidth={1.8}
            />
          ))}
          <path className={base.muted} d="M299 321 V331 M294 326 H304" strokeWidth={2} />
        </g>

        <g data-name="typography" className={base.layer} style={layer(12, 0, -4, 2)}>
          <g className={s.typeCard}>
            <rect className={base.shadow} x={290} y={156} width={72} height={90} rx={10} />
            <rect x={284} y={150} width={72} height={90} rx={10} strokeWidth={2.2} />
            <g data-name="type-guides">
              {[162, 178, 196].map((gy) => (
                <line key={gy} className={s.typeGuide} x1={289} y1={gy} x2={351} y2={gy} strokeWidth={1} strokeDasharray="2 3" />
              ))}
            </g>
            <g data-name="serif-a" className={s.serifA}>
              <line x1={306.5} y1={163} x2={295.5} y2={196} strokeWidth={2} strokeLinecap="butt" />
              <path className={base.fInk} d="M305.5 162 L309.5 162 L321 196 L315.5 196 Z" strokeWidth={0.8} />
              <line x1={300} y1={184} x2={312.5} y2={184} strokeWidth={1.8} strokeLinecap="butt" />
              <path d="M291.5 196 H300 M312 196 H325" strokeWidth={2} strokeLinecap="butt" />
            </g>
            <g data-name="sans-a" className={s.sansA}>
              <circle className={base.fNone} cx={336} cy={187} r={8} strokeWidth={3.6} />
              <line x1={345.5} y1={178} x2={345.5} y2={196} strokeWidth={3.6} strokeLinecap="butt" />
            </g>
            <g data-name="type-selection">
              <rect
                data-part="type-selection"
                className={`${base.fNone} ${s.accentStroke}`}
                x={REST.typeBox.x0}
                y={REST.typeBox.y0}
                width={REST.typeBox.x1 - REST.typeBox.x0}
                height={REST.typeBox.y1 - REST.typeBox.y0}
                strokeWidth={1.2}
              />
              {corners(REST.typeBox).map(([cx, cy], i) => (
                <rect key={i} data-part="type-handle" className={s.anchor} x={cx - 2.5} y={cy - 2.5} width={5} height={5} strokeWidth={1.2} />
              ))}
            </g>
            <line x1={292} y1={214} x2={344} y2={214} strokeWidth={2.4} />
            <line className={base.muted} x1={292} y1={223} x2={326} y2={223} strokeWidth={2.2} />
            <line className={base.muted} x1={292} y1={231} x2={316} y2={231} strokeWidth={2.2} />
          </g>
        </g>

        <g data-name="logo-card" className={base.layer} style={layer(14, 2, -7, 4)}>
          <g className={s.logoCard}>
            <rect className={base.shadow} x={288} y={60} width={70} height={84} rx={12} />
            <rect x={282} y={54} width={70} height={84} rx={12} strokeWidth={2.2} />
            <Mark cx={317} cy={90} r={22} disc={s.fBlue} lens={base.fPaper} dot={base.fGreen} strokeWidth={2} />
            <line className={base.muted} x1={304} y1={126} x2={330} y2={126} strokeWidth={2.2} />
          </g>
        </g>

        <g data-name="pencil">
          <g data-part="pencil-shadow" transform={REST.pencilShadow}>
            <path className={base.shadowFill} d={PENCIL_SILHOUETTE} />
          </g>
          <g data-part="pencil" transform={REST.pencil}>
            <rect className={s.fPurple} x={90} y={-7} width={14} height={14} rx={4} strokeWidth={2} />
            <path d="M7 -2.6 L22 -7 L22 7 L7 2.6 Z" strokeWidth={2} />
            <rect className={base.fGreen} x={22} y={-7} width={58} height={14} strokeWidth={2} />
            <rect className={base.fMint} x={24} y={-5.4} width={54} height={2.4} stroke="none" />
            <path d="M23 -2.3 H79 M23 2.3 H79" strokeWidth={1} />
            <rect className={s.fGrey} x={80} y={-7.5} width={12} height={15} strokeWidth={2} />
            <path d="M84 -7.5 V7.5 M88 -7.5 V7.5" strokeWidth={1.2} />
            <path data-name="graphite" className={base.fInk} d="M0 0 L7 -2.6 L7 2.6 Z" strokeWidth={1} />
          </g>
        </g>

        <g data-name="accent-diamond" className={base.layer} style={layer(14)}>
          <path className={base.fGreen} d="M356 300 L362 306 L356 312 L350 306 Z" strokeWidth={1.6} />
        </g>

        {SPARKLES.map((sparkle) => (
          <g key={`${sparkle.x}-${sparkle.y}`} data-name="sparkle" className={base.layer} style={layer(sparkle.depth)}>
            <g transform={`translate(${sparkle.x} ${sparkle.y})`}>
              <g className={s.sparkle}>
                <g className={s.twinkle} style={{ animationDelay: `${sparkle.delay}s` }}>
                  <path className={sparkle.fill} d={sparklePath(sparkle.r)} strokeWidth={1.6} />
                </g>
              </g>
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
