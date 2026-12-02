/**
 * Motor de halftone (padrões de pontos laranja) desenhado em <canvas>.
 * Um único ciclo de animação serve todos os canvases; cada um só é redesenhado quando está visível.
 */

export type FieldName = "band" | "soft" | "cell" | "cell2" | "land";
type Field = (x: number, y: number, t: number) => number;

const S = Math.sin;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

export const FIELDS: Record<FieldName, Field> = {
  band: (x, y, t) => {
    const e = clamp((Math.abs(x - 0.5) - 0.2) / 0.3, 0, 1);
    const w = 0.5 + 0.5 * S(x * 9 + y * 5 - t * 0.6);
    const g = Math.max(0, 1 - Math.hypot((x - 0.5) * 1.3, (y - 1.08) * 1.7));
    return e * (0.3 + 0.7 * w) * (0.35 + 0.65 * y) + g * g * 0.9 * (0.65 + 0.35 * S(x * 16 - t * 0.8));
  },
  soft: (x, y, t) => Math.max(0, y - 0.15) * (0.5 + 0.5 * S(x * 6 + y * 4 + t * 0.5)) * 0.8,
  cell: (x, y, t) => Math.max(0, (y - 0.64) * 2.8) * (0.45 + 0.55 * S(x * 6 + S(y * 5 + t * 0.5) * 1.6 + t * 0.4)),
  cell2: (x, y, t) => {
    const d = Math.hypot(x - 0.72, y - 0.78);
    return Math.max(0, 1 - d * 1.9) * (0.55 + 0.45 * S(d * 22 - t * 1.2));
  },
  land: (x, y, t) => {
    const r1 = 0.4 + 0.16 * S(x * 3.1 + 0.8) + 0.06 * S(x * 8.7 + t * 0.15);
    const r2 = 0.6 + 0.1 * S(x * 4.4 + 2.1) + 0.04 * S(x * 12);
    const r3 = 0.8 + 0.06 * S(x * 5.6 + 1.2);
    const sun = Math.max(0, 0.5 - Math.hypot((x - 0.68) * 1.2, (y - 0.3) * 1.6)) * 1.4;
    let v: number;
    if (y < r1) v = sun * (0.7 + 0.3 * S(y * 40 - t));
    else if (y < r2) v = 0.95 - (y - r1) * 2.4;
    else if (y < r3) v = 0.75 - (y - r2) * 2.6;
    else v = 0.55 - (y - r3) * 1.6;
    return v * (0.78 + 0.22 * S(x * 30 + y * 14 + t * 0.7));
  },
};

const STOPS: [number, [number, number, number]][] = [
  [0, [48, 16, 5]],
  [0.32, [138, 50, 7]],
  [0.62, [239, 104, 12]],
  [1, [255, 196, 128]],
];
export function ramp(v: number): string {
  for (let i = 1; i < STOPS.length; i++) {
    if (v <= STOPS[i][0]) {
      const [a0, a] = STOPS[i - 1];
      const [b0, b] = STOPS[i];
      const k = (v - a0) / (b0 - a0);
      return `rgb(${a.map((c, j) => Math.round(c + (b[j] - c) * k)).join(",")})`;
    }
  }
  return "rgb(255,196,128)";
}
export const LEVELS = 14;
export const RAMP = Array.from({ length: LEVELS }, (_, i) => ramp((i + 0.5) / LEVELS));

type Item = {
  cv: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  f: Field;
  gap: number;
  k: number;
  t: number;
  vis: boolean;
  mx: number;
  my: number;
  w: number;
  h: number;
  dpr: number;
};

const items: Item[] = [];
let io: IntersectionObserver | null = null;
let ro: ResizeObserver | null = null;
let running = false;

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function size(o: Item) {
  const r = o.cv.getBoundingClientRect();
  o.dpr = Math.min(2, window.devicePixelRatio || 1);
  o.w = r.width;
  o.h = r.height;
  o.cv.width = Math.max(1, Math.round(r.width * o.dpr));
  o.cv.height = Math.max(1, Math.round(r.height * o.dpr));
}

function draw(o: Item) {
  const { ctx, w, h, gap } = o;
  if (!w || !h) return;
  ctx.setTransform(o.dpr, 0, 0, o.dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const buckets: number[][] = Array.from({ length: LEVELS }, () => []);
  for (let y = gap / 2; y < h; y += gap) {
    for (let x = gap / 2; x < w; x += gap) {
      let v = o.f(x / w, y / h, o.t);
      if (o.mx > -1) {
        const dx = x - o.mx;
        const dy = y - o.my;
        const d = dx * dx + dy * dy;
        if (d < 16900) v += (1 - d / 16900) * 0.55;
      }
      if (v < 0.07) continue;
      if (v > 0.999) v = 0.999;
      buckets[(v * LEVELS) | 0].push(x, y);
    }
  }
  for (let l = 0; l < LEVELS; l++) {
    const a = buckets[l];
    if (!a.length) continue;
    const r = (gap * o.k * (0.28 + (0.72 * (l + 0.5)) / LEVELS)) / 2;
    ctx.fillStyle = RAMP[l];
    ctx.beginPath();
    for (let i = 0; i < a.length; i += 2) {
      ctx.moveTo(a[i] + r, a[i + 1]);
      ctx.arc(a[i], a[i + 1], r, 0, Math.PI * 2);
    }
    ctx.fill();
  }
}

function loop() {
  let last = 0;
  const tick = (now: number) => {
    if (!items.length) {
      running = false;
      return;
    }
    requestAnimationFrame(tick);
    if (now - last < 42) return;
    last = now;
    const t = now / 1000;
    for (const o of items) {
      if (o.vis) {
        o.t = t;
        draw(o);
      }
    }
  };
  requestAnimationFrame(tick);
}

export function registerHalftone(
  cv: HTMLCanvasElement,
  opts: { field: FieldName; gap?: number; k?: number; interactive?: boolean },
): () => void {
  const ctx = cv.getContext("2d");
  if (!ctx) return () => {};
  const o: Item = {
    cv,
    ctx,
    f: FIELDS[opts.field],
    gap: opts.gap ?? 8,
    k: opts.k ?? 0.8,
    t: 0,
    vis: false,
    mx: -1,
    my: -1,
    w: 0,
    h: 0,
    dpr: 1,
  };
  items.push(o);

  io ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        const it = items.find((i) => i.cv === en.target);
        if (!it) return;
        it.vis = en.isIntersecting;
        if (it.vis) draw(it);
      }),
    { rootMargin: "100px" },
  );
  ro ??= new ResizeObserver((entries) =>
    entries.forEach((en) => {
      const it = items.find((i) => i.cv === en.target);
      if (!it) return;
      size(it);
      draw(it);
    }),
  );
  io.observe(cv);
  ro.observe(cv);

  const host = cv.parentElement;
  const onMove = (e: PointerEvent) => {
    const r = cv.getBoundingClientRect();
    o.mx = e.clientX - r.left;
    o.my = e.clientY - r.top;
  };
  const onLeave = () => {
    o.mx = -1;
  };
  const interactive = Boolean(opts.interactive && host && !reduced());
  if (interactive && host) {
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
  }

  if (!reduced() && !running) {
    running = true;
    loop();
  }

  return () => {
    const i = items.indexOf(o);
    if (i >= 0) items.splice(i, 1);
    io?.unobserve(cv);
    ro?.unobserve(cv);
    if (interactive && host) {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    }
  };
}
