/// <reference types="vite/client" />

import { BaseEpisode, type EpisodeMetadata, type EpisodeScene } from '../../../prompts/BaseEpisode';

const PAPER = '#f4eddc';
const INK = '#17191d';
const AMBER = '#f4a340';
const TEAL = '#00a7a7';

interface SceneSpec {
  id: number;
  title: string;
  duration: number;
  speaker: string;
  lines: string[];
  sfx: string;
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => void;
}

const TAU = Math.PI * 2;

const rand = (seed: number): number => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

function paper(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(23, 25, 29, 0.035)';
  for (let i = 0; i < 140; i += 1) {
    const x = rand(i * 3.1) * w;
    const y = rand(i * 7.7) * h;
    const r = 1 + rand(i * 1.9) * 2.4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
}

function ink(ctx: CanvasRenderingContext2D, width: number) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
}

function head(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  opts: { eyes?: 'dot' | 'wide' | 'shut'; mouth?: 'flat' | 'open' | 'grin' | 'smirk'; sweat?: boolean; look?: number; } = {},
) {
  const { eyes = 'dot', mouth = 'flat', sweat = false, look = 0 } = opts;
  ink(ctx, r * 0.16);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();

  const ex = r * 0.42;
  const ey = y - r * 0.08 + look * r * 0.06;
  ctx.fillStyle = INK;
  for (const side of [-1, 1]) {
    if (eyes === 'wide') {
      ctx.beginPath();
      ctx.arc(x + side * ex, ey, r * 0.2, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + side * ex, ey, r * 0.07, 0, TAU);
      ctx.fill();
    } else if (eyes === 'shut') {
      ink(ctx, r * 0.14);
      ctx.beginPath();
      ctx.moveTo(x + side * ex - r * 0.14, ey);
      ctx.lineTo(x + side * ex + r * 0.14, ey);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x + side * ex, ey, r * 0.09, 0, TAU);
      ctx.fill();
    }
  }

  ink(ctx, r * 0.14);
  const my = y + r * 0.42;
  if (mouth === 'open') {
    ctx.beginPath();
    ctx.arc(x, my, r * 0.22, 0.06 * Math.PI, 0.94 * Math.PI);
    ctx.stroke();
  } else if (mouth === 'grin') {
    ctx.beginPath();
    ctx.arc(x, my - r * 0.14, r * 0.42, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.stroke();
  } else if (mouth === 'smirk') {
    ctx.beginPath();
    ctx.moveTo(x - r * 0.2, my);
    ctx.quadraticCurveTo(x + r * 0.1, my + r * 0.12, x + r * 0.28, my - r * 0.12);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(x - r * 0.22, my);
    ctx.lineTo(x + r * 0.22, my);
    ctx.stroke();
  }

  if (sweat) {
    ctx.fillStyle = TEAL;
    ctx.beginPath();
    ctx.ellipse(x + r * 0.95, y - r * 0.55, r * 0.13, r * 0.22, -0.3, 0, TAU);
    ctx.fill();
  }
}

function messyHair(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ink(ctx, r * 0.17);
  for (let i = 0; i < 5; i += 1) {
    const a = -Math.PI * 0.86 + i * 0.24;
    const len = r * (0.55 + rand(i) * 0.45);
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95);
    ctx.lineTo(x + Math.cos(a - 0.2) * (r + len), y + Math.sin(a - 0.2) * (r + len));
    ctx.stroke();
  }
}

