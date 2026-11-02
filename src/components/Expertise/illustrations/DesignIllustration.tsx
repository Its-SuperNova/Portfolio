"use client";
import { useCallback, useId, useRef, type CSSProperties } from "react";
import base from "./illustration.module.scss";
import s from "./DesignIllustration.module.scss";
import { usePointerScene, type SceneFrame } from "./usePointerScene";

type DesignIllustrationProps = {
  /** How strongly the figure follows the pointer, 0 (subtle) to 1 (strong). */
  intensity?: number;
  /** Loops through the hover animation on its own until the pointer arrives. */
  play?: boolean;
  label?: string;
  className?: string;
};

type Point = readonly [number, number];
type Motion = Pick<SceneFrame, "x" | "y" | "h1" | "h2" | "h3">;

const P0: Point = [222, 256];
const P1: Point = [254, 206];
const P2: Point = [288, 146];
const SELECTION = { x: 112, y: 146, size: 40 };
const STYLUS_TIP: Point = [288, 146];
const STYLUS_ANGLE = 55;

const ARROW = "M0 0 L0 15 L3.8 11.6 L6.4 17.4 L9 16.2 L6.5 10.6 L11.4 10.6 Z";
const STYLUS_SILHOUETTE = "M0 0 L24 -7 L142 -7 Q148 -7 148 0 Q148 7 142 7 L24 7 Z";

const SWATCHES = [
  { cx: 263, fill: base.fGreen, lift: -4 },
  { cx: 284, fill: base.fMint, lift: -2 },
  { cx: 305, fill: base.fLavender, lift: -5 },
  { cx: 326, fill: base.fPeriwinkle, lift: -3 },
];

const LAYERS = [
  { x: 46, y: 268, fill: base.fPeriwinkle, depth: 15, sx: -6, sy: -18, lift: 4 },
  { x: 40, y: 284, fill: base.fLavender, depth: 12, sx: -3, sy: -9, lift: 2 },
  { x: 34, y: 300, fill: base.fGreen, depth: 10, sx: 0, sy: 0, lift: 0 },
];

const SPARKLES = [
  { x: 226, y: 56, r: 10, fill: base.fLavender, depth: 20, delay: 0 },
  { x: 350, y: 150, r: 6, fill: base.fInk, depth: 20, delay: 0.8 },
  { x: 350, y: 326, r: 9, fill: base.fGreen, depth: 18, delay: 1.6 },
  { x: 186, y: 334, r: 6, fill: base.fPeriwinkle, depth: 22, delay: 2.4 },
];

const round = (n: number) => Math.round(n * 100) / 100;
const pt = ([px, py]: Point) => `${round(px)} ${round(py)}`;

const layer = (depth: number, sx = 0, sy = 0, lift = 0) =>
  ({ "--depth": depth, "--sx": sx, "--sy": sy, "--lift": lift }) as CSSProperties;

function sparklePath(r: number) {
  const k = round(r * 0.28);
  return `M0 ${-r} C${k} ${-k} ${k} ${-k} ${r} 0 C${k} ${k} ${k} ${k} 0 ${r} C${-k} ${k} ${-k} ${k} ${-r} 0 C${-k} ${-k} ${-k} ${-k} 0 ${-r} Z`;
}

function selectionHandles({ x0, y0, x1, y1 }: { x0: number; y0: number; x1: number; y1: number }): Point[] {
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2;
  return [[x0, y0], [mx, y0], [x1, y0], [x1, my], [x1, y1], [mx, y1], [x0, y1], [x0, my]];
}

