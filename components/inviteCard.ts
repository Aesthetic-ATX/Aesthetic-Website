/**
 * The invitation image a visitor sends (2026-12-08, from the user's design "Modern Lime Christmas
 * Invitation.png"). Drawn on the visitor's device, 1128x1394 like the design: cream paper, a double
 * rule frame, the friend's name and the greeting inside a lime brush loop, WHAT / WHEN / WHERE with
 * divider ticks, FROM with a lime ✕ and underline, the pine branch (lifted from the design as
 * /images/invite-pine-v1.png), and the domain. Only the words change per card.
 */
export type CardInput = {
  to: string;
  greeting: string;      // "love came looking for you. Come with me." (split at the full stop)
  kicker: string;        // "CHRISTMAS AT AESTHETIC"
  rows: [string, string][];
  domain: string;
  /** A typed name is set in the serif; a drawn signature is the pad's own pixels. */
  sig: { text: string } | { canvas: HTMLCanvasElement; box: { l: number; t: number; r: number; b: number } };
  pine: HTMLImageElement | null;
};

export const CARD_W = 1128, CARD_H = 1394;
const INK = "#141414", LIME = "#D2EE0A", PAPER = "#FAF5EF";
const STAR = "M50 6 L57 43 L94 50 L57 57 L50 94 L43 57 L6 50 L43 43 Z";

type C2 = CanvasRenderingContext2D;
const font = (x: C2, size: number, serif = false, weight = 500) => {
  x.font = `${serif ? "italic " : ""}${weight} ${size}px ${serif ? "Spectral, Georgia, serif" : "Jost, Futura, sans-serif"}`;
};
const track = (x: C2, px: number) => {
  if ("letterSpacing" in x) (x as C2 & { letterSpacing: string }).letterSpacing = `${px}px`;
};
/** Shrink a line until it fits. */
const fit = (x: C2, text: string, max: number, min: number, width: number, serif: boolean, weight = 500) => {
  let s = max;
  for (; s > min; s -= 2) { font(x, s, serif, weight); if (x.measureText(text).width <= width) break; }
  font(x, s, serif, weight);
  return s;
};

/** A dry brush: a tapered stroke drawn a few times with small offsets so the edge breaks up. */
function brush(x: C2, pts: [number, number][], width: number, seed = 1) {
  let s = seed;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  x.save();
  x.strokeStyle = LIME; x.lineCap = "round"; x.lineJoin = "round";
  for (let pass = 0; pass < 4; pass++) {
    const ox = (rnd() - 0.5) * width * 0.35, oy = (rnd() - 0.5) * width * 0.35;
    x.globalAlpha = pass === 0 ? 0.95 : 0.4;
    for (let i = 1; i < pts.length; i++) {
      const t = i / (pts.length - 1);
      const taper = Math.min(1, t / 0.12, (1 - t) / 0.18);   // thin at both ends, a quicker lift at the end
      x.lineWidth = Math.max(1, width * (pass === 0 ? 1 : 0.6) * (0.35 + 0.65 * taper) * (0.85 + rnd() * 0.3));
      x.beginPath(); x.moveTo(pts[i - 1][0] + ox, pts[i - 1][1] + oy); x.lineTo(pts[i][0] + ox, pts[i][1] + oy); x.stroke();
    }
  }
  x.restore();
}

/** The loop round the greeting: an ellipse drawn as one hand stroke that overshoots its start. */
function loop(cx: number, cy: number, rx: number, ry: number, rot: number) {
  const pts: [number, number][] = [];
  const a0 = Math.PI * 0.62, a1 = a0 + Math.PI * 2.12, n = 160;
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * (i / n), grow = 1 + 0.05 * (i / n);
    const ex = Math.cos(a) * rx * grow, ey = Math.sin(a) * ry * grow;
    pts.push([cx + ex * Math.cos(rot) - ey * Math.sin(rot), cy + ex * Math.sin(rot) + ey * Math.cos(rot)]);
  }
  return pts;
}