function stickman(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  opts: {
    hair?: boolean;
    jacket?: boolean;
    lean?: number;
    armA?: number;
    armB?: number;
    eyes?: 'dot' | 'wide' | 'shut';
    mouth?: 'flat' | 'open' | 'grin' | 'smirk';
    sweat?: boolean;
    look?: number;
    legs?: boolean;
  } = {},
) {
  const {
    hair = false,
    jacket = false,
    lean = 0,
    armA = 0.9,
    armB = 0.9,
    eyes = 'dot',
    mouth = 'flat',
    sweat = false,
    look = 0,
    legs = true,
  } = opts;

  const r = s * 0.34;
  const hipY = y + s * 0.24;
  const shoulderY = y - s * 0.06;
  const cx = x + lean * s * 0.16;

  ink(ctx, s * 0.055);
  ctx.beginPath();
  ctx.moveTo(cx, hipY);
  ctx.lineTo(x + lean * s * 0.1, shoulderY);
  ctx.stroke();

  if (legs) {
    ctx.beginPath();
    ctx.moveTo(cx, hipY);
    ctx.lineTo(x - s * 0.16, y + s * 0.62);
    ctx.moveTo(cx, hipY);
    ctx.lineTo(x + s * 0.2, y + s * 0.62);
    ctx.stroke();
  }

  const arm = (angle: number, dir: number) => {
    const sx = cx + dir * s * 0.06;
    const sy = shoulderY + s * 0.02;
    const ex = sx + dir * Math.cos(angle) * s * 0.3;
    const ey = sy + Math.sin(angle) * s * 0.3;
    const hx = ex + dir * Math.cos(angle - 0.5) * s * 0.26;
    const hy = ey + Math.sin(angle - 0.5) * s * 0.26;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.lineTo(hx, hy);
    ctx.stroke();
  };
  arm(armA, -1);
  arm(armB, 1);

  const hx = x + lean * s * 0.18;
  const hy = shoulderY - r * 0.72;
  head(ctx, hx, hy, r, { eyes, mouth, sweat, look });

  if (hair) messyHair(ctx, hx, hy, r);

  if (jacket) {
    ctx.fillStyle = 'rgba(0, 167, 167, 0.2)';
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.17, shoulderY + s * 0.04);
    ctx.lineTo(cx + s * 0.17, shoulderY + s * 0.04);
    ctx.lineTo(cx + s * 0.12, shoulderY + s * 0.34);
    ctx.lineTo(cx - s * 0.1, shoulderY + s * 0.34);
    ctx.closePath();
    ctx.fill();
    ink(ctx, s * 0.045);
    ctx.stroke();
  }
}

function phone(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, shake: number) {
  ctx.save();
  ctx.translate(x + shake, y);
  ink(ctx, s * 0.05);
  ctx.fillStyle = '#fffdf7';
  ctx.beginPath();
  ctx.roundRect(-s * 0.3, -s * 0.55, s * 0.6, s * 1.1, s * 0.1);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = TEAL;
  ctx.globalAlpha = 0.18;
  ctx.beginPath();
  ctx.roundRect(-s * 0.24, -s * 0.46, s * 0.48, s * 0.92, s * 0.06);
  ctx.fill();
  ctx.restore();
}

function bubble(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, t: number, color: string) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 3.2);
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = 24 + pulse * 26;
  ctx.fillStyle = '#fffdf7';
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, h * 0.24);
  ctx.fill();
  ctx.restore();
  ink(ctx, 5);
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, h * 0.24);
  ctx.stroke();

  ctx.strokeStyle = color;
  ctx.lineWidth = 6 + pulse * 3;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - h / 2, w, h, h * 0.24);
  ctx.stroke();

  ink(ctx, 5);
  for (let i = 0; i < 3; i += 1) {
    const dy = -h * 0.18 + i * h * 0.19;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.32, y + dy);
    ctx.lineTo(x + w * (0.18 + rand(i + 1) * 0.14), y + dy);
    ctx.stroke();
  }
}

// ── Scene 01 ────────────────────────────────────────────────────────────────
function scene01(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const shake = Math.sin(t * 40) * (t < 0.7 ? 10 : 2);
  const cx = w * 0.5;
  const cy = h * 0.46;

  phone(ctx, cx, cy, w * 0.72, shake);

  const avatarX = cx - w * 0.26;
  const avatarY = cy - h * 0.2;
  ctx.save();
  ctx.translate(avatarX, avatarY);
  ctx.fillStyle = 'rgba(244, 163, 64, 0.35)';
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.11, 0, TAU);
  ctx.fill();
  ctx.restore();
  head(ctx, avatarX, avatarY, w * 0.075, { mouth: 'grin' });
  messyHair(ctx, avatarX, avatarY, w * 0.075);

  const appear = Math.min(1, t / 0.8);
  if (appear > 0.05) {
    ctx.save();
    ctx.globalAlpha = appear;
    bubble(ctx, cx, cy + h * 0.14, w * 0.62, h * 0.2, t, AMBER);
    ctx.restore();
  }
}

