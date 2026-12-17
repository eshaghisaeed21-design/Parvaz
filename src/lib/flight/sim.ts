export type Phase = "ready" | "playing" | "paused" | "crashed";

export type Gate = {
  x: number;
  gapY: number;
  gapH: number;
  w: number;
};

export type Ring = {
  x: number;
  y: number;
  got: boolean;
  life: number;
};

export type Puff = { x: number; y: number; life: number; r: number };

export type Sim = {
  phase: Phase;
  y: number;
  vy: number;
  angle: number;
  distance: number;
  score: number;
  best: number;
  newBest: boolean;
  speed: number;
  time: number;
  grace: number;
  keys: Set<string>;
  pointer: boolean;
  steer: number;
  gates: Gate[];
  rings: Ring[];
  puffs: Puff[];
  trail: { x: number; y: number }[];
  scroll: number;
  shake: number;
  width: number;
  height: number;
  reduceMotion: boolean;
  ringBonus: number;
};

const BEST_KEY = "parvaz.best.v1";

export function createSim(): Sim {
  return {
    phase: "ready",
    y: 0,
    vy: 0,
    angle: 0,
    distance: 0,
    score: 0,
    best: 0,
    newBest: false,
    speed: 168,
    time: 0,
    grace: 0,
    keys: new Set(),
    pointer: false,
    steer: 0,
    gates: [],
    rings: [],
    puffs: [],
    trail: [],
    scroll: 0,
    shake: 0,
    width: 390,
    height: 700,
    reduceMotion: false,
    ringBonus: 0,
  };
}

export function loadBest(): number {
  try {
    const n = Number(localStorage.getItem(BEST_KEY) ?? "0");
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

export function planeLength(width: number): number {
  return Math.max(148, Math.min(width * 0.48, 250));
}

export function planeX(width: number): number {
  return width * 0.3;
}

export function isLift(sim: Sim): boolean {
  if (sim.phase !== "playing") return false;
  if (sim.pointer) return true;
  return sim.keys.has("Space") || sim.keys.has("KeyW") || sim.keys.has("ArrowUp");
}

export function isDrop(sim: Sim): boolean {
  if (sim.phase !== "playing") return false;
  return sim.keys.has("KeyS") || sim.keys.has("ArrowDown");
}

function clamp(n: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, n));
}

function scoreOf(sim: Sim): number {
  return Math.floor(sim.distance / 12) + sim.ringBonus;
}

export function begin(sim: Sim): void {
  sim.phase = "playing";
  sim.y = sim.height * 0.42;
  sim.vy = 0;
  sim.angle = -0.08;
  sim.distance = 0;
  sim.score = 0;
  sim.ringBonus = 0;
  sim.newBest = false;
  sim.speed = 168;
  sim.grace = 0.65;
  sim.gates = [];
  sim.rings = [];
  sim.puffs = [];
  sim.trail = [];
  sim.shake = 0;
}

function crash(sim: Sim): void {
  if (sim.phase !== "playing") return;
  sim.phase = "crashed";
  sim.pointer = false;
  sim.shake = sim.reduceMotion ? 0 : 0.35;
  sim.score = scoreOf(sim);
  sim.newBest = sim.score > sim.best;
  if (sim.newBest) {
    sim.best = sim.score;
    try {
      localStorage.setItem(BEST_KEY, String(sim.best));
    } catch {
      /* ignore quota */
    }
  }
}

function circleHitsRect(
  cx: number,
  cy: number,
  r: number,
  x: number,
  y: number,
  w: number,
  h: number,
): boolean {
  if (h <= 0 || w <= 0) return false;
  const nx = Math.max(x, Math.min(cx, x + w));
  const ny = Math.max(y, Math.min(cy, y + h));
  const dx = cx - nx;
  const dy = cy - ny;
  return dx * dx + dy * dy < r * r;
}

function hitCircles(sim: Sim): { x: number; y: number; r: number }[] {
  const length = planeLength(sim.width);
  const x = planeX(sim.width);
  const c = Math.cos(sim.angle);
  const s = Math.sin(sim.angle);
  const spots = [
    { p: 0.3, r: 0.075 },
    { p: 0.02, r: 0.1 },
    { p: -0.24, r: 0.07 },
  ];
  return spots.map((spot) => ({
    x: x + c * length * spot.p,
    y: sim.y + s * length * spot.p,
    r: length * spot.r,
  }));
}