export function drawInviteCard(k: HTMLCanvasElement, c: CardInput) {
  k.width = CARD_W; k.height = CARD_H;
  const x = k.getContext("2d")!;
  const L = 92, R = CARD_W - 82;

  // paper, a little darker towards the lower middle, like the design's light
  x.fillStyle = PAPER; x.fillRect(0, 0, CARD_W, CARD_H);
  const glow = x.createRadialGradient(CARD_W * 0.55, CARD_H * 0.72, 80, CARD_W * 0.55, CARD_H * 0.72, CARD_W * 0.8);
  glow.addColorStop(0, "rgba(160,120,80,0.07)"); glow.addColorStop(1, "rgba(160,120,80,0)");
  x.fillStyle = glow; x.fillRect(0, 0, CARD_W, CARD_H);

  // double rule frame
  x.strokeStyle = INK; x.lineWidth = 3; x.strokeRect(22, 22, CARD_W - 44, CARD_H - 44);
  x.lineWidth = 2; x.strokeRect(40, 40, CARD_W - 80, CARD_H - 80);

  // header
  x.fillStyle = INK; font(x, 27, false, 700); track(x, 5.5);
  x.fillText(`AN INVITATION · ${c.kicker}`, L, 118);
  track(x, 0);
  x.save(); x.translate(985, 76); x.scale(0.64, 0.64);
  const star = new Path2D(STAR);
  x.fillStyle = PAPER; x.fill(star); x.lineWidth = 7; x.lineJoin = "round"; x.strokeStyle = INK; x.stroke(star);
  x.restore();
  x.fillStyle = INK; x.fillRect(L, 155, R - L - 0, 3);

  // the friend's name, then the greeting in two lines, inside the loop
  const [g1, ...rest] = c.greeting.split(/(?<=\.)\s+/);
  const g2 = rest.join(" ");
  const name = `${c.to},`;
  brush(x, loop(566, 452, 470, 130, -0.12), 11, 7);   // under the words, as in the design
  const ns = fit(x, name, 176, 96, R - L - 20, true);
  x.fillStyle = INK; x.fillText(name, L - 8, 332 - (176 - ns) * 0.35);
  const gs = fit(x, g1, 80, 52, R - 140 - 20, true);
  x.fillText(g1, 138, 442);
  if (g2) { font(x, gs, true); x.fillText(g2, 140, 530); }

  // what / when / where
  x.fillRect(82, 652, R - 82 + 2, 3);
  let y = 655;
  c.rows.forEach(([k2, v], i) => {
    const h = i === c.rows.length - 1 ? 92 : 90;
    font(x, 26, false, 700); track(x, 5); x.fillText(k2, L + 2, y + h / 2 + 10); track(x, 0);
    x.fillRect(274, y + 22, 2, h - 44);
    fit(x, v, 40, 28, R - 326, false, 500); x.fillText(v, 326, y + h / 2 + 14);
    y += h;
    if (i < c.rows.length - 1) x.fillRect(78, y, R - 78 + 4, 1.5);
  });
  x.fillRect(82, y, R - 82 + 2, 3);

  // the pine branch, lower right
  if (c.pine && c.pine.complete && c.pine.naturalWidth) x.drawImage(c.pine, 540, y - 8, 530, 320);

  // from
  font(x, 26, false, 700); track(x, 5); x.fillText("FROM", L + 2, y + 92); track(x, 0);
  const sx = 138, base = y + 268, maxW = 400, maxH = 170;
  if ("text" in c.sig) {
    fit(x, c.sig.text, 172, 80, maxW + 20, true);
    x.fillStyle = INK; x.fillText(c.sig.text, sx, base);
  } else {
    const { canvas: s, box } = c.sig;
    const d = s.width / (s.getBoundingClientRect().width || s.width) || 1, m = 6;
    const l = Math.max(0, box.l - m), t = Math.max(0, box.t - m);
    const w = Math.min(s.width / d, box.r + m) - l, h = Math.min(s.height / d, box.b + m) - t;
    const sc = Math.min(maxW / w, maxH / h);
    x.drawImage(s, l * d, t * d, w * d, h * d, sx, base + 12 - h * sc, w * sc, h * sc);
  }
  // lime ✕ and the underline
  brush(x, [[78, base + 30], [96, base + 8], [114, base - 14], [128, base - 30]], 9, 3);
  brush(x, [[80, base - 24], [100, base - 2], [124, base + 26]], 9, 5);
  const ul: [number, number][] = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; ul.push([112 + t * 278, base + 50 - t * 20 - Math.sin(t * Math.PI) * 6]); }
  brush(x, ul, 8, 9);

  // domain
  x.fillStyle = INK; font(x, 27, false, 700); track(x, 8); x.textAlign = "right";
  x.fillText(c.domain.toUpperCase(), R + 4, CARD_H - 101);
  x.textAlign = "left"; track(x, 0);
  return k;
}