// ── Scene 02 ────────────────────────────────────────────────────────────────
function scene02(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const shakeX = Math.sin(t * 22) * 5;
  const lean = -0.5 + Math.min(1, t / 1.2) * 0.4;
  const desk = h * 0.68;

  ctx.save();
  ctx.translate(shakeX, 0);

  // desk
  ink(ctx, 7);
  ctx.beginPath();
  ctx.moveTo(w * 0.1, desk);
  ctx.lineTo(w * 0.9, desk);
  ctx.stroke();

  // messy papers
  for (let i = 0; i < 5; i += 1) {
    const px = w * (0.14 + i * 0.17);
    const py = desk - 12 - (i % 2) * 14;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((rand(i) - 0.5) * 0.5);
    ctx.fillStyle = '#fffdf7';
    ctx.fillRect(-42, -30, 84, 60);
    ink(ctx, 4);
    ctx.strokeRect(-42, -30, 84, 60);
    ctx.restore();
  }

  stickman(ctx, w * 0.42, h * 0.44, h * 0.3, {
    jacket: true,
    lean,
    armA: 1.5,
    armB: 1.1,
    eyes: 'wide',
    mouth: 'open',
    sweat: true,
    look: 1,
  });

  phone(ctx, w * 0.72, h * 0.42, w * 0.24, Math.sin(t * 26) * 3);

  ctx.restore();
}

// ── Scene 03 ────────────────────────────────────────────────────────────────
function scene03(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const table = h * 0.62;

  // table
  ink(ctx, 8);
  ctx.fillStyle = 'rgba(244, 163, 64, 0.25)';
  ctx.beginPath();
  ctx.roundRect(w * 0.22, table, w * 0.56, h * 0.06, 8);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(w * 0.3, table + h * 0.06);
  ctx.lineTo(w * 0.3, table + h * 0.22);
  ctx.moveTo(w * 0.7, table + h * 0.06);
  ctx.lineTo(w * 0.7, table + h * 0.22);
  ctx.stroke();

  // iced teas
  for (const cx of [w * 0.4, w * 0.6]) {
    ctx.fillStyle = TEAL;
    ctx.beginPath();
    ctx.roundRect(cx - 18, table - 42, 36, 42, 6);
    ctx.fill();
    ink(ctx, 4);
    ctx.strokeRect(cx - 18, table - 42, 36, 42);
  }

  const wave = Math.sin(t * 9);
  stickman(ctx, w * 0.28, h * 0.38, h * 0.26, {
    jacket: true,
    lean: 0.15,
    armA: 1.1 + wave * 0.5,
    armB: 0.9 - wave * 0.5,
    mouth: 'open',
    look: 1,
  });
  stickman(ctx, w * 0.72, h * 0.4, h * 0.26, {
    hair: true,
    lean: -0.35,
    armA: 0.7,
    armB: 0.6,
    eyes: 'shut',
    mouth: 'smirk',
  });

  // floating flowchart
  for (let i = 0; i < 4; i += 1) {
    const angle = t * 0.8 + i * (TAU / 4);
    const fx = w * 0.5 + Math.cos(angle) * w * 0.24;
    const fy = h * 0.24 + Math.sin(angle) * h * 0.06;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(Math.sin(angle) * 0.15);
    ctx.fillStyle = i % 2 ? AMBER : TEAL;
    ctx.fillRect(-22, -14, 44, 28);
    ctx.restore();
  }
}

