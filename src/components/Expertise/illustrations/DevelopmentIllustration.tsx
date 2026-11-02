"use client";
import {
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import base from "./illustration.module.scss";
import s from "./DevelopmentIllustration.module.scss";
import { usePointerScene } from "./usePointerScene";

type DevelopmentIllustrationProps = {
  /** How strongly the figure follows the pointer, 0 (subtle) to 1 (strong). */
  intensity?: number;
  /** Loops through the hover animation on its own until the pointer arrives. */
  play?: boolean;
  label?: string;
  className?: string;
};

type KeyTone = "plain" | "lavender" | "blue" | "green" | "enter";
type Glyph = "star" | "enter";
type Key = { w: number; name: string; tone?: KeyTone; glyph?: Glyph };

const CASE = { x: 56, y: 160, w: 244, h: 140, lip: 12 };
const KEY_SIZE = 24;
const KEY_GAP = 4;
const KEY_ORIGIN = { x: CASE.x + 12, y: CASE.y + 12 };
const KEYBOARD_PIVOT = { x: 178, y: 230 };
const KEYBOARD_ANGLE = -6;

// Every row is 220 units wide: key widths plus a 4 unit gap between keys.
const ROWS: Key[][] = [
  [
    { w: 24, name: "Escape", tone: "lavender" },
    { w: 24, name: "1", glyph: "star" },
    { w: 24, name: "2", glyph: "star" },
    { w: 24, name: "3" },
    { w: 24, name: "4" },
    { w: 24, name: "5", glyph: "star" },
    { w: 24, name: "6", tone: "blue" },
    { w: 24, name: "7" },
  ],
  [
    { w: 36, name: "Tab" },
    { w: 24, name: "Q" },
    { w: 24, name: "W", tone: "lavender", glyph: "star" },
    { w: 24, name: "E" },
    { w: 24, name: "R", glyph: "star" },
    { w: 24, name: "T" },
    { w: 40, name: "Backspace" },
  ],
  [
    { w: 44, name: "Caps Lock" },
    { w: 24, name: "A", glyph: "star" },
    { w: 24, name: "S" },
    { w: 24, name: "D", tone: "blue" },
    { w: 24, name: "F" },
    { w: 60, name: "Enter", tone: "enter", glyph: "enter" },
  ],
  [
    { w: 36, name: "Control" },
    { w: 24, name: "Alt" },
    { w: 96, name: "Space" },
    { w: 24, name: "Meta" },
    { w: 24, name: "Fn", tone: "green" },
  ],
];

const KEYS = ROWS.flatMap((row, r) => {
  let x = KEY_ORIGIN.x;
  return row.map((key, i) => {
    const placed = { ...key, x, y: KEY_ORIGIN.y + r * (KEY_SIZE + KEY_GAP), id: `${r}-${i}` };
    x += key.w + KEY_GAP;
    return placed;
  });
});

const TONES: Record<KeyTone, string> = {
  plain: s.tonePlain,
  lavender: s.toneLavender,
  blue: s.toneBlue,
  green: s.toneGreen,
  enter: s.toneEnter,
};

// A press always shows for at least this long, so a quick click still reads.
const MIN_PRESS_MS = 120;

/** The illustrated key a physical key lands on: named keys map to themselves, anything else to a stable key. */
function keyIdFor(key: string) {
  const name = key === " " ? "Space" : key.length === 1 ? key.toUpperCase() : key;
  const named = KEYS.find((k) => k.name === name);
  if (named) return named.id;
  if (key.length !== 1) return null;
  return KEYS[key.charCodeAt(0) % KEYS.length].id;
}

const GLYPHS: Record<Glyph, string> = {
  star: "M0 -3.6 V3.6 M-3.1 -1.8 L3.1 1.8 M-3.1 1.8 L3.1 -1.8",
  enter: "M6 -4.5 V1.5 H-6 M-3 -1.5 L-6 1.5 L-3 4.5",
};

const MOUSE_BODY = "M0 -31 C14 -31 20 -20 20 -4 V10 C20 24 12 31 0 31 C-12 31 -20 24 -20 10 V-4 C-20 -20 -14 -31 0 -31 Z";

const TERMINAL = { x: 96, y: 60, w: 150, h: 92 };

const SPARKLES = [
  { x: 336, y: 108, r: 9, fill: s.fLavender, depth: 18, delay: 0 },
  { x: 290, y: 56, r: 5, fill: base.fInk, depth: 14, delay: 1.4 },
  { x: 104, y: 344, r: 7, fill: s.fGreen, depth: 12, delay: 2.3 },
];

const layer = (depth: number, sx = 0, sy = 0, lift = 0) =>
  ({ "--depth": depth, "--sx": sx, "--sy": sy, "--lift": lift }) as CSSProperties;

function sparklePath(r: number) {
  const k = Math.round(r * 0.28 * 100) / 100;
  return `M0 ${-r} C${k} ${-k} ${k} ${-k} ${r} 0 C${k} ${k} ${k} ${k} 0 ${r} C${-k} ${k} ${-k} ${k} ${-r} 0 C${-k} ${-k} ${-k} ${-k} 0 ${-r} Z`;
}

export default function DevelopmentIllustration({
  intensity = 0.5,
  play = false,
  label = "A keyboard with a purple Enter key, a computer mouse and a terminal window",
  className,
}: DevelopmentIllustrationProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const keysRef = useRef<SVGGElement>(null);
  const pointerKeyRef = useRef<string | null>(null);
  const pressRef = useRef(new Map<string, { at: number; timer: number }>());

  usePointerScene(rootRef, { intensity, play });

  useEffect(() => {
    const presses = pressRef.current;
    return () => presses.forEach(({ timer }) => window.clearTimeout(timer));
  }, []);

  const findKey = (id: string) => keysRef.current?.querySelector(`[data-key="${id}"]`) ?? null;

  const pressKey = useCallback((id: string) => {
    const el = keysRef.current?.querySelector(`[data-key="${id}"]`);
    if (!el) return;
    window.clearTimeout(pressRef.current.get(id)?.timer);
    pressRef.current.set(id, { at: performance.now(), timer: 0 });
    el.setAttribute("data-pressed", "");
  }, []);

  const releaseKey = useCallback((id: string) => {
    const press = pressRef.current.get(id);
    if (!press) return;
    window.clearTimeout(press.timer);
    const wait = Math.max(0, MIN_PRESS_MS - (performance.now() - press.at));
    press.timer = window.setTimeout(() => {
      keysRef.current?.querySelector(`[data-key="${id}"]`)?.removeAttribute("data-pressed");
      pressRef.current.delete(id);
    }, wait);
  }, []);

  const keyIdAt = (target: EventTarget | null) =>
    target instanceof Element ? (target.closest("[data-key]")?.getAttribute("data-key") ?? null) : null;

  const releasePointerKey = () => {
    if (pointerKeyRef.current) releaseKey(pointerKeyRef.current);
    pointerKeyRef.current = null;
  };

  const onKeyPointerDown = (e: ReactPointerEvent<SVGGElement>) => {
    if (e.button !== 0) return;
    const id = keyIdAt(e.target);
    if (!id) return;
    releasePointerKey();
    pointerKeyRef.current = id;
    pressKey(id);
  };

  const onKeyPointerOut = (e: ReactPointerEvent<SVGGElement>) => {
    const id = pointerKeyRef.current;
    if (id && !findKey(id)?.contains(e.relatedTarget as Node | null)) releasePointerKey();
  };

  const onKeyDown = (e: ReactKeyboardEvent<SVGGElement>) => {
    if (e.key === "Tab" || e.ctrlKey || e.metaKey || e.altKey) return;
    const id = keyIdFor(e.key);
    if (!id) return;
    e.preventDefault();
    if (!e.repeat) pressKey(id);
  };

  const onKeyUp = (e: ReactKeyboardEvent<SVGGElement>) => {
    const id = keyIdFor(e.key);
    if (id) releaseKey(id);
  };

  return (
    <div ref={rootRef} className={`${base.root} ${className ?? ""}`} role="group" aria-label={label}>
      <svg className={s.theme} viewBox="24 9 360 360" focusable="false">
        <g data-name="terminal" className={base.layer} style={layer(4, -4, -6, 2)}>
          <g transform={`translate(${TERMINAL.x} ${TERMINAL.y})`}>
            <rect className={base.shadow} x={6} y={6} width={TERMINAL.w} height={TERMINAL.h} rx={10} />
            <rect x={0} y={0} width={TERMINAL.w} height={TERMINAL.h} rx={10} strokeWidth={2.2} />
            <line x1={0} y1={18} x2={TERMINAL.w} y2={18} strokeWidth={2} />
            {[s.fPurple, s.fBlue, s.fGreen].map((fill, i) => (
              <circle key={i} className={fill} cx={13 + i * 10} cy={9} r={2.8} strokeWidth={1.2} />
            ))}
            <path className={`${base.fNone} ${s.purpleStroke}`} d="M12 29 L16 32.5 L12 36" strokeWidth={2} />
            <line x1={23} y1={32.5} x2={80} y2={32.5} strokeWidth={2.4} />
            <line className={s.lavenderStroke} x1={12} y1={44} x2={112} y2={44} strokeWidth={2.4} />
            <line className={s.blueStroke} x1={12} y1={54} x2={80} y2={54} strokeWidth={2.4} />
            <g data-name="prompt">
              <path className={`${base.fNone} ${s.purpleStroke}`} d="M12 65 L16 68.5 L12 72" strokeWidth={2} />
              <line className={s.typed} x1={23} y1={68.5} x2={69} y2={68.5} strokeWidth={2.4} />
              <g className={s.cursorTrack}>
                <rect className={`${s.fGreen} ${s.cursor}`} x={23} y={73} width={9} height={2.6} stroke="none" />
              </g>
            </g>
          </g>
        </g>

        <g
          data-name="keyboard"
          className={`${base.layer} ${s.keyboard}`}
          style={layer(7, 0, -3, 3)}
          tabIndex={0}
          role="img"
          aria-label="Keyboard. Type while it is focused to press its keys."
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
          onBlur={() => KEYS.forEach((key) => releaseKey(key.id))}
        >
          <g className={s.keyboardTilt}>
            <g transform={`rotate(${KEYBOARD_ANGLE} ${KEYBOARD_PIVOT.x} ${KEYBOARD_PIVOT.y})`}>
              <rect className={base.shadow} x={CASE.x + 7} y={CASE.y + 7} width={CASE.w} height={CASE.h} rx={14} />
              <rect className={s.focusRing} x={CASE.x - 5} y={CASE.y - 5} width={CASE.w + 10} height={CASE.h + 10} rx={18} strokeWidth={2} />
              <rect x={CASE.x} y={CASE.y} width={CASE.w} height={CASE.h} rx={14} stroke="none" />
              <path
                className={s.fGrey}
                d={`M${CASE.x} ${CASE.y + CASE.h - CASE.lip} H${CASE.x + CASE.w} V${CASE.y + CASE.h - 14} Q${CASE.x + CASE.w} ${CASE.y + CASE.h} ${CASE.x + CASE.w - 14} ${CASE.y + CASE.h} H${CASE.x + 14} Q${CASE.x} ${CASE.y + CASE.h} ${CASE.x} ${CASE.y + CASE.h - 14} Z`}
                stroke="none"
              />
              <line x1={CASE.x} y1={CASE.y + CASE.h - CASE.lip} x2={CASE.x + CASE.w} y2={CASE.y + CASE.h - CASE.lip} strokeWidth={2} />
              <rect className={base.fNone} x={CASE.x} y={CASE.y} width={CASE.w} height={CASE.h} rx={14} strokeWidth={2.5} />

              <g
                data-name="keys"
                ref={keysRef}
                onPointerDown={onKeyPointerDown}
                onPointerUp={releasePointerKey}
                onPointerCancel={releasePointerKey}
                onPointerOut={onKeyPointerOut}
              >
                {KEYS.map((key) => {
                  const topH = KEY_SIZE - 7.5;
                  return (
                    <g key={key.id} className={`${s.key} ${TONES[key.tone ?? "plain"]}`} data-key={key.id} data-name={key.name}>
                      <rect className={s.keySkirt} x={key.x} y={key.y} width={key.w} height={KEY_SIZE} rx={4} strokeWidth={1.6} />
                      <g className={s.keyTop}>
                        <rect className={s.keyFace} x={key.x + 2.5} y={key.y + 1.5} width={key.w - 5} height={topH} rx={3} strokeWidth={1.3} />
                        {key.glyph && (
                          <path
                            className={base.fNone}
                            transform={`translate(${key.x + key.w / 2} ${key.y + 1.5 + topH / 2})`}
                            d={GLYPHS[key.glyph]}
                            strokeWidth={1.7}
                          />
                        )}
                      </g>
                    </g>
                  );
                })}
              </g>
            </g>
          </g>
        </g>

        <g data-name="mouse" className={base.layer} style={layer(8, 3, 4, 2)}>
          <g transform="translate(332 282) rotate(14)">
            <g className={s.mouse}>
              <path className={base.shadowFill} transform="translate(5 5)" d={MOUSE_BODY} />
              <path d={MOUSE_BODY} strokeWidth={2.4} />
              <path className={base.fNone} d="M-20 -4 Q0 1 20 -4 M0 -31 V-1.5" strokeWidth={1.8} />
              <g className={s.wheel}>
                <rect className={s.fGreen} x={-3} y={-24} width={6} height={11} rx={3} strokeWidth={1.6} />
              </g>
            </g>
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
