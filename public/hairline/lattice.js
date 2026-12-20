/**
 * Lattice: a rounded board holding a central block and six satellite blocks
 * on short rails. The block under the pointer rises; linked blocks follow,
 * staggered by hop. At rest the hub stands tallest and one satellite is
 * already lifted. The slider is the stagger, in ms.
 */
const {
  Cam, facing, fit, prism, proj, rings,
  tdone, tset, tval, tween, disposer, mk, pointer, put, register, solid,
} = HL;

const NODES = [
  { x: 0, y: 0, s: 26, h: 18 },
  { x: -46, y: -30, s: 16, h: 8 },
  { x: 8, y: -48, s: 15, h: 7 },
  { x: 48, y: -22, s: 16, h: 9 },
  { x: 42, y: 28, s: 15, h: 8 },
  { x: -10, y: 46, s: 16, h: 10 },
  { x: -50, y: 18, s: 15, h: 7 },
];
const LINKS = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 2], [3, 4], [5, 6]];
const REST_LIFT = [0, 0, 5, 0, 0, 3, 0];
const LIFT = 14, HOP = 7;

function hopsFrom(a) {
  const d = NODES.map(() => 99);
  d[a] = 0;
  const q = [a];
  while (q.length) {
    const i = q.shift();
    for (const [u, v] of LINKS) {
      const n = u === i ? v : v === i ? u : -1;
      if (n >= 0 && d[n] > d[i] + 1) { d[n] = d[i] + 1; q.push(n); }
    }
  }
  return d;
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;
  const C = Cam(45, 0.5, 1.72);
  fit(C, [[-68, -66, 0], [68, 64, 0], [68, -66, 0], [-68, 64, 0], [0, 0, 18 + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [br, bi] = rings(-68, -66, 68, 64, 10, 2.2);
  put(solid(g), prism(P, front, br, bi, -6, 0));

  const rails = LINKS.map(([a, b]) => {
    const A = NODES[a], B = NODES[b];
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
    const [rr, ri] = rings(mx - 5, my - 2.2, mx + 5, my + 2.2, 1.2, 0.5);
    const el = solid(g);
    put(el, prism(P, front, rr, ri, 0, 2.2));
    return el;
  });

  const order = NODES.map((n, i) => i).sort((i, j) => (NODES[i].x + NODES[i].y) - (NODES[j].x + NODES[j].y));
  const nodes = NODES.map((n) => {
    const [ring, inner] = rings(n.x - n.s / 2, n.y - n.s / 2, n.x + n.s / 2, n.y + n.s / 2, 3.2, 1);
    return { ...n, ring, inner, el: null, z: tween(0), drawn: NaN };
  });
  order.forEach((i) => { nodes[i].el = solid(g); });

  const restC = nodes.map((n) => P(n.x, n.y, n.h));
  function hit([sx, sy]) {
    let best = -1, dist = 28;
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
    const now = performance.now(), from = a >= 0 ? a : act;
    const hops = hopsFrom(a >= 0 ? a : 0);
    act = a;
    nodes.forEach((n, i) => {
      const delay = Math.abs((a >= 0 ? hops[i] : hopsFrom(Math.max(from, 0))[i])) * stag;
      const lift = a < 0 ? REST_LIFT[i] : hops[i] === 0 ? LIFT : hops[i] === 1 ? HOP : REST_LIFT[i];
      tset(n.z, lift, now, delay);
      n.el.sil.classList.toggle("hi", i === a);
    });
    nodes[0].el.sil.classList.toggle("hi", a < 0);
    read.textContent = a < 0 ? "rest" : a === 0 ? "hub" : `node ${a}`;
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
  name: "lattice",
  means: "A board of linked blocks: the one under the pointer rises, and its neighbours follow.",
  rules: [1, 2, 5, 9],
  range: [0, 40, 90],
  tour: [[200, 150], [150, 130], [250, 180], null],
  mount,
});
