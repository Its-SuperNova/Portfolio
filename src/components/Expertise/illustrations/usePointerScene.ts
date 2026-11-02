"use client";
import { useEffect, useRef, type RefObject } from "react";

export type SceneFrame = {
  /** Smoothed pointer position from -1 to 1 on each axis, already scaled by intensity. */
  x: number;
  y: number;
  /** Smoothed hover progress: 0 at rest, 1 while the pointer is over the figure. */
  hover: number;
  /** Staggered stages of `hover` for sequencing: h1 leads, h3 trails. */
  h1: number;
  h2: number;
  h3: number;
};

export type PointerSceneOptions = {
  /** How strongly the figure follows the pointer, 0 (subtle) to 1 (strong). */
  intensity?: number;
  /** Loops through the interaction on its own until the pointer arrives. */
  play?: boolean;
  /** Called every animation frame with the smoothed state, for geometry CSS can't express. */
  onFrame?: (frame: SceneFrame) => void;
};

type Spring = { value: number; velocity: number; target: number };
type SpringConfig = { stiffness: number; damping: number };

const POINTER_SPRING: SpringConfig = { stiffness: 140, damping: 20 };
const HOVER_SPRING: SpringConfig = { stiffness: 80, damping: 15 };
const TAP_SLOP = 10;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const stage = (value: number, start: number, end: number) => {
  const progress = clamp((value - start) / (end - start), 0, 1);
  return 1 - (1 - progress) ** 3;
};

const createSpring = (): Spring => ({ value: 0, velocity: 0, target: 0 });

function stepSpring(spring: Spring, { stiffness, damping }: SpringConfig, dt: number) {
  const force = (spring.target - spring.value) * stiffness - spring.velocity * damping;
  spring.velocity += force * dt;
  spring.value += spring.velocity * dt;
}

function snapSpring(spring: Spring) {
  spring.value = spring.target;
  spring.velocity = 0;
}

const isSettled = (spring: Spring) =>
  Math.abs(spring.target - spring.value) < 0.0005 && Math.abs(spring.velocity) < 0.0005;

/**
 * Drives a pointer-reactive illustration. Writes `--px`, `--py`, `--h`, `--h1`, `--h2` and `--h3`
 * onto the element every frame so SVG groups can be transformed from CSS, and only runs
 * the animation loop while something is still moving.
 */
export function usePointerScene(
  ref: RefObject<HTMLElement | null>,
  { intensity = 0.5, play = false, onFrame }: PointerSceneOptions = {},
) {
  const optionsRef = useRef({ intensity, play });
  const onFrameRef = useRef(onFrame);
  const wakeRef = useRef<() => void>(() => {});

  useEffect(() => {
    onFrameRef.current = onFrame;
  });

  useEffect(() => {
    optionsRef.current = { intensity, play };
    wakeRef.current();
  }, [intensity, play]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const x = createSpring();
    const y = createSpring();
    const hover = createSpring();
    const springs = [x, y, hover];

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduced = reducedQuery.matches;
    let raf = 0;
    let last = 0;
    let engaged = false;
    let visible = true;
    let touchActive = false;
    let touch: { id: number; startX: number; startY: number; wasActive: boolean } | null = null;

    const amplitude = () => 0.25 + clamp(optionsRef.current.intensity, 0, 1) * 1.5;
    const shouldPlay = () => optionsRef.current.play && !engaged && !reduced && visible;

    const render = () => {
      const scale = amplitude();
      const h = hover.value;
      const frame: SceneFrame = {
        x: x.value * scale,
        y: y.value * scale,
        hover: h,
        h1: stage(h, 0, 0.55),
        h2: stage(h, 0.2, 0.8),
        h3: stage(h, 0.45, 1),
      };
      el.style.setProperty("--px", frame.x.toFixed(4));
      el.style.setProperty("--py", frame.y.toFixed(4));
      el.style.setProperty("--h", frame.hover.toFixed(4));
      el.style.setProperty("--h1", frame.h1.toFixed(4));
      el.style.setProperty("--h2", frame.h2.toFixed(4));
      el.style.setProperty("--h3", frame.h3.toFixed(4));
      onFrameRef.current?.(frame);
    };

    const tick = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;

      if (shouldPlay()) {
        const t = now / 1000;
        x.target = Math.sin(t * 0.7) * 0.8;
        y.target = Math.sin(t * 1.1 + 1) * 0.5;
        hover.target = Math.sin(t * 0.45) > -0.1 ? 1 : 0;
      }

      if (reduced) springs.forEach(snapSpring);
      else {
        stepSpring(x, POINTER_SPRING, dt);
        stepSpring(y, POINTER_SPRING, dt);
        stepSpring(hover, HOVER_SPRING, dt);
      }
      render();

      if (shouldPlay() || !springs.every(isSettled)) raf = requestAnimationFrame(tick);
      else {
        raf = 0;
        last = 0;
      }
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const aim = (clientX: number, clientY: number) => {
      if (reduced) return;
      const rect = el.getBoundingClientRect();
      x.target = clamp(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      y.target = clamp(((clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
    };

    const engage = (e: PointerEvent) => {
      engaged = true;
      hover.target = 1;
      aim(e.clientX, e.clientY);
      wake();
    };

    const release = () => {
      engaged = false;
      touchActive = false;
      x.target = 0;
      y.target = 0;
      hover.target = 0;
      wake();
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType !== "touch") engage(e);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "touch") engage(e);
      else if (touch && touch.id === e.pointerId) {
        aim(e.clientX, e.clientY);
        wake();
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== "touch") release();
    };

    // Touch has no hover: a tap toggles the engaged pose and a drag steers it.
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      touch = { id: e.pointerId, startX: e.clientX, startY: e.clientY, wasActive: touchActive };
      touchActive = true;
      engage(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!touch || touch.id !== e.pointerId) return;
      const moved = Math.hypot(e.clientX - touch.startX, e.clientY - touch.startY);
      if (touch.wasActive && moved < TAP_SLOP) release();
      touch = null;
    };

    // Fires when the browser takes the gesture over for scrolling.
    const onPointerCancel = (e: PointerEvent) => {
      if (!touch || touch.id !== e.pointerId) return;
      touch = null;
      release();
    };

    const onDocumentPointerDown = (e: PointerEvent) => {
      if (touchActive && !el.contains(e.target as Node)) release();
    };

    const onReducedChange = () => {
      reduced = reducedQuery.matches;
      if (reduced) {
        x.target = 0;
        y.target = 0;
      }
      wake();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    observer.observe(el);

    const passive = { passive: true } as const;
    el.addEventListener("pointerenter", onPointerEnter, passive);
    el.addEventListener("pointermove", onPointerMove, passive);
    el.addEventListener("pointerleave", onPointerLeave, passive);
    el.addEventListener("pointerdown", onPointerDown, passive);
    el.addEventListener("pointerup", onPointerUp, passive);
    el.addEventListener("pointercancel", onPointerCancel, passive);
    document.addEventListener("pointerdown", onDocumentPointerDown, passive);
    reducedQuery.addEventListener("change", onReducedChange);

    render();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = () => {};
      observer.disconnect();
      el.removeEventListener("pointerenter", onPointerEnter);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onPointerLeave);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerCancel);
      document.removeEventListener("pointerdown", onDocumentPointerDown);
      reducedQuery.removeEventListener("change", onReducedChange);
    };
  }, [ref]);
}
