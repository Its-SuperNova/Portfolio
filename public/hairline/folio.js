/**
 * Folio: a drawing board with three overlapping frames and two alignment
 * rails. The frame under the pointer lifts; the others shift aside, staggered
 * from it. At rest the frames sit unevenly and one rail is bright. The slider
 * is the stagger, in ms.
 */
const {
  Cam, facing, fit, prism, proj, rings,
  tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const FRAMES = [
  { x: -28, y: -18, w: 70, d: 48, name: "back" },
  { x: -6, y: -4, w: 70, d: 48, name: "mid" },
  { x: 16, y: 12, w: 70, d: 48, name: "front" },
];
const REST_Z = [2, 6, 11];
const LIFT = 12;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;
  const C = Cam(45, 0.5, 1.7);
  fit(C, [[-70, -58, 0], [78, 62, 0], [78, -58, 0], [-70, 62, 28]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [br, bi] = rings(-70, -58, 78, 62, 9, 2);
  put(solid(g), prism(P, front, br, bi, -5, 0));

  const rails = [
    rings(-62, -50, 70, -46, 1.2, 0.5),
    rings(-62, 54, 70, 58, 1.2, 0.5),
  ].map(([ring, inner]) => {
    const el = solid(g);
    put(el, prism(P, front, ring, inner, 0, 1.6));
    return el;
  });

  const frames = FRAMES.map((f, i) => {
    const [ring, inner] = rings(f.x, f.y, f.x + f.w, f.y + f.d, 4, 1.1);
    const [chip, chipIn] = rings(f.x + 8, f.y + 8, f.x + 28, f.y + 18, 2, 0.6);
    return { ...f, ring, inner, chip, chipIn, el: solid(g), mark: solid(g), z: tween(REST_Z[i]), drawn: NaN };
  });

  const restC = frames.map((f, i) => P(f.x + f.w / 2, f.y + f.d / 2, REST_Z[i] + 3));
  function hit([sx, sy]) {
    let best = -1, dist = 46;
    restC.forEach((c, i) => {
      const d = Math.hypot(sx - c[0], sy - c[1]);
      if (d < dist) { dist = d; best = i; }
    });
    return best;
  }

  function draw(i, z) {
    const f = frames[i];
    if (z === f.drawn) return;
    f.drawn = z;
    put(f.el, prism(P, front, f.ring, f.inner, z, z + 3.2));
    put(f.mark, prism(P, front, f.chip, f.chipIn, z + 3.2, z + 5.4));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    frames.forEach((f, i) => { draw(i, tval(f.z, now)); if (!tdone(f.z, now)) moving = true; });
    return moving;
  });
  bag.add(B.unregister);

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : Math.max(act, 0);
    act = a;
    frames.forEach((f, i) => {
      const delay = Math.abs(i - from) * stag;
      const z = a < 0 ? REST_Z[i] : i === a ? REST_Z[i] + LIFT : REST_Z[i] + (i < a ? -2 : 2);
      tset(f.z, z, now, delay);
      f.el.sil.classList.toggle("hi", i === a);
    });
    rails[0].sil.classList.toggle("hi", a < 0);
    read.textContent = a < 0 ? "rest" : frames[a].name;
    B.wake();
  }

  frames.forEach((f, i) => draw(i, REST_Z[i]));
  rails[0].sil.classList.add("hi");
  read.textContent = "rest";

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "folio",
  means: "Three frames on a board: the one under the pointer lifts, and the others shift aside.",
  rules: [1, 2, 5, 9],
  range: [0, 40, 90],
  tour: [[170, 180], [210, 150], [250, 130], null],
  mount,
});
