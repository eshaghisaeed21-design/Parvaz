/** Original side-view airliner. Nose is +x, canvas y grows downward. */

const INK = "#1c2430";
const PAPER = "#f7f4ee";
const BELLY = "#e6e0d4";
const METAL = "#d9d3c7";
const GLASS = "#7aa8bc";
const NAVY = "#1e3a4a";

function strokeFill(ctx: CanvasRenderingContext2D, fill: string): void {
  ctx.fillStyle = fill;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.fill();
  ctx.stroke();
}

export function drawPlane(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  length: number,
  lifting: boolean,
): void {
  const s = length / 240;
  ctx.save();
  ctx.translate(x, y + length * 0.18);
  ctx.scale(1, 0.22);
  ctx.fillStyle = "rgba(30, 45, 58, 0.12)";
  ctx.beginPath();
  ctx.ellipse(0, 0, length * 0.36, length * 0.36, 0, 0, Math.PI * 2);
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
  const cockpit: [number, number, number, number][] = [
    [64, -14, 10, 7],
    [75, -13, 10, 8],
    [86, -10, 9, 8],
    [96, -6, 8, 7],
  ];
  for (const pane of cockpit) {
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
