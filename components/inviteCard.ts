/**
 * The invitation image a visitor sends (2026-12-08, from the user's design "Modern Lime Christmas
 * Invitation.png"), redone in the brand on 2026-12-08: sheet stock, black ink, sky for the hand marks.
 * 1128x1394: a double rule frame, the friend's name and the greeting, WHAT / WHEN /
 * WHERE with divider ticks, FROM with a sky ✕ on an ink signing line, the pine branch printed in black only
 * (/images/invite-pine-ink-v1.png), and the domain. Only the words change per card.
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
/* Brand inks only (DESIGN.md): black, the sheet stock, and sky for the hand-drawn ✕. */
const INK = "#000000", SKY = "#66CCFF", PAPER = "#FEFCF9";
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
  x.strokeStyle = SKY; x.lineCap = "round"; x.lineJoin = "round";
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

export function drawInviteCard(k: HTMLCanvasElement, c: CardInput) {
  k.width = CARD_W; k.height = CARD_H;
  const x = k.getContext("2d")!;
  const L = 92, R = CARD_W - 82;

  // flat sheet stock, the way the bulletin is printed
  x.fillStyle = PAPER; x.fillRect(0, 0, CARD_W, CARD_H);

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

  // the friend's name, then the greeting in two lines
  const [g1, ...rest] = c.greeting.split(/(?<=\.)\s+/);
  const g2 = rest.join(" ");
  const name = `${c.to},`;
  const ns = fit(x, name, 176, 96, R - L - 20, true);
  const ny = 332 - (176 - ns) * 0.35;
  const nameBottom = ny + x.measureText(name).actualBoundingBoxDescent;
  const gs = fit(x, g1, 80, 52, R - 140 - 20, true);
  // the greeting stands plain, below the name's descender (no loop: user, 2026-12-08)
  const g1y = Math.max(442, nameBottom + 24 + x.measureText(g1).actualBoundingBoxAscent);
  x.fillStyle = INK;
  font(x, ns, true); x.fillText(name, L - 8, ny);
  font(x, gs, true); x.fillText(g1, 138, g1y);
  if (g2) x.fillText(g2, 140, g1y + gs * 1.1);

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
  if (c.pine && c.pine.complete && c.pine.naturalWidth) x.drawImage(c.pine, 580, y + 28, 480, 290);   // clear of the rule above it (user, 2026-12-08)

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
  // sky ✕ on a plain ink signing line, like the card on the page
  // the line sits a clear 36px under the name's baseline (user, 2026-12-08); the ✕ rests on it
  const ln = base + 40;
  brush(x, [[84, ln - 8], [98, ln - 24], [112, ln - 40], [122, ln - 52]], 8, 3);
  brush(x, [[86, ln - 48], [102, ln - 30], [120, ln - 10]], 8, 5);
  x.fillStyle = INK; x.fillRect(L - 4, ln, 432, 3);

  // domain
  x.fillStyle = INK; font(x, 27, false, 700); track(x, 8); x.textAlign = "right";
  x.fillText(c.domain.toUpperCase(), R + 4, CARD_H - 101);
  x.textAlign = "left"; track(x, 0);
  return k;
}
