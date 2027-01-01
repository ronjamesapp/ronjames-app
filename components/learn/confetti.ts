const COLORS = ["#0a0a0a", "#436374", "#8fb0c0", "#dadde2", "#ffc94d"];
/** Paper from the middle of an element, once. Decoration only, and not for people who asked for less motion. */
export function confetti(from: Element) {
  const canvas = document.createElement("canvas"), g = canvas.getContext("2d"), at = from.getBoundingClientRect(); if (!g || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const w = innerWidth, h = innerHeight, s = Math.min(devicePixelRatio || 1, 2), ms = 2600; canvas.className = "ln-party"; canvas.setAttribute("aria-hidden", "true"); canvas.width = w * s; canvas.height = h * s; g.scale(s, s);
  const x = at.left + at.width / 2, y = at.top + at.height / 2, bits = Array.from({ length: 120 }, (_, i) => { const a = -Math.PI / 2 + (Math.random() - .5) * 2.7, v = 260 + Math.random() * 600; return { vx: Math.cos(a) * v, vy: Math.sin(a) * v, size: 6 + Math.random() * 6, color: COLORS[i % COLORS.length], turn: Math.random() * 6.3, spin: (Math.random() - .5) * 12, flip: 5 + Math.random() * 8 }; });
  let start = 0; const draw = (now: number) => {
    start ||= now; const t = (now - start) / 1000; if (t * 1000 >= ms) return canvas.remove();
    const slow = (1 - Math.exp(-2.6 * t)) / 2.6; g.clearRect(0, 0, w, h); g.globalAlpha = Math.min(1, (ms / 1000 - t) / .7);
    for (const p of bits) { g.save(); g.translate(x + p.vx * slow, y + p.vy * slow + 95 * t * t); g.rotate(p.turn + p.spin * slow * 1.5); g.scale(1, Math.cos(p.turn + p.flip * t)); g.fillStyle = p.color; g.fillRect(-p.size / 2, -p.size / 3, p.size, p.size / 1.5); g.restore(); }
    requestAnimationFrame(draw);
  }; document.body.append(canvas); requestAnimationFrame(draw);
}