// ── Scene 04 ────────────────────────────────────────────────────────────────
function scene04(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const nod = Math.sin(t * 2.2) * 0.06;

  // warm amber highlight
  const g = ctx.createRadialGradient(w * 0.6, h * 0.4, 10, w * 0.6, h * 0.4, w * 0.7);
  g.addColorStop(0, 'rgba(244, 163, 64, 0.35)');
  g.addColorStop(1, 'rgba(244, 163, 64, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // laptop
  ctx.save();
  ctx.translate(w * 0.68, h * 0.48);
  ink(ctx, 8);
  ctx.fillStyle = '#fffdf7';
  ctx.beginPath();
  ctx.roundRect(-w * 0.16, -h * 0.1, w * 0.32, h * 0.2, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = TEAL;
  ctx.globalAlpha = 0.2;
  ctx.beginPath();
  ctx.roundRect(-w * 0.14, -h * 0.08, w * 0.28, h * 0.16, 6);
  ctx.fill();
  ctx.restore();

  stickman(ctx, w * 0.38, h * 0.46, h * 0.32, {
    hair: true,
    jacket: true,
    lean: 0.55 + nod,
    armA: 0.6,
    armB: 0.5,
    eyes: 'shut',
    mouth: 'grin',
  });

  // lazy pointing arm
  ink(ctx, h * 0.02);
  ctx.beginPath();
  ctx.moveTo(w * 0.42, h * 0.42);
  ctx.quadraticCurveTo(w * 0.55, h * 0.44, w * 0.63, h * 0.46);
  ctx.stroke();
}

// ── Scene 05 ────────────────────────────────────────────────────────────────
function scene05(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const glow = 0.55 + 0.45 * Math.sin(t * 4);

  // laptop
  ctx.save();
  ctx.translate(w * 0.5, h * 0.42);
  ctx.shadowColor = TEAL;
  ctx.shadowBlur = 40 + glow * 40;
  ctx.fillStyle = '#fffdf7';
  ink(ctx, 8);
  ctx.beginPath();
  ctx.roundRect(-w * 0.28, -h * 0.14, w * 0.56, h * 0.28, 12);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  const build = Math.min(1, t / 3.4);
  const cards = 6;
  for (let i = 0; i < cards; i += 1) {
    const local = (build * cards - i) / 1.2;
    if (local <= 0) continue;
    const p = Math.min(1, local);
    const angle = -Math.PI * 0.5 + (i - (cards - 1) / 2) * 0.3;
    const dist = h * 0.1 + p * h * 0.26;
    const cx = w * 0.5 + Math.cos(angle) * dist;
    const cy = h * 0.42 + Math.sin(angle) * dist;
    const cw = w * 0.26;
    const ch = h * 0.1;
    ctx.save();
    ctx.globalAlpha = p;
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(t + i) * 0.05);
    ctx.fillStyle = i % 2 ? AMBER : TEAL;
    ctx.beginPath();
    ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 10);
    ctx.fill();
    ctx.fillStyle = '#fffdf7';
    ctx.beginPath();
    ctx.roundRect(-cw / 2 + 8, -ch / 2 + 8, cw * 0.32, ch - 16, 6);
    ctx.fill();
    ctx.restore();
  }

  // light rays
  ctx.save();
  ctx.globalAlpha = 0.25 + glow * 0.25;
  ctx.strokeStyle = AMBER;
  ctx.lineWidth = 4;
  for (let i = 0; i < 8; i += 1) {
    const a = (t * 0.6 + i * (TAU / 8)) % TAU;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.15, h * 0.42 + Math.sin(a) * w * 0.15);
    ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.45, h * 0.42 + Math.sin(a) * w * 0.45);
    ctx.stroke();
  }
  ctx.restore();

  stickman(ctx, w * 0.5, h * 0.72, h * 0.2, {
    jacket: true,
    legs: false,
    armA: 1.6,
    armB: 1.5,
    eyes: 'wide',
    mouth: 'open',
  });
}