function ensureGates(sim: Sim): void {
  const spacing = Math.max(300, 390 - sim.distance * 0.008);
  let right = sim.gates.reduce((m, g) => Math.max(m, g.x), 0);
  if (sim.gates.length === 0) right = sim.width + 460;
  let guard = 0;
  while (right < sim.width + spacing && guard < 4) {
    guard += 1;
    right += spacing;
    const gapH = Math.max(156, 236 - sim.distance * 0.01);
    const margin = 48;
    const minY = margin;
    const maxY = Math.max(minY, sim.height - margin - gapH);
    const wave = 0.5 + 0.5 * Math.sin(right * 0.0031 + sim.distance * 0.002);
    const gapY = minY + (maxY - minY) * (0.18 + 0.64 * wave);
    sim.gates.push({ x: right, gapY, gapH, w: 84 });
    if (sim.gates.length % 2 === 0) {
      sim.rings.push({
        x: right + 42,
        y: gapY + gapH * 0.5,
        got: false,
        life: 1,
      });
    }
  }
}

export function step(sim: Sim, rawDt: number): void {
  const dt = Math.min(rawDt, 0.05);
  sim.time += sim.phase === "paused" ? 0 : dt;
  if (sim.shake > 0) sim.shake = Math.max(0, sim.shake - dt);

  if (sim.phase === "ready") {
    const bob = sim.reduceMotion ? 0 : Math.sin(sim.time * 1.35) * 12;
    sim.y = sim.height * 0.4 + bob;
    sim.angle = sim.reduceMotion ? -0.04 : Math.sin(sim.time * 1.35) * -0.08;
    sim.scroll += dt * 22;
    sim.vy = 0;
    return;
  }

  if (sim.phase === "paused") return;

  if (sim.phase === "crashed") {
    sim.vy += 780 * dt;
    sim.y += sim.vy * dt;
    sim.angle += dt * 1.1;
    sim.y = Math.min(sim.y, sim.height + 30);
    return;
  }

  const up = isLift(sim);
  const down = isDrop(sim);
  let ay = 980;
  if (sim.grace > 0) {
    sim.grace -= dt;
    if (!up && !down) ay = 80;
  }
  if (up) ay -= 2280;
  if (down) ay += 1500;
  sim.vy += ay * dt;
  sim.vy = clamp(sim.vy, -480, 540);
  sim.y += sim.vy * dt;

  const target = clamp(sim.vy / 480, -1, 1) * 0.46;
  const k = 1 - Math.exp(-8 * dt);
  sim.angle += (target - sim.angle) * k;

  const ceil = 36;
  if (sim.y < ceil) {
    sim.y = ceil;
    if (sim.vy < 0) sim.vy = 0;
  }
  if (sim.y > sim.height - 28) crash(sim);

  sim.speed = Math.min(320, 168 + sim.distance * 0.011);
  const dx = sim.speed * dt;
  sim.distance += dx;
  sim.scroll += dx;
  sim.score = scoreOf(sim);

  for (const g of sim.gates) g.x -= dx;
  for (const r of sim.rings) r.x -= dx;
  for (const p of sim.trail) p.x -= dx;
  for (const p of sim.puffs) {
    p.x -= dx * 0.92;
    p.life -= dt;
  }

  ensureGates(sim);

  const px = planeX(sim.width);
  const length = planeLength(sim.width);
  sim.trail.push({ x: px - length * 0.4, y: sim.y + length * 0.02 });
  if (sim.trail.length > 20) sim.trail.shift();

  if (up && sim.puffs.length < 18) {
    sim.puffs.push({
      x: px - length * 0.08,
      y: sim.y + length * 0.1,
      life: 0.45,
      r: 4 + (sim.time % 1) * 3,
    });
  }
  sim.puffs = sim.puffs.filter((p) => p.life > 0);
  sim.gates = sim.gates.filter((g) => g.x + g.w > -60);
  sim.rings = sim.rings.filter((r) => r.x > -40 && r.life > 0);

  if (sim.phase !== "playing") return;

  const circles = hitCircles(sim);
  for (const g of sim.gates) {
    const topH = g.gapY;
    const botY = g.gapY + g.gapH;
    const botH = sim.height - botY;
    for (const c of circles) {
      if (
        circleHitsRect(c.x, c.y, c.r, g.x, 0, g.w, topH) ||
        circleHitsRect(c.x, c.y, c.r, g.x, botY, g.w, botH)
      ) {
        crash(sim);
        return;
      }
    }
  }

  for (const ring of sim.rings) {
    if (ring.got) {
      ring.life -= dt * 2.2;
      continue;
    }
    const dxr = px - ring.x;
    const dyr = sim.y - ring.y;
    if (dxr * dxr + dyr * dyr < (length * 0.16) ** 2) {
      ring.got = true;
      sim.ringBonus += 25;
      sim.score = scoreOf(sim);
    }
  }
}
