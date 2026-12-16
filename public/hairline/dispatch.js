/**
 * Dispatch: a desk of three pneumatic tubes. The pointer picks a line; that
 * canister rises from the mouth, and its neighbours settle, staggered out
 * from it. Each lid is punched with as many dots as its line. The slider is
 * how far the canister rises.
 */
const {
  Cam, circ, facing, fit, prism, proj, rings, tdone, tset, tval, tween,
  disposer, mk, place, pointer, put, register, solid,
} = HL;

const CX = [18, 42, 66], CY = 24, DESK = 6, TUBE = 34, CAN = 8;
const REST = [1.4, 3.6, 1.4], SINK = -2.2;
const TR = 7.4, CR = 5.4, CN = 20;
const X0 = -6, X1 = 90, Y0 = 0, Y1 = 48;

function disc(cx, cy, R) {
  return circ(R, CN).map((q) => ({ u: q.u + cx, v: q.v + cy, nu: q.nu, nv: q.nv }));
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let travel = value;
  const C = Cam(45, 0.5, 2.28);
  fit(C, [
    [X0, Y0, 0], [X1, Y1, 0], [X1, Y0, 0], [X0, Y1, 0],
    [CX[1], CY, DESK + TUBE + REST[1] + 34],
  ], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const [desk, deskIn] = rings(X0, Y0, X1, Y1, 8, 1.8);
  put(solid(g), prism(P, front, desk, deskIn, 0, DESK));

  const lines = CX.map((cx, i) => {
    const tube = disc(cx, CY, TR), tubeIn = disc(cx, CY, TR - 1.4);
    const foot = disc(cx, CY, TR + 2.4), footIn = disc(cx, CY, TR + 1.1);
    const can = disc(cx, CY, CR), canIn = disc(cx, CY, CR - 1.1);
    const base = solid(g);
    put(base, prism(P, front, foot, footIn, DESK, DESK + 2.2));
    const el = solid(g);
    put(el, prism(P, front, tube, tubeIn, DESK + 2.2, DESK + TUBE));
    const body = solid(g);
    const dots = [];
    for (let k = 0; k < i + 1; k++) dots.push(mk("circle", { r: 1.15, class: "dot " + (k === i ? "m" : "off") }, g));
    return { i, cx, el, body, can, canIn, dots, z: tween(REST[i]) };
  });

  const mouths = lines.map((ln) => P(ln.cx, CY, DESK + TUBE + REST[ln.i]));

  function hit([x, y]) {
    let best = -1, d = 1e9;
    mouths.forEach((m, i) => {
      const dd = (m[0] - x) ** 2 + (m[1] - y) ** 2;
      if (dd < d) { d = dd; best = i; }
    });
    return d < 48 * 48 ? best : -1;
  }

  function pose(ln, lift) {
    const z0 = DESK + TUBE - CAN + 3 + lift, z1 = z0 + CAN;
    put(ln.body, prism(P, front, ln.can, ln.canIn, z0, z1));
    const span = (ln.i) * 2.6;
    ln.dots.forEach((el, k) => {
      place(el, P(ln.cx + (k - ln.i / 2) * 2.6 - span / 6, CY, z1));
    });
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    lines.forEach((ln) => {
      pose(ln, tval(ln.z, now));
      if (!tdone(ln.z, now)) moving = true;
    });
    return moving;
  });
  bag.add(B.unregister);

  function mark(a) {
    lines.forEach((ln, i) => {
      const on = a < 0 ? i === 1 : i === a;
      ln.body.sil.classList.toggle("hi", on);
      ln.el.sil.classList.toggle("hi", on);
    });
  }

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    lines.forEach((ln, i) => {
      const delay = Math.abs(i - (from < 0 ? 1 : from)) * 40;
      const z = a < 0 ? REST[i] : i === a ? REST[i] + travel : SINK;
      tset(ln.z, z, now, delay);
    });
    mark(a);
    read.textContent = a < 0 ? "rest" : `line ${a + 1}`;
    B.wake();
  }

  mark(-1);
  lines.forEach((ln) => pose(ln, REST[ln.i]));

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => {
      travel = v;
      if (act >= 0) {
        tset(lines[act].z, REST[act] + travel, performance.now(), 0);
        B.wake();
      }
    },
    destroy: bag.dispose,
  };
}

hairline({
  name: "dispatch",
  means: "Three pneumatic tubes on a desk: the canister under the pointer rises, and its neighbours settle.",
  rules: [1, 2, 4, 8, 10],
  range: [14, 24, 34],
  tour: [[160, 175], [200, 126], [252, 175], null],
  mount,
});
