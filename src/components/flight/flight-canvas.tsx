import { useEffect, useRef } from "react";
import { drawPlane } from "@/components/flight/draw-plane";
import "@/components/flight/controls-probe";
import { useFlight } from "@/components/flight/store";
import {
  begin,
  createSim,
  isLift,
  loadBest,
  planeLength,
  planeX,
  step,
  type Sim,
} from "@/lib/flight/sim";

type Engine = {
  ctx: AudioContext;
  osc: OscillatorNode;
  gain: GainNode;
};

function unlockAudio(engine: { current: Engine | null }): void {
  if (engine.current) {
    if (engine.current.ctx.state === "suspended") void engine.current.ctx.resume();
    return;
  }
  try {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.value = 78;
    filter.type = "lowpass";
    filter.frequency.value = 240;
    gain.gain.value = 0;
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    engine.current = { ctx, osc, gain };
  } catch {
    engine.current = null;
  }
}

function mixAudio(engine: Engine | null, sim: Sim, muted: boolean): void {
  if (!engine) return;
  const playing = sim.phase === "playing" && !muted;
  const lift = isLift(sim);
  const target = playing ? (lift ? 0.028 : 0.012) : 0;
  const freq = lift ? 118 : 76;
  const t = engine.ctx.currentTime;
  engine.gain.gain.setTargetAtTime(target, t, 0.06);
  engine.osc.frequency.setTargetAtTime(freq, t, 0.08);
}

function publishProbe(sim: Sim): void {
  window.__controlsTest = {
    getYaw: () => sim.angle,
    getSpeed: () => (sim.phase === "playing" ? sim.speed : 0),
    getPitch: () => sim.angle,
    getY: () => sim.y,
    setSteer: (v: number) => {
      sim.steer = v;
    },
    setKeys: (codes: string[]) => {
      sim.keys = new Set(codes);
      sim.pointer = false;
    },
  };
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
  ctx.beginPath();
  ctx.arc(x, y, 18 * scale, 0, Math.PI * 2);
  ctx.arc(x + 16 * scale, y + 4 * scale, 14 * scale, 0, Math.PI * 2);
  ctx.arc(x - 16 * scale, y + 6 * scale, 12 * scale, 0, Math.PI * 2);
  ctx.arc(x + 4 * scale, y + 10 * scale, 12 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function drawBank(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  edge: "top" | "bottom",
): void {
  if (h <= 1) return;
  ctx.fillStyle = "#f7f4ee";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = "#e7eef3";
  const lip = edge === "top" ? y + h : y;
  const dir = edge === "top" ? 1 : -1;
  let px = x - 8;
  let i = 0;
  while (px < x + w + 12) {
    const r = 14 + ((i * 19) % 11);
    ctx.beginPath();
    ctx.arc(px, lip + dir * 2, r, 0, Math.PI * 2);
    ctx.fill();
    px += r * 0.78;
    i += 1;
  }
  ctx.strokeStyle = "#d5dde4";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, edge === "top" ? y + h : y);
  ctx.lineTo(x + w, edge === "top" ? y + h : y);
  ctx.stroke();
}

function drawWorld(ctx: CanvasRenderingContext2D, sim: Sim): void {
  const { width: w, height: h } = sim;
  ctx.save();
  if (sim.shake > 0) {
    const m = sim.shake * 10;
    ctx.translate((Math.random() - 0.5) * m, (Math.random() - 0.5) * m);
  }

  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#c5dff0");
  sky.addColorStop(0.58, "#e7f1f7");
  sky.addColorStop(1, "#f3efe6");
  ctx.fillStyle = sky;
  ctx.fillRect(-20, -20, w + 40, h + 40);

  ctx.fillStyle = "#f3dcc0";
  ctx.beginPath();
  ctx.arc(w * 0.8, h * 0.14, Math.max(28, w * 0.035), 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.72)";
  for (let i = 0; i < 6; i += 1) {
    const span = w + 240;
    const x = ((i * 210 - sim.scroll * 0.18) % span + span) % span - 100;
    const y = 36 + ((i * 67) % Math.max(80, h * 0.28));
    drawCloud(ctx, x, y, 0.85 + (i % 3) * 0.28);
  }

  const hill = (color: string, base: number, amp: number, rate: number) => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 10) {
      const y =
        h * base +
        Math.sin((x + sim.scroll * rate) * 0.008) * amp +
        Math.sin((x + sim.scroll * rate) * 0.003) * amp * 1.4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  };
  hill("#d5e0dc", 0.9, 16, 0.22);
  hill("#c3d0cc", 0.94, 12, 0.4);

  for (const gate of sim.gates) {
    drawBank(ctx, gate.x, 0, gate.w, gate.gapY, "top");
    const bot = gate.gapY + gate.gapH;
    drawBank(ctx, gate.x, bot, gate.w, h - bot, "bottom");
  }

  for (const ring of sim.rings) {
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, 15 + (ring.got ? (1 - ring.life) * 10 : 0), 0, Math.PI * 2);
    ctx.strokeStyle = ring.got ? `rgba(30, 58, 74, ${Math.max(0, ring.life)})` : "#1e3a4a";
    ctx.lineWidth = 3;
    ctx.stroke();
  }

  if (sim.trail.length > 1) {
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    for (let i = 1; i < sim.trail.length; i += 1) {
      const a = sim.trail[i - 1];
      const b = sim.trail[i];
      if (!a || !b) continue;
      ctx.strokeStyle = `rgba(90, 116, 132, ${(i / sim.trail.length) * 0.45})`;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }

  for (const puff of sim.puffs) {
    ctx.fillStyle = `rgba(226, 214, 196, ${Math.max(0, puff.life)})`;
    ctx.beginPath();
    ctx.arc(puff.x, puff.y, puff.r, 0, Math.PI * 2);
    ctx.fill();
  }

  const length = planeLength(w);
  const x = sim.phase === "ready" ? Math.min(w * 0.58, w - length * 0.55) : planeX(w);
  drawPlane(ctx, x, sim.y, sim.angle, length, isLift(sim));
  ctx.restore();
}

