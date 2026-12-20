/**
 * Sash: a window frame holding four plates — a chrome bar, a nav strip and
 * two content cards. Moving across opens the stack; moving down picks a
 * plate, which lifts and takes the bright edge. At rest the stack is already
 * slightly open. The slider is the open gap.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, unproj,
  spring, stepS, tdone, tset, tval, tween,
  disposer, flatDot, mk, place, pointer, put, register, solid,
} = HL;

const W = 92, D = 64, T = 3.2;
const LAYERS = [
  { y: 0, h: 8, name: "chrome" },
  { y: 0, h: 6, name: "nav" },
  { y: 0, h: 10, name: "pane" },
  { y: 0, h: 10, name: "card" },
];
const REST_GAP = 7;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let gapMax = value;
  const C = Cam(45, 0.5, 1.78);
  fit(C, [[-W / 2 - 8, -D / 2 - 8, -6], [W / 2 + 8, D / 2 + 8, 0], [W / 2, -D / 2, 48], [-W / 2, D / 2, 48]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [fr, fi] = rings(-W / 2 - 8, -D / 2 - 8, W / 2 + 8, D / 2 + 8, 8, 2);
  put(solid(g), prism(P, front, fr, fi, -6, 0));

  const plates = [];
  LAYERS.forEach((L, i) => {
    const inset = i === 0 ? 0 : i === 1 ? 6 : i === 2 ? 4 : 14;
    const y0 = i === 3 ? -D / 2 + 16 : -D / 2 + inset;
    const y1 = i === 1 ? -D / 2 + 18 : D / 2 - inset;
    const [ring, inner] = rings(-W / 2 + inset, y0, W / 2 - inset, y1, 4, 1.1);
    plates.push({ ...L, ring, inner, el: solid(g), z: tween(0), drawn: NaN });
  });
  const dots = [0, 1, 2].map((k) => flatDot(g, C, 1.3, k === 0 ? "dot" : "dot m"));
  plates.slice(1).forEach((p) => g.appendChild(p.el.g));

  const gap = spring(REST_GAP);
  let over = null, pick = -1, drawnGap = NaN;

  function restZ(i, g0) {
    return 2 + i * (T + g0);
  }

  function draw(now) {
    const g0 = gap.x;
    plates.forEach((p, i) => {
      const z0 = restZ(i, g0) + tval(p.z, now);
      if (z0 === p.drawn && g0 === drawnGap) return;
      p.drawn = z0;
      put(p.el, prism(P, front, p.ring, p.inner, z0, z0 + p.h));
    });
    const chromeZ = restZ(0, g0) + tval(plates[0].z, now) + plates[0].h;
    dots.forEach((el, k) => place(el, P(-W / 2 + 12 + k * 7, -D / 2 + 10, chromeZ)));
    drawnGap = g0;
  }

  const B = register(stage, (dt, now) => {
    const movingGap = stepS(gap, dt);
    let moving = movingGap;
    plates.forEach((p) => { if (!tdone(p.z, now)) moving = true; });
    draw(now);
    return moving;
  });
  bag.add(B.unregister);

  function choose(nextPick, xNorm) {
    const now = performance.now();
    gap.t = REST_GAP + clamp(xNorm, 0, 1) * gapMax;
    if (nextPick !== pick) {
      pick = nextPick;
      plates.forEach((p, i) => {
        tset(p.z, i === pick ? 8 : 0, now, Math.abs(i - Math.max(pick, 0)) * 40);
        p.el.sil.classList.toggle("hi", i === pick);
      });
    }
    plates[0].el.sil.classList.toggle("hi", pick < 0);
    read.textContent = pick < 0 ? "rest" : plates[pick].name;
    B.wake();
  }

  plates[0].el.sil.classList.add("hi");
  read.textContent = "rest";
  draw(performance.now());

  const restC = plates.map((p, i) => P(0, 0, restZ(i, REST_GAP) + p.h));
  function hit(pt) {
    let best = 0, dist = 1e9;
    restC.forEach((c, i) => {
      const d = Math.hypot(pt[0] - c[0], pt[1] - c[1]);
      if (d < dist) { dist = d; best = i; }
    });
    return best;
  }

  bag.add(pointer(stage, {
    move: (pt) => {
      over = pt;
      const [wx] = unproj(C, pt[0], pt[1], 0);
      choose(hit(pt), clamp((wx + W / 2) / W, 0, 1));
    },
    leave: () => { over = null; choose(-1, 0); gap.t = REST_GAP; },
  }));
  bag.add(() => svg.replaceChildren());
  return {
    set: (v) => { gapMax = v; if (over) choose(pick, 0.5); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "sash",
  means: "A window of four plates: moving across opens the stack, and the plate under the pointer lifts.",
  rules: [1, 3, 5, 8],
  range: [6, 14, 22],
  tour: [[160, 200], [240, 160], [200, 120], null],
  mount,
});
