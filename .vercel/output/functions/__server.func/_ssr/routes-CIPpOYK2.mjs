import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Pause, i as Play, n as Volume2, t as VolumeX } from "../_libs/lucide-react.mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CIPpOYK2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Original side-view airliner. Nose is +x, canvas y grows downward. */
var INK = "#1c2430";
var PAPER = "#f7f4ee";
var BELLY = "#e6e0d4";
var METAL = "#d9d3c7";
var GLASS = "#7aa8bc";
var NAVY = "#1e3a4a";
function strokeFill(ctx, fill) {
	ctx.fillStyle = fill;
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.6;
	ctx.lineJoin = "round";
	ctx.lineCap = "round";
	ctx.fill();
	ctx.stroke();
}
function drawPlane(ctx, x, y, angle, length, lifting) {
	const s = length / 240;
	ctx.save();
	ctx.translate(x, y + length * .18);
	ctx.scale(1, .22);
	ctx.fillStyle = "rgba(30, 45, 58, 0.12)";
	ctx.beginPath();
	ctx.ellipse(0, 0, length * .36, length * .36, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.restore();
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(angle);
	ctx.scale(s, s);
	ctx.beginPath();
	ctx.moveTo(-78, 2);
	ctx.lineTo(-118, -5);
	ctx.lineTo(-118, 3);
	ctx.lineTo(-82, 9);
	ctx.closePath();
	strokeFill(ctx, PAPER);
	ctx.beginPath();
	ctx.moveTo(-58, -14);
	ctx.lineTo(-72, -52);
	ctx.quadraticCurveTo(-90, -56, -104, -46);
	ctx.lineTo(-96, -34);
	ctx.lineTo(-78, -14);
	ctx.closePath();
	strokeFill(ctx, PAPER);
	ctx.fillStyle = NAVY;
	ctx.fillRect(-90, -46, 12, 3);
	ctx.beginPath();
	ctx.moveTo(30, 8);
	ctx.lineTo(18, 20);
	ctx.lineTo(-42, 18);
	ctx.lineTo(-22, 8);
	ctx.closePath();
	strokeFill(ctx, METAL);
	ctx.beginPath();
	ctx.roundRect(-34, 16, 62, 16, 8);
	strokeFill(ctx, METAL);
	ctx.fillStyle = INK;
	ctx.beginPath();
	ctx.ellipse(24, 24, 3.4, 5.6, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = lifting ? "#e7b07a" : "#c5d0d6";
	ctx.beginPath();
	ctx.ellipse(-30, 24, 3, 4.2, 0, 0, Math.PI * 2);
	ctx.fill();
	ctx.beginPath();
	ctx.moveTo(116, 1);
	ctx.bezierCurveTo(100, -8, 82, -15, 62, -16);
	ctx.lineTo(-70, -15);
	ctx.bezierCurveTo(-90, -14, -104, -6, -108, 2);
	ctx.bezierCurveTo(-100, 13, -84, 15, -68, 14);
	ctx.lineTo(52, 13);
	ctx.bezierCurveTo(86, 12, 104, 8, 116, 1);
	ctx.closePath();
	ctx.fillStyle = PAPER;
	ctx.fill();
	ctx.save();
	ctx.clip();
	ctx.fillStyle = BELLY;
	ctx.fillRect(-120, 2, 250, 20);
	ctx.restore();
	ctx.beginPath();
	ctx.moveTo(116, 1);
	ctx.bezierCurveTo(100, -8, 82, -15, 62, -16);
	ctx.lineTo(-70, -15);
	ctx.bezierCurveTo(-90, -14, -104, -6, -108, 2);
	ctx.bezierCurveTo(-100, 13, -84, 15, -68, 14);
	ctx.lineTo(52, 13);
	ctx.bezierCurveTo(86, 12, 104, 8, 116, 1);
	ctx.closePath();
	ctx.strokeStyle = INK;
	ctx.lineWidth = 2.6;
	ctx.stroke();
	ctx.strokeStyle = NAVY;
	ctx.lineWidth = 2.4;
	ctx.beginPath();
	ctx.moveTo(100, -1);
	ctx.lineTo(-72, -2);
	ctx.stroke();
	ctx.fillStyle = GLASS;
	ctx.strokeStyle = INK;
	ctx.lineWidth = 1.5;
	for (const pane of [
		[
			64,
			-14,
			10,
			7
		],
		[
			75,
			-13,
			10,
			8
		],
		[
			86,
			-10,
			9,
			8
		],
		[
			96,
			-6,
			8,
			7
		]
	]) {
		ctx.beginPath();
		ctx.roundRect(pane[0], pane[1], pane[2], pane[3], 1.5);
		ctx.fill();
		ctx.stroke();
	}
	for (let i = 0; i < 10; i += 1) {
		ctx.beginPath();
		ctx.roundRect(42 - i * 9, -8.5, 5.4, 6.2, 1.3);
		ctx.fill();
		ctx.stroke();
	}
	ctx.beginPath();
	ctx.roundRect(50, -3, 8, 13, 1.5);
	ctx.stroke();
	ctx.restore();
}
var useFlight = create((set) => ({
	phase: "ready",
	score: 0,
	best: 0,
	newBest: false,
	showHint: false,
	muted: false,
	command: null,
	setSnapshot: (s) => set(s),
	toggleMuted: () => set((state) => ({ muted: !state.muted })),
	request: (command) => set({ command }),
	ack: () => set({ command: null })
}));
var BEST_KEY = "parvaz.best.v1";
function createSim() {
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
		keys: /* @__PURE__ */ new Set(),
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
		ringBonus: 0
	};
}
function loadBest() {
	try {
		const n = Number(localStorage.getItem(BEST_KEY) ?? "0");
		return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
	} catch {
		return 0;
	}
}
function planeLength(width) {
	return Math.max(148, Math.min(width * .48, 250));
}
function planeX(width) {
	return width * .3;
}
function isLift(sim) {
	if (sim.phase !== "playing") return false;
	if (sim.pointer) return true;
	return sim.keys.has("Space") || sim.keys.has("KeyW") || sim.keys.has("ArrowUp");
}
function isDrop(sim) {
	if (sim.phase !== "playing") return false;
	return sim.keys.has("KeyS") || sim.keys.has("ArrowDown");
}
function clamp(n, a, b) {
	return Math.max(a, Math.min(b, n));
}
function scoreOf(sim) {
	return Math.floor(sim.distance / 12) + sim.ringBonus;
}
function begin(sim) {
	sim.phase = "playing";
	sim.y = sim.height * .42;
	sim.vy = 0;
	sim.angle = -.08;
	sim.distance = 0;
	sim.score = 0;
	sim.ringBonus = 0;
	sim.newBest = false;
	sim.speed = 168;
	sim.grace = .65;
	sim.gates = [];
	sim.rings = [];
	sim.puffs = [];
	sim.trail = [];
	sim.shake = 0;
}
function crash(sim) {
	if (sim.phase !== "playing") return;
	sim.phase = "crashed";
	sim.pointer = false;
	sim.shake = sim.reduceMotion ? 0 : .35;
	sim.score = scoreOf(sim);
	sim.newBest = sim.score > sim.best;
	if (sim.newBest) {
		sim.best = sim.score;
		try {
			localStorage.setItem(BEST_KEY, String(sim.best));
		} catch {}
	}
}
function circleHitsRect(cx, cy, r, x, y, w, h) {
	if (h <= 0 || w <= 0) return false;
	const nx = Math.max(x, Math.min(cx, x + w));
	const ny = Math.max(y, Math.min(cy, y + h));
	const dx = cx - nx;
	const dy = cy - ny;
	return dx * dx + dy * dy < r * r;
}
function hitCircles(sim) {
	const length = planeLength(sim.width);
	const x = planeX(sim.width);
	const c = Math.cos(sim.angle);
	const s = Math.sin(sim.angle);
	return [
		{
			p: .3,
			r: .075
		},
		{
			p: .02,
			r: .1
		},
		{
			p: -.24,
			r: .07
		}
	].map((spot) => ({
		x: x + c * length * spot.p,
		y: sim.y + s * length * spot.p,
		r: length * spot.r
	}));
}
function ensureGates(sim) {
	const spacing = Math.max(300, 390 - sim.distance * .008);
	let right = sim.gates.reduce((m, g) => Math.max(m, g.x), 0);
	if (sim.gates.length === 0) right = sim.width + 460;
	let guard = 0;
	while (right < sim.width + spacing && guard < 4) {
		guard += 1;
		right += spacing;
		const gapH = Math.max(156, 236 - sim.distance * .01);
		const margin = 48;
		const minY = margin;
		const maxY = Math.max(minY, sim.height - margin - gapH);
		const wave = .5 + .5 * Math.sin(right * .0031 + sim.distance * .002);
		const gapY = minY + (maxY - minY) * (.18 + .64 * wave);
		sim.gates.push({
			x: right,
			gapY,
			gapH,
			w: 84
		});
		if (sim.gates.length % 2 === 0) sim.rings.push({
			x: right + 42,
			y: gapY + gapH * .5,
			got: false,
			life: 1
		});
	}
}
function step(sim, rawDt) {
	const dt = Math.min(rawDt, .05);
	sim.time += sim.phase === "paused" ? 0 : dt;
	if (sim.shake > 0) sim.shake = Math.max(0, sim.shake - dt);
	if (sim.phase === "ready") {
		const bob = sim.reduceMotion ? 0 : Math.sin(sim.time * 1.35) * 12;
		sim.y = sim.height * .4 + bob;
		sim.angle = sim.reduceMotion ? -.04 : Math.sin(sim.time * 1.35) * -.08;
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
	const target = clamp(sim.vy / 480, -1, 1) * .46;
	const k = 1 - Math.exp(-8 * dt);
	sim.angle += (target - sim.angle) * k;
	const ceil = 36;
	if (sim.y < ceil) {
		sim.y = ceil;
		if (sim.vy < 0) sim.vy = 0;
	}
	if (sim.y > sim.height - 28) crash(sim);
	sim.speed = Math.min(320, 168 + sim.distance * .011);
	const dx = sim.speed * dt;
	sim.distance += dx;
	sim.scroll += dx;
	sim.score = scoreOf(sim);
	for (const g of sim.gates) g.x -= dx;
	for (const r of sim.rings) r.x -= dx;
	for (const p of sim.trail) p.x -= dx;
	for (const p of sim.puffs) {
		p.x -= dx * .92;
		p.life -= dt;
	}
	ensureGates(sim);
	const px = planeX(sim.width);
	const length = planeLength(sim.width);
	sim.trail.push({
		x: px - length * .4,
		y: sim.y + length * .02
	});
	if (sim.trail.length > 20) sim.trail.shift();
	if (up && sim.puffs.length < 18) sim.puffs.push({
		x: px - length * .08,
		y: sim.y + length * .1,
		life: .45,
		r: 4 + sim.time % 1 * 3
	});
	sim.puffs = sim.puffs.filter((p) => p.life > 0);
	sim.gates = sim.gates.filter((g) => g.x + g.w > -60);
	sim.rings = sim.rings.filter((r) => r.x > -40 && r.life > 0);
	if (sim.phase !== "playing") return;
	const circles = hitCircles(sim);
	for (const g of sim.gates) {
		const topH = g.gapY;
		const botY = g.gapY + g.gapH;
		const botH = sim.height - botY;
		for (const c of circles) if (circleHitsRect(c.x, c.y, c.r, g.x, 0, g.w, topH) || circleHitsRect(c.x, c.y, c.r, g.x, botY, g.w, botH)) {
			crash(sim);
			return;
		}
	}
	for (const ring of sim.rings) {
		if (ring.got) {
			ring.life -= dt * 2.2;
			continue;
		}
		const dxr = px - ring.x;
		const dyr = sim.y - ring.y;
		if (dxr * dxr + dyr * dyr < (length * .16) ** 2) {
			ring.got = true;
			sim.ringBonus += 25;
			sim.score = scoreOf(sim);
		}
	}
}
function unlockAudio(engine) {
	if (engine.current) {
		if (engine.current.ctx.state === "suspended") engine.current.ctx.resume();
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
		engine.current = {
			ctx,
			osc,
			gain
		};
	} catch {
		engine.current = null;
	}
}
function mixAudio(engine, sim, muted) {
	if (!engine) return;
	const playing = sim.phase === "playing" && !muted;
	const lift = isLift(sim);
	const target = playing ? lift ? .028 : .012 : 0;
	const freq = lift ? 118 : 76;
	const t = engine.ctx.currentTime;
	engine.gain.gain.setTargetAtTime(target, t, .06);
	engine.osc.frequency.setTargetAtTime(freq, t, .08);
}
function publishProbe(sim) {
	window.__controlsTest = {
		getYaw: () => sim.angle,
		getSpeed: () => sim.phase === "playing" ? sim.speed : 0,
		getPitch: () => sim.angle,
		getY: () => sim.y,
		setSteer: (v) => {
			sim.steer = v;
		},
		setKeys: (codes) => {
			sim.keys = new Set(codes);
			sim.pointer = false;
		}
	};
}
function drawCloud(ctx, x, y, scale) {
	ctx.beginPath();
	ctx.arc(x, y, 18 * scale, 0, Math.PI * 2);
	ctx.arc(x + 16 * scale, y + 4 * scale, 14 * scale, 0, Math.PI * 2);
	ctx.arc(x - 16 * scale, y + 6 * scale, 12 * scale, 0, Math.PI * 2);
	ctx.arc(x + 4 * scale, y + 10 * scale, 12 * scale, 0, Math.PI * 2);
	ctx.fill();
}
function drawBank(ctx, x, y, w, h, edge) {
	if (h <= 1) return;
	ctx.fillStyle = "#f7f4ee";
	ctx.fillRect(x, y, w, h);
	ctx.fillStyle = "#e7eef3";
	const lip = edge === "top" ? y + h : y;
	const dir = edge === "top" ? 1 : -1;
	let px = x - 8;
	let i = 0;
	while (px < x + w + 12) {
		const r = 14 + i * 19 % 11;
		ctx.beginPath();
		ctx.arc(px, lip + dir * 2, r, 0, Math.PI * 2);
		ctx.fill();
		px += r * .78;
		i += 1;
	}
	ctx.strokeStyle = "#d5dde4";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.moveTo(x, edge === "top" ? y + h : y);
	ctx.lineTo(x + w, edge === "top" ? y + h : y);
	ctx.stroke();
}
function drawWorld(ctx, sim) {
	const { width: w, height: h } = sim;
	ctx.save();
	if (sim.shake > 0) {
		const m = sim.shake * 10;
		ctx.translate((Math.random() - .5) * m, (Math.random() - .5) * m);
	}
	const sky = ctx.createLinearGradient(0, 0, 0, h);
	sky.addColorStop(0, "#c5dff0");
	sky.addColorStop(.58, "#e7f1f7");
	sky.addColorStop(1, "#f3efe6");
	ctx.fillStyle = sky;
	ctx.fillRect(-20, -20, w + 40, h + 40);
	ctx.fillStyle = "#f3dcc0";
	ctx.beginPath();
	ctx.arc(w * .8, h * .14, Math.max(28, w * .035), 0, Math.PI * 2);
	ctx.fill();
	ctx.fillStyle = "rgba(255,255,255,0.72)";
	for (let i = 0; i < 6; i += 1) {
		const span = w + 240;
		drawCloud(ctx, ((i * 210 - sim.scroll * .18) % span + span) % span - 100, 36 + i * 67 % Math.max(80, h * .28), .85 + i % 3 * .28);
	}
	const hill = (color, base, amp, rate) => {
		ctx.beginPath();
		ctx.moveTo(0, h);
		for (let x = 0; x <= w; x += 10) {
			const y = h * base + Math.sin((x + sim.scroll * rate) * .008) * amp + Math.sin((x + sim.scroll * rate) * .003) * amp * 1.4;
			ctx.lineTo(x, y);
		}
		ctx.lineTo(w, h);
		ctx.closePath();
		ctx.fillStyle = color;
		ctx.fill();
	};
	hill("#d5e0dc", .9, 16, .22);
	hill("#c3d0cc", .94, 12, .4);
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
			ctx.strokeStyle = `rgba(90, 116, 132, ${i / sim.trail.length * .45})`;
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
	drawPlane(ctx, sim.phase === "ready" ? Math.min(w * .58, w - length * .55) : planeX(w), sim.y, sim.angle, length, isLift(sim));
	ctx.restore();
}
function fit(canvas) {
	const dpr = Math.min(window.devicePixelRatio || 1, 2);
	const w = canvas.clientWidth;
	const h = canvas.clientHeight;
	const pw = Math.max(1, Math.round(w * dpr));
	const ph = Math.max(1, Math.round(h * dpr));
	if (canvas.width !== pw || canvas.height !== ph) {
		canvas.width = pw;
		canvas.height = ph;
	}
	canvas.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
	return {
		w,
		h
	};
}
function FlightCanvas() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const sim = createSim();
		sim.best = loadBest();
		sim.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const engine = { current: null };
		let raf = 0;
		let last = performance.now();
		const applyCommand = () => {
			const cmd = useFlight.getState().command;
			if (!cmd) return;
			useFlight.getState().ack();
			if (cmd === "start" || cmd === "restart" || cmd === "resume" && sim.phase === "paused") {
				if (cmd !== "resume") begin(sim);
				else sim.phase = "playing";
				unlockAudio(engine);
			} else if (cmd === "pause" && sim.phase === "playing") {
				sim.phase = "paused";
				sim.pointer = false;
			}
		};
		const onKeyDown = (e) => {
			if (e.code === "Space") e.preventDefault();
			sim.keys.add(e.code);
			if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
				if (sim.phase === "ready" || sim.phase === "crashed") {
					begin(sim);
					unlockAudio(engine);
				} else if (sim.phase === "paused") sim.phase = "playing";
			}
			if (e.code === "Escape" && sim.phase === "playing") {
				sim.phase = "paused";
				sim.pointer = false;
			}
		};
		const onKeyUp = (e) => {
			sim.keys.delete(e.code);
		};
		const onPointerDown = (e) => {
			if (e.target?.closest("[data-ui]")) return;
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
		const frame = (now) => {
			const dt = Math.min(.05, (now - last) / 1e3);
			last = now;
			const { w, h } = fit(canvas);
			sim.width = w;
			sim.height = h || 1;
			if (sim.y === 0) sim.y = sim.height * .4;
			applyCommand();
			step(sim, dt);
			publishProbe(sim);
			mixAudio(engine.current, sim, useFlight.getState().muted);
			drawWorld(ctx, sim);
			const showHint = sim.phase === "playing" && sim.distance < 520;
			const snap = useFlight.getState();
			if (snap.phase !== sim.phase || snap.score !== sim.score || snap.best !== sim.best || snap.newBest !== sim.newBest || snap.showHint !== showHint) snap.setSnapshot({
				phase: sim.phase,
				score: sim.score,
				best: sim.best,
				newBest: sim.newBest,
				showHint
			});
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
			engine.current?.ctx.close();
			delete window.__controlsTest;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "flight-canvas",
		"aria-hidden": "true"
	});
}
var fmt = new Intl.NumberFormat("fa-IR");
function Hud() {
	const phase = useFlight((s) => s.phase);
	const score = useFlight((s) => s.score);
	const best = useFlight((s) => s.best);
	const newBest = useFlight((s) => s.newBest);
	const showHint = useFlight((s) => s.showHint);
	const muted = useFlight((s) => s.muted);
	const request = useFlight((s) => s.request);
	const toggleMuted = useFlight((s) => s.toggleMuted);
	const showCard = phase === "ready" || phase === "paused" || phase === "crashed";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "hud",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hud-top",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "score-block",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "score-label",
					children: phase === "ready" ? "بهترین" : "مسافت"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "score-value",
					children: [fmt.format(phase === "ready" ? best : score), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "score-label",
						children: " متر"
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "icon-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "icon-btn",
					"data-ui": "mute",
					"aria-label": muted ? "روشن کردن صدا" : "قطع صدا",
					"aria-pressed": muted,
					onClick: toggleMuted,
					children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {
						size: 20,
						strokeWidth: 2
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
						size: 20,
						strokeWidth: 2
					})
				}), phase === "playing" || phase === "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "icon-btn",
					"data-ui": "pause",
					"aria-label": phase === "paused" ? "ادامه" : "توقف",
					onClick: () => request(phase === "paused" ? "resume" : "pause"),
					children: phase === "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
						size: 20,
						strokeWidth: 2
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
						size: 20,
						strokeWidth: 2
					})
				}) : null]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hud-bottom",
			children: [showHint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "hint-chip",
				children: "انگشت را نگه دار تا اوج بگیری"
			}) : null, showCard ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "card card-swap",
				"data-ui": "card",
				"aria-live": "polite",
				children: [
					phase === "ready" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "بازی موبایل"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "پرواز" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede",
							children: "هواپیما خودش جلو می‌رود. صفحه را نگه دار تا بالا بروی و رها کن تا پایین بیاید. به ابرها نخور."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "fine kbd-hint",
							children: "در رایانه، کلید بالا یا فاصله برای اوج و کلید پایین برای فرود."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-primary",
							"data-ui": "start",
							onClick: () => request("start"),
							children: "شروع"
						})
					] }) : null,
					phase === "paused" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "توقف"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "مکث" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "lede",
							children: "هر وقت خواستی ادامه بده. آسمان سرجایش می‌ماند."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-primary",
							"data-ui": "resume",
							onClick: () => request("resume"),
							children: "ادامه"
						})
					] }) : null,
					phase === "crashed" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "پایان پرواز"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "فرود سخت" }),
						newBest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "record",
							children: "رکورد جدید"
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "stat-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "stat",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "مسافت" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: fmt.format(score) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "stat",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "بهترین" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: fmt.format(best) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn btn-primary",
							"data-ui": "retry",
							onClick: () => request("restart"),
							children: "دوباره"
						})
					] }) : null
				]
			}) : null]
		})]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "game-root",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlightCanvas, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hud, {})]
	});
}
//#endregion
export { Home as component };