/** Everything in the figure that is computed rather than transformed from CSS. */
function geometry({ x, y, h1, h2, h3 }: Motion) {
  // The smooth middle node drifts toward the pointer while its handles swing and stretch.
  const mid: Point = [P1[0] + x * 5, P1[1] + y * 5];
  const angle = ((-30 + x * 16 - y * 8 - h2 * 16) * Math.PI) / 180;
  const length = 18 + h2 * 12 + Math.abs(x) * 3;
  const hx = Math.cos(angle) * length;
  const hy = Math.sin(angle) * length;
  const c1: Point = [P0[0] + x * 3, P0[1] - 20 - h1 * 12];
  const c2: Point = [mid[0] - hx, mid[1] - hy];
  const c3: Point = [mid[0] + hx, mid[1] + hy];
  const c4: Point = [P2[0] - x * 3, P2[1] + 18 + h3 * 12];
  const curve = `M${pt(P0)} C${pt(c1)} ${pt(c2)} ${pt(mid)} C${pt(c3)} ${pt(c4)} ${pt(P2)}`;

  // The cursor grabs the bottom-right handle and drags the selection larger.
  const grow = h3 * 8;
  const box = {
    x0: SELECTION.x,
    y0: SELECTION.y,
    x1: SELECTION.x + SELECTION.size + grow + x * 1.5,
    y1: SELECTION.y + SELECTION.size + grow + y * 1.5,
  };
  const drift = 1 - h3;
  const cursor = {
    x: box.x1 + (12 + x * 6) * drift,
    y: box.y1 + (12 + y * 6) * drift,
    scale: 1 - h3 * 0.1,
  };

  return { curve, mid, c1, c2, c3, c4, box, cursor, trace: h2 };
}

const REST = geometry({ x: 0, y: 0, h1: 0, h2: 0, h3: 0 });
const cursorTransform = ({ x, y, scale }: typeof REST.cursor) =>
  `translate(${round(x)} ${round(y)}) scale(${round(scale)})`;