// ── Scene 06 ────────────────────────────────────────────────────────────────
function scene06(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  const zoom = 1 + Math.min(1, t / 0.8) * 0.12;

  // spotlight
  const g = ctx.createRadialGradient(w * 0.5, h * 0.44, 30, w * 0.5, h * 0.44, w * 0.75);
  g.addColorStop(0, 'rgba(23, 25, 29, 0.02)');
  g.addColorStop(1, 'rgba(23, 25, 29, 0.35)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w * 0.5, h * 0.44);
  ctx.scale(zoom, zoom);
  ctx.translate(-w * 0.5, -h * 0.44);

  stickman(ctx, w * 0.5, h * 0.46, h * 0.34, {
    jacket: true,
    legs: false,
    armA: 1.4,
    armB: 1.2,
    eyes: 'wide',
    mouth: 'open',
    sweat: true,
  });
  ctx.restore();

  // orbiting question marks
  for (let i = 0; i < 5; i += 1) {
    const a = t * 1.2 + i * (TAU / 5);
    const qx = w * 0.5 + Math.cos(a) * w * 0.32;
    const qy = h * 0.3 + Math.sin(a) * h * 0.08;
    ctx.save();
    ctx.fillStyle = i % 2 ? AMBER : TEAL;
    ctx.font = `700 ${w * 0.07}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('?', qx, qy);
    ctx.restore();
  }
}

// ── Scene 07 ────────────────────────────────────────────────────────────────
function scene07(ctx: CanvasRenderingContext2D, w: number, h: number, t: number) {
  // mysterious teal glow
  const pull = 1.25 - Math.min(1, t / 4) * 0.25;
  ctx.save();
  ctx.translate(w * 0.5, h * 0.5);
  ctx.scale(pull, pull);
  ctx.translate(-w * 0.5, -h * 0.5);

  // blueprint backdrop
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i += 1) {
    ctx.beginPath();
    ctx.moveTo(0, (i / 14) * h);
    ctx.lineTo(w, (i / 14) * h);
    ctx.moveTo((i / 14) * w, 0);
    ctx.lineTo((i / 14) * w, h);
    ctx.stroke();
  }
  ctx.restore();

  // gears
  for (let i = 0; i < 4; i += 1) {
    const gx = w * 0.2 + (i % 2) * w * 0.6;
    const gy = h * 0.24 + Math.floor(i / 2) * h * 0.22;
    const gr = w * 0.11;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.rotate(t * (i % 2 ? -0.5 : 0.5));
    ink(ctx, 5);
    ctx.strokeStyle = TEAL;
    ctx.beginPath();
    ctx.arc(0, 0, gr, 0, TAU);
    ctx.stroke();
    for (let k = 0; k < 8; k += 1) {
      const a = (k / 8) * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * gr, Math.sin(a) * gr);
      ctx.lineTo(Math.cos(a) * (gr + 14), Math.sin(a) * (gr + 14));
      ctx.stroke();
    }
    ctx.restore();
  }

  // silhouette
  const sx = w * 0.5;
  const sy = h * 0.62;
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.arc(sx, sy - h * 0.13, h * 0.055, 0, TAU);
  ctx.fill();
  ctx.fillRect(sx - w * 0.035, sy - h * 0.08, w * 0.07, h * 0.16);
  ctx.beginPath();
  ctx.moveTo(sx - w * 0.035, sy + h * 0.08);
  ctx.lineTo(sx - w * 0.06, sy + h * 0.16);
  ctx.lineTo(sx - w * 0.01, sy + h * 0.16);
  ctx.lineTo(sx, sy + h * 0.1);
  ctx.lineTo(sx + w * 0.01, sy + h * 0.16);
  ctx.lineTo(sx + w * 0.06, sy + h * 0.16);
  ctx.lineTo(sx + w * 0.035, sy + h * 0.08);
  ctx.fill();
  ctx.restore();

  // floating particles
  for (let i = 0; i < 26; i += 1) {
    const px = rand(i * 5.3) * w;
    const py = (rand(i * 2.7) * h + t * (14 + rand(i) * 26)) % h;
    ctx.fillStyle = i % 3 === 0 ? AMBER : TEAL;
    ctx.globalAlpha = 0.35 + rand(i + 4) * 0.4;
    ctx.beginPath();
    ctx.arc(px, py, 2 + rand(i * 1.3) * 3, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

const SCENES: SceneSpec[] = [
  {
    id: 1,
    title: 'Chat Pesan Tiba-Tiba',
    duration: 8,
    speaker: 'GH',
    sfx: 'Suara notif HP bunyi',
    lines: ['Man, apa kabar lo?', 'Eh gue butuh duit nih, ada kerjaan nggak?', 'Lo kerja di bidang web kan?', 'Gue buat sesuatu nih... bagi kerjaan dong!'],
    draw: scene01,
  },
  {
    id: 2,
    title: 'Reaksi Terkejut Narator',
    duration: 6,
    speaker: 'Kamu (Narator)',
    sfx: 'Suara napas kaget',
    lines: ['Buset... ini orang kayak setan.', 'Hilang bertahun-tahun, tau-tau ngabarin butuh duit lagi...'],
    draw: scene02,
  },
  {
    id: 3,
    title: 'Pertemuan di Warung Kopi',
    duration: 8,
    speaker: 'Kamu (Narator)',
    sfx: 'Suara gesekan kaset fast-forward',
    lines: ['Akhirnya gue temuin dia di warung kopi.', 'Gue jelasin proyek perombakan tampilan sistem kantor yang rumit...'],
    draw: scene03,
  },
  {
    id: 4,
    title: 'Respon Tengil GH',
    duration: 9,
    speaker: 'GH',
    sfx: 'Suara korek api / seruput kopi',
    lines: ['Halah, ribet amat. Udah, lo clone aja repo gue,', 'terus lo suruh AI lo prompting pake aturan di dalemnya.', 'Liat sendiri jadinya gimana.'],
    draw: scene04,
  },
  {
    id: 5,
    title: 'Keajaiban Prompt Kilat',
    duration: 10,
    speaker: 'Kamu (Narator)',
    sfx: 'Suara ketikan keyboard cepat → DING!',
    lines: ['Gue ikutin omongannya... cuma modal satu prompt singkat pake kode buatan dia—', 'dan boom! Halaman aplikasinya langsung jadi rapi dalam hitungan detik.'],
    draw: scene05,
  },
  {
    id: 6,
    title: 'Narator Bengong (Freeze Frame)',
    duration: 9,
    speaker: 'Kamu (Narator - pelan & heran)',
    sfx: 'Efek suara FREEZE / Record Scratch + detak jantung',
    lines: ['Gue langsung bengong... apa-apaan nih? Kok bisa?', 'Padahal dia lulusan desain, nggak pernah sekolah koding, dan terkenal paling pemalas...'],
    draw: scene06,
  },
  {
    id: 7,
    title: 'Cliffhanger & Misteri',
    duration: 8,
    speaker: 'Kamu (Narator - Cliffhanger)',
    sfx: 'Musik misterius naik perlahan',
    lines: ['Ini beneran teman kuliah gue... atau makhluk apaan sih?', 'Pas gue bedah lebih dalam isi komputernya, ternyata ini baru permulaan...'],
    draw: scene07,
  },
];

const TOTAL = SCENES.reduce((sum, s) => sum + s.duration, 0);

interface SceneSpan {
  scene: SceneSpec;
  start: number;
  end: number;
}

const SPANS: SceneSpan[] = (() => {
  let cursor = 0;
  return SCENES.map((scene) => {
    const start = cursor;
    cursor += scene.duration;
    return { scene, start, end: cursor };
  });
})();

function spanAt(time: number): SceneSpan {
  return SPANS.find((s) => time >= s.start && time < s.end) ?? SPANS[SPANS.length - 1];
}

export interface Episode1Meta extends EpisodeMetadata { }

export const EPISODE1_META: Episode1Meta = {
  id: 1,
  title: 'Teman Kuliah Pemalas Tiba-Tiba Chat Minta Kerjaan',
  totalDuration: TOTAL,
  scenes: SPANS.map(({ scene, start, end }) => ({
    id: scene.id,
    title: scene.title,
    duration: scene.duration,
    start,
    end,
  })),
};

export function renderEpisode1Frame(ctx: CanvasRenderingContext2D, w: number, h: number, time: number): EpisodeScene {
  const span = spanAt(time);
  const local = time - span.start;

  paper(ctx, w, h);
  ctx.save();
  span.scene.draw(ctx, w, h, local);
  ctx.restore();

  if (span.scene.id === 7) {
    const out = Math.max(0, (local - (span.scene.duration - 1)) / 1);
    if (out > 0) {
      ctx.fillStyle = `rgba(23, 25, 29, ${out})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  return EPISODE1_META.scenes[span.scene.id - 1];
}

export function mountEpisode1(app: HTMLElement) {
  app.innerHTML = `
  <div class="stage">
    <canvas width="1080" height="1920"></canvas>
    <div class="hud">
      <div class="scene-label"></div>
      <div class="narration"></div>
    </div>
  </div>
  <div class="controls">
    <button type="button" data-act="play">Play</button>
    <button type="button" data-act="prev">Prev</button>
    <button type="button" data-act="next">Next</button>
    <input type="range" min="0" max="${TOTAL}" step="0.01" value="0" aria-label="Timeline" />
    <output>0.0s</output>
  </div>
`;

  const canvasEl = app.querySelector<HTMLCanvasElement>('.stage canvas');
  const context = canvasEl?.getContext('2d');
  if (!canvasEl || !context) throw new Error('Missing canvas');
  const canvas: HTMLCanvasElement = canvasEl;
  const ctx: CanvasRenderingContext2D = context;

  const label = app.querySelector<HTMLElement>('.scene-label');
  const narration = app.querySelector<HTMLElement>('.narration');
  const scrubber = app.querySelector<HTMLInputElement>('.controls input[type="range"]');
  const output = app.querySelector<HTMLOutputElement>('.controls output');
  const playButton = app.querySelector<HTMLButtonElement>('[data-act="play"]');

  let time = 0;
  let playing = false;
  let lastFrame = performance.now();
  let lastSceneId = -1;

  function paint() {
    const w = canvas.width;
    const h = canvas.height;
    const span = spanAt(time);
    const local = time - span.start;

    paper(ctx, w, h);
    ctx.save();
    span.scene.draw(ctx, w, h, local);
    ctx.restore();

    // scene transition cue
    if (span.scene.id === 7) {
      const out = Math.max(0, (local - (span.scene.duration - 1)) / 1);
      if (out > 0) {
        ctx.fillStyle = `rgba(23, 25, 29, ${out})`;
        ctx.fillRect(0, 0, w, h);
      }
    }

    if (label) label.textContent = `Scene ${String(span.scene.id).padStart(2, '0')} — ${span.scene.title}`;
    if (output) output.value = `${time.toFixed(1)}s`;
    if (scrubber) scrubber.value = String(time);

    const el = narration;
    if (el) {
      const lineIndex = Math.min(span.scene.lines.length - 1, Math.floor((local / span.scene.duration) * span.scene.lines.length));
      const text = `${span.scene.speaker}: "${span.scene.lines[lineIndex]}"`;
      if (el.dataset.text !== text) {
        el.dataset.text = text;
        el.textContent = text;
      }
    }

    if (span.scene.id !== lastSceneId) {
      lastSceneId = span.scene.id;
    }
  }

  function tick(now: number) {
    const delta = Math.min((now - lastFrame) / 1000, 0.05);
    lastFrame = now;
    if (playing) {
      time += delta;
      if (time >= TOTAL) {
        time = TOTAL;
        playing = false;
        if (playButton) playButton.textContent = 'Play';
      }
    }
    paint();
    requestAnimationFrame(tick);
  }

  function seekScene(index: number) {
    const clamped = Math.max(0, Math.min(SPANS.length - 1, index));
    time = SPANS[clamped].start;
    paint();
  }

  playButton?.addEventListener('click', () => {
    if (time >= TOTAL) time = 0;
    playing = !playing;
    playButton.textContent = playing ? 'Pause' : 'Play';
  });

  app.querySelector('[data-act="prev"]')?.addEventListener('click', () => {
    seekScene(spanAt(time).scene.id - 2);
  });

  app.querySelector('[data-act="next"]')?.addEventListener('click', () => {
    seekScene(spanAt(time).scene.id);
  });

  scrubber?.addEventListener('input', () => {
    time = Number(scrubber.value);
    paint();
  });

  window.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
      event.preventDefault();
      playButton?.click();
    }
    if (event.code === 'ArrowRight') seekScene(spanAt(time).scene.id);
    if (event.code === 'ArrowLeft') seekScene(spanAt(time).scene.id - 2);
  });

  paint();
  requestAnimationFrame(tick);
}

export class Episode1 extends BaseEpisode {
  constructor () {
    super(EPISODE1_META);
  }

  drawFrame(ctx: CanvasRenderingContext2D, width: number, height: number, time: number): EpisodeScene {
    return renderEpisode1Frame(ctx, width, height, time);
  }
}

if (document.body.dataset.episodeStandalone === 'true') {
  const standaloneApp = document.querySelector<HTMLElement>('#app');
  if (standaloneApp) mountEpisode1(standaloneApp);
}
