/**
 * Grove: a board holding a tree of seven blocks — a root, two branches and
 * four leaves. The block under the pointer rises, and the path back to the
 * root rises after it. At rest the root is tallest and one leaf is already
 * lifted. The slider is the stagger, in ms.
 */
const {
  Cam, facing, fit, prism, proj, rings,
  tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const NODES = [
  { x: 0, y: -36, s: 22, h: 16, parent: -1, name: "root" },
  { x: -34, y: -4, s: 16, h: 10, parent: 0, name: "left" },
  { x: 34, y: -4, s: 16, h: 10, parent: 0, name: "right" },
  { x: -52, y: 30, s: 14, h: 7, parent: 1, name: "leaf" },
  { x: -16, y: 34, s: 14, h: 8, parent: 1, name: "leaf" },
  { x: 16, y: 34, s: 14, h: 7, parent: 2, name: "leaf" },
  { x: 52, y: 30, s: 14, h: 9, parent: 2, name: "leaf" },
];
const REST_LIFT = [0, 0, 2, 0, 4, 0, 0];
const LIFT = 20;

function pathToRoot(i) {
  const path = [];
  for (let n = i; n >= 0; n = NODES[n].parent) path.push(n);
  return path;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;
  const C = Cam(45, 0.5, 1.7);
  fit(C, [[-70, -54, 0], [70, 52, 0], [70, -54, 0], [-70, 52, 40]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [br, bi] = rings(-70, -54, 70, 52, 10, 2.2);
  put(solid(g), prism(P, front, br, bi, -6, 0));

  NODES.forEach((n, i) => {
    if (n.parent < 0) return;
    const A = NODES[n.parent], B = n;
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
    const [rr, ri] = rings(mx - 8, my - 1.6, mx + 8, my + 1.6, 1.1, 0.5);
    put(solid(g), prism(P, front, rr, ri, 0, 2));
  });

  const order = NODES.map((_, i) => i).sort((i, j) => (NODES[i].x + NODES[i].y) - (NODES[j].x + NODES[j].y));
  const nodes = NODES.map((n) => {
    const [ring, inner] = rings(n.x - n.s / 2, n.y - n.s / 2, n.x + n.s / 2, n.y + n.s / 2, 3, 1);
    return { ...n, ring, inner, el: null, z: tween(0), drawn: NaN };
  });
  order.forEach((i) => { nodes[i].el = solid(g); });

  const restC = nodes.map((n) => P(n.x, n.y, n.h));
  function hit([sx, sy]) {
    let best = -1, dist = 26;
    restC.forEach((c, i) => {
      const d = Math.hypot(sx - c[0], sy - c[1]);
      if (d < dist) { dist = d; best = i; }
    });
    return best;
  }

  function drawNode(n, lift) {
    const h = n.h + lift;
    if (h === n.drawn) return;
    n.drawn = h;
    put(n.el, prism(P, front, n.ring, n.inner, 0, h));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    nodes.forEach((n) => {
      drawNode(n, tval(n.z, now));
      if (!tdone(n.z, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now();
    const path = a >= 0 ? pathToRoot(a) : [];
    act = a;
    nodes.forEach((n, i) => {
      const hop = path.indexOf(i);
      const delay = (hop >= 0 ? hop : 2) * stag;
      const lift = a < 0 ? REST_LIFT[i] : hop === 0 ? LIFT : hop > 0 ? LIFT * 0.45 : REST_LIFT[i];
      tset(n.z, lift, now, delay);
      n.el.sil.classList.toggle("hi", i === a);
    });
    nodes[0].el.sil.classList.toggle("hi", a < 0);
    read.textContent = a < 0 ? "rest" : nodes[a].name;
    B.wake();
  }

  nodes.forEach((n, i) => { tset(n.z, REST_LIFT[i], performance.now(), 0); drawNode(n, REST_LIFT[i]); });
  nodes[0].el.sil.classList.add("hi");
  read.textContent = "rest";

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "grove",
  means: "A tree of blocks: the one under the pointer rises, and its path back to the root follows.",
  rules: [1, 2, 5, 9],
  range: [0, 40, 90],
  tour: [[200, 120], [150, 170], [250, 200], null],
  mount,
});
