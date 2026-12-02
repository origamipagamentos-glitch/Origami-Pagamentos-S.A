const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=";
const frames = new WeakMap<HTMLElement, number>();

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Efeito de texto "baralhado" que se resolve no texto final (estilo terminal). */
export function scramble(el: HTMLElement | null, to: string, duration = 650) {
  if (!el) return;
  if (prefersReducedMotion()) {
    el.textContent = to;
    return;
  }
  const prev = frames.get(el);
  if (prev) cancelAnimationFrame(prev);
  const start = performance.now();
  const len = to.length;
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration);
    const settled = Math.floor(p * len);
    let out = "";
    for (let i = 0; i < len; i++) {
      const c = to[i];
      out += c === " " || i < settled ? c : CHARS[(Math.random() * CHARS.length) | 0];
    }
    el.textContent = out;
    if (p < 1) frames.set(el, requestAnimationFrame(step));
    else {
      el.textContent = to;
      frames.delete(el);
    }
  };
  frames.set(el, requestAnimationFrame(step));
}