export default function DesignIllustration({
  intensity = 0.5,
  play = false,
  label = "A drawing tablet with a stylus, a pen-tool curve, a colour palette and floating design layers",
  className,
}: DesignIllustrationProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/:/g, "");
  const dotsId = `${uid}-dots`;
  const artboardClipId = `${uid}-artboard`;

  const onFrame = useCallback((frame: SceneFrame) => {
    const svg = svgRef.current;
    if (!svg) return;
    const part = (name: string) => svg.querySelector(`[data-part="${name}"]`);
    const set = (el: Element | null, attrs: Record<string, string | number>) => {
      if (!el) return;
      for (const key in attrs) el.setAttribute(key, String(attrs[key]));
    };

    const g = geometry(frame);
    set(part("curve"), { d: g.curve });
    set(part("trace"), {
      d: g.curve,
      "stroke-dashoffset": round(1 - g.trace),
      opacity: g.trace > 0.005 ? 1 : 0,
    });
    set(part("handle-start"), { x2: round(g.c1[0]), y2: round(g.c1[1]) });
    set(part("handle-mid"), { x1: round(g.c2[0]), y1: round(g.c2[1]), x2: round(g.c3[0]), y2: round(g.c3[1]) });
    set(part("handle-end"), { x2: round(g.c4[0]), y2: round(g.c4[1]) });
    [g.c1, g.c2, g.c3, g.c4].forEach(([cx, cy], i) => set(part(`knob-${i}`), { cx: round(cx), cy: round(cy) }));
    set(part("anchor-mid"), { x: round(g.mid[0] - 3.5), y: round(g.mid[1] - 3.5) });

    const { x0, y0, x1, y1 } = g.box;
    set(part("selection"), { x: x0, y: y0, width: round(x1 - x0), height: round(y1 - y0) });
    svg.querySelectorAll('[data-part="selection-handle"]').forEach((el, i) => {
      const [hx, hy] = selectionHandles(g.box)[i];
      set(el, { x: round(hx - 3), y: round(hy - 3) });
    });
    set(part("sun"), {
      cx: round((x0 + x1) / 2),
      cy: round((y0 + y1) / 2),
      r: round(Math.min(x1 - x0, y1 - y0) / 2 - 4),
    });
    set(part("cursor"), { transform: cursorTransform(g.cursor) });
  }, []);

  usePointerScene(rootRef, { intensity, play, onFrame });

  const restBox = REST.box;

  return (
    <div ref={rootRef} className={`${base.root} ${className ?? ""}`} role="img" aria-label={label}>
      <svg ref={svgRef} viewBox="24 19 360 360" aria-hidden="true" focusable="false">
        <defs>
          <pattern id={dotsId} x={80} y={110} width={12} height={12} patternUnits="userSpaceOnUse">
            <circle className={base.fMistDeep} cx={6} cy={6} r={1} stroke="none" />
          </pattern>
          <clipPath id={artboardClipId}>
            <rect x={100} y={128} width={104} height={100} />
          </clipPath>
        </defs>

        <g data-name="tablet" className={base.layer} style={layer(3, -2, -2, 2)}>
          <rect className={base.shadow} x={72} y={102} width={252} height={194} rx={22} />
          <rect className={base.fInk} x={262} y={92.5} width={28} height={6} rx={3} stroke="none" />
          <rect x={66} y={96} width={252} height={194} rx={22} strokeWidth={2.5} />
          <circle className={base.fInk} cx={192} cy={103} r={2.2} stroke="none" />
          <rect className={base.fMist} x={80} y={110} width={224} height={166} rx={10} strokeWidth={2} />
          <rect x={80} y={110} width={224} height={166} rx={10} fill={`url(#${dotsId})`} stroke="none" />
        </g>

        <g data-name="canvas" className={base.layer} style={layer(6)}>
          <g data-name="artboard">
            <rect className={base.fPeriwinkle} x={100} y={115} width={7} height={7} rx={1.5} strokeWidth={1.4} />
            <line className={base.muted} x1={112} y1={118.5} x2={138} y2={118.5} strokeWidth={2.2} />
            <rect className={base.shadow} x={104} y={132} width={104} height={100} />
            <rect x={100} y={128} width={104} height={100} stroke="none" />
            <g clipPath={`url(#${artboardClipId})`}>
              <path
                className={base.fMint}
                d="M96 232 L96 200 C120 184 146 188 164 200 C178 209 192 206 208 196 L208 232 Z"
                strokeWidth={2}
              />
              <path className={base.fGreen} d="M150 232 C166 214 186 212 208 220 L208 232 Z" strokeWidth={2} />
            </g>
            <circle data-part="sun" className={base.fLavender} cx={132} cy={166} r={16} strokeWidth={2} />
            <rect className={base.fNone} x={100} y={128} width={104} height={100} strokeWidth={2} />
          </g>

          <g data-name="selection">
            <rect
              data-part="selection"
              className={`${base.fNone} ${s.selection}`}
              x={restBox.x0}
              y={restBox.y0}
              width={restBox.x1 - restBox.x0}
              height={restBox.y1 - restBox.y0}
              strokeWidth={1.4}
            />
            {selectionHandles(restBox).map(([hx, hy], i) => (
              <rect
                key={i}
                data-part="selection-handle"
                className={s.selectionHandle}
                x={hx - 3}
                y={hy - 3}
                width={6}
                height={6}
                strokeWidth={1.4}
              />
            ))}
          </g>

          <g data-name="pen-path">
            <path data-part="curve" className={base.fNone} d={REST.curve} strokeWidth={2.6} />
            <path
              data-part="trace"
              className={`${base.fNone} ${s.trace}`}
              d={REST.curve}
              pathLength={1}
              strokeDasharray="1 1"
              strokeDashoffset={1}
              strokeWidth={3.4}
              opacity={0}
            />
            <line data-part="handle-start" className={s.handleLine} x1={P0[0]} y1={P0[1]} x2={REST.c1[0]} y2={REST.c1[1]} strokeWidth={1.3} />
            <line data-part="handle-mid" className={s.handleLine} x1={REST.c2[0]} y1={REST.c2[1]} x2={REST.c3[0]} y2={REST.c3[1]} strokeWidth={1.3} />
            <line data-part="handle-end" className={s.handleLine} x1={P2[0]} y1={P2[1]} x2={REST.c4[0]} y2={REST.c4[1]} strokeWidth={1.3} />
            {[REST.c1, REST.c2, REST.c3, REST.c4].map(([cx, cy], i) => (
              <circle key={i} data-part={`knob-${i}`} cx={cx} cy={cy} r={3} strokeWidth={1.5} />
            ))}
            <rect x={P0[0] - 3.5} y={P0[1] - 3.5} width={7} height={7} strokeWidth={1.8} />
            <rect
              data-part="anchor-mid"
              className={base.fPeriwinkle}
              x={REST.mid[0] - 3.5}
              y={REST.mid[1] - 3.5}
              width={7}
              height={7}
              strokeWidth={1.8}
            />
            <rect x={P2[0] - 3.5} y={P2[1] - 3.5} width={7} height={7} strokeWidth={1.8} />
          </g>

          <g data-part="cursor" transform={cursorTransform(REST.cursor)}>
            <path className={s.cursor} d={ARROW} strokeWidth={1.4} />
          </g>
        </g>

        <g data-name="toolbar" className={base.layer} style={layer(10)}>
          <rect className={base.shadow} x={49} y={137} width={36} height={106} rx={12} />
          <rect x={44} y={132} width={36} height={106} rx={12} strokeWidth={2.2} />
          <path className={base.fInk} d="M56.5 143 L56.5 157 L60 154 L62.6 159.6 L65 158.6 L62.5 153 L67 153 Z" stroke="none" />
          <g data-name="pen-tool" className={s.penTool}>
            <rect className={base.fGreen} x={50} y={173} width={24} height={24} rx={7} strokeWidth={1.8} />
            <g className={s.penNib}>
              <path d="M62 177 L68.5 185 L65 193 L59 193 L55.5 185 Z" strokeWidth={1.6} />
              <line x1={62} y1={178} x2={62} y2={186} strokeWidth={1.4} />
              <circle className={base.fInk} cx={62} cy={187} r={1.5} stroke="none" />
            </g>
          </g>
          <rect className={base.fNone} x={55} y={213} width={14} height={14} rx={2.5} strokeWidth={1.8} />
        </g>

        {LAYERS.map((card) => (
          <g
            key={card.y}
            data-name="layer-card"
            className={base.layer}
            style={layer(card.depth, card.sx, card.sy, card.lift)}
          >
            <rect className={base.shadow} x={card.x + 4} y={card.y + 4} width={104} height={30} rx={8} />
            <rect x={card.x} y={card.y} width={104} height={30} rx={8} strokeWidth={2} />
            <rect className={card.fill} x={card.x + 8} y={card.y + 7} width={16} height={16} rx={4} strokeWidth={1.6} />
            <line x1={card.x + 32} y1={card.y + 12} x2={card.x + 78} y2={card.y + 12} strokeWidth={2.4} />
            <line className={base.muted} x1={card.x + 32} y1={card.y + 20} x2={card.x + 62} y2={card.y + 20} strokeWidth={2.4} />
          </g>
        ))}

        <g data-name="palette" className={base.layer} style={layer(12, 0, -5, 3)}>
          <rect className={base.shadow} x={249} y={67} width={116} height={36} rx={18} />
          <rect x={244} y={62} width={116} height={36} rx={18} strokeWidth={2.2} />
          {SWATCHES.map((swatch) => (
            <circle
              key={swatch.cx}
              className={`${s.swatch} ${swatch.fill}`}
              style={{ "--lift-y": swatch.lift } as CSSProperties}
              cx={swatch.cx}
              cy={80}
              r={8}
              strokeWidth={1.8}
            />
          ))}
          <circle className={`${base.fNone} ${s.paletteRing}`} cx={263} cy={80} r={11.5} strokeWidth={1.6} />
          <path className={base.muted} d="M345 75 V85 M340 80 H350" strokeWidth={2} />
        </g>

        <g data-name="stylus" className={s.stylus}>
          <g className={s.stylusShadow}>
            <path
              className={base.shadowFill}
              transform={`translate(${STYLUS_TIP[0] + 5} ${STYLUS_TIP[1] + 5}) rotate(${STYLUS_ANGLE})`}
              d={STYLUS_SILHOUETTE}
            />
          </g>
          <g transform={`translate(${STYLUS_TIP[0]} ${STYLUS_TIP[1]}) rotate(${STYLUS_ANGLE})`}>
            <rect className={base.fInk} x={62} y={-10} width={12} height={4} rx={2} stroke="none" />
            <path d="M8 -2.4 L24 -7 L24 7 L8 2.4 Z" strokeWidth={2} />
            <rect x={24} y={-7} width={108} height={14} rx={2} strokeWidth={2} />
            <rect className={base.fPeriwinkle} x={28} y={-7} width={24} height={14} strokeWidth={2} />
            <path d="M34 -7 V7 M40 -7 V7 M46 -7 V7" strokeWidth={1.2} />
            <line className={base.muted} x1={78} y1={2.5} x2={124} y2={2.5} strokeWidth={2} />
            <rect className={base.fGreen} x={130} y={-7} width={18} height={14} rx={6} strokeWidth={2} />
            <path data-name="nib" className={base.fInk} d="M0 0 L8 -2.4 L8 2.4 Z" strokeWidth={1} />
          </g>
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
