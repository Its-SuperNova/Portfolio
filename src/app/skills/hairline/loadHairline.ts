type HairlineFigure = {
  name: string;
  means: string;
  range: [number, number, number];
  mount: (
    ctx: { stage: HTMLElement; svg: SVGElement; read: { textContent: string } },
    value: number,
  ) => { set: (value: number) => void; destroy: () => void };
};

type HairlineKernel = {
  inject: (root: Document) => void;
  mk: (
    tag: string,
    attrs: Record<string, string>,
    parent: Element,
  ) => SVGElement;
};

declare global {
  interface Window {
    HL?: HairlineKernel;
    hairline?: (figure: HairlineFigure) => void;
    __hairlineFigures?: Record<string, HairlineFigure>;
  }
}

const FIGURE_SRC = {
  lattice: "/hairline/lattice.js",
  sash: "/hairline/sash.js",
  folio: "/hairline/folio.js",
  grove: "/hairline/grove.js",
} as const;

export type CustomFigureName = keyof typeof FIGURE_SRC;

let runtimePromise: Promise<void> | null = null;

function ensureFigureRegistry() {
  window.__hairlineFigures = window.__hairlineFigures ?? {};
  window.hairline = (figure) => {
    window.__hairlineFigures![figure.name] = figure;
  };
}

function loadClassicScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-hairline-src="${src}"]`,
    );
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error(`Failed to load ${src}`)),
        { once: true },
      );
      return;
    }
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.hairlineSrc = src;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
}

async function evaluateFigure(name: CustomFigureName) {
  if (window.__hairlineFigures?.[name]) return;
  const source = await fetch(FIGURE_SRC[name]).then((response) => {
    if (!response.ok) throw new Error(`Failed to load ${FIGURE_SRC[name]}`);
    return response.text();
  });
  ensureFigureRegistry();
  new Function(source)();
  if (!window.__hairlineFigures?.[name]) {
    throw new Error(`Hairline figure ${name} did not register`);
  }
}

function loadRuntime() {
  if (!runtimePromise) {
    runtimePromise = (async () => {
      await loadClassicScript("/hairline/kernel.js");
      if (!window.HL) throw new Error("Hairline kernel did not load");
      ensureFigureRegistry();
      for (const name of Object.keys(FIGURE_SRC) as CustomFigureName[]) {
        await evaluateFigure(name);
      }
    })();
  }
  return runtimePromise;
}

export async function loadHairlineKernel() {
  await loadRuntime();
  if (!window.HL) throw new Error("Hairline kernel did not load");
  return window.HL;
}

export async function loadCustomFigure(name: CustomFigureName) {
  await loadRuntime();
  const figure = window.__hairlineFigures?.[name];
  if (!figure) throw new Error(`Hairline figure ${name} did not register`);
  return figure;
}

export function intensityValue(
  range: [number, number, number],
  intensity: number,
) {
  const [lo, mid, hi] = range;
  const t = Math.min(1, Math.max(0, intensity));
  const value =
    t <= 0.5 ? lo + (t / 0.5) * (mid - lo) : mid + ((t - 0.5) / 0.5) * (hi - mid);
  return Math.round(value * 1000) / 1000;
}