function fit(canvas: HTMLCanvasElement): { w: number; h: number } {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const pw = Math.max(1, Math.round(w * dpr));
  const ph = Math.max(1, Math.round(h * dpr));
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = canvas.getContext("2d");
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { w, h };
}

export function FlightCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sim = createSim();
    sim.best = loadBest();
    sim.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const engine: { current: Engine | null } = { current: null };
    let raf = 0;
    let last = performance.now();

    const applyCommand = () => {
      const cmd = useFlight.getState().command;
      if (!cmd) return;
      useFlight.getState().ack();
      if (cmd === "start" || cmd === "restart" || (cmd === "resume" && sim.phase === "paused")) {
        if (cmd !== "resume") begin(sim);
        else sim.phase = "playing";
        unlockAudio(engine);
      } else if (cmd === "pause" && sim.phase === "playing") {
        sim.phase = "paused";
        sim.pointer = false;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") e.preventDefault();
      sim.keys.add(e.code);
      if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
        if (sim.phase === "ready" || sim.phase === "crashed") {
          begin(sim);
          unlockAudio(engine);
        } else if (sim.phase === "paused") {
          sim.phase = "playing";
        }
      }
      if (e.code === "Escape" && sim.phase === "playing") {
        sim.phase = "paused";
        sim.pointer = false;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      sim.keys.delete(e.code);
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-ui]")) return;
      if (sim.phase === "ready" || sim.phase === "crashed") {
        begin(sim);
        unlockAudio(engine);
      } else if (sim.phase === "paused") {
        sim.phase = "playing";
        unlockAudio(engine);
      }
      if (sim.phase === "playing") sim.pointer = true;
    };
    const onPointerUp = () => {
      sim.pointer = false;
    };
    const onBlur = () => {
      sim.keys.clear();
      sim.pointer = false;
    };
    const onHide = () => {
      if (document.hidden && sim.phase === "playing") {
        sim.phase = "paused";
        sim.pointer = false;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onHide);

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const { w, h } = fit(canvas);
      sim.width = w;
      sim.height = h || 1;
      if (sim.y === 0) sim.y = sim.height * 0.4;
      applyCommand();
      step(sim, dt);
      publishProbe(sim);
      mixAudio(engine.current, sim, useFlight.getState().muted);
      drawWorld(ctx, sim);
      const showHint = sim.phase === "playing" && sim.distance < 520;
      const snap = useFlight.getState();
      if (
        snap.phase !== sim.phase ||
        snap.score !== sim.score ||
        snap.best !== sim.best ||
        snap.newBest !== sim.newBest ||
        snap.showHint !== showHint
      ) {
        snap.setSnapshot({
          phase: sim.phase,
          score: sim.score,
          best: sim.best,
          newBest: sim.newBest,
          showHint,
        });
      }
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onHide);
      engine.current?.osc.stop();
      void engine.current?.ctx.close();
      delete window.__controlsTest;
    };
  }, []);

  return <canvas ref={ref} className="flight-canvas" aria-hidden="true" />;
}
