"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { interop, type FlowIcon } from "@/lib/content";
import { prefersReducedMotion, scramble } from "@/lib/scramble";
import { ScrambleText } from "./Scramble";

type Pt = { x: number; y: number };
type Paths = { ins: string[]; outs: string[] };

const curve = (a: Pt, b: Pt, horizontal: boolean) =>
  horizontal
    ? `M${a.x} ${a.y}C${(a.x + b.x) / 2} ${a.y} ${(a.x + b.x) / 2} ${b.y} ${b.x} ${b.y}`
    : `M${a.x} ${a.y}C${a.x} ${(a.y + b.y) / 2} ${b.x} ${(a.y + b.y) / 2} ${b.x} ${b.y}`;

/**
 * Interoperabilidade: meios de pagamento → operação Origami → destinos.
 * Os pontos laranja percorrem o caminho do meio activo. Clicar num meio muda o fluxo.
 */
export function Interop() {
  const panel = useRef<HTMLDivElement>(null);
  const core = useRef<HTMLSpanElement>(null);
  const insRef = useRef<(HTMLButtonElement | null)[]>([]);
  const outsRef = useRef<(HTMLDivElement | null)[]>([]);
  const statusRef = useRef<HTMLSpanElement>(null);
  const amountRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const seen = useRef(false);
  const firstRender = useRef(true);

  const [act, setAct] = useState(0);
  const [paths, setPaths] = useState<Paths>({ ins: [], outs: [] });
  const [motion, setMotion] = useState(false);

  // Calcula as ligações a partir da posição real dos elementos (funciona em desktop e telemóvel).
  const measure = useCallback(() => {
    const p = panel.current;
    const c = core.current;
    if (!p || !c) return;
    const R = p.getBoundingClientRect();
    if (!R.width) return;
    const rel = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - R.left, r: r.right - R.left, t: r.top - R.top, b: r.bottom - R.top, cx: (r.left + r.right) / 2 - R.left, cy: (r.top + r.bottom) / 2 - R.top };
    };
    const C = rel(c);
    const first = insRef.current[0];
    if (!first) return;
    const horizontal = first.getBoundingClientRect().right < c.getBoundingClientRect().left;
    const ins = insRef.current.map((el) => {
      if (!el) return "";
      const a = rel(el);
      return curve(horizontal ? { x: a.r, y: a.cy } : { x: a.cx, y: a.b }, horizontal ? { x: C.l, y: C.cy } : { x: C.cx, y: C.t }, horizontal);
    });
    const outs = outsRef.current.map((el) => {
      if (!el) return "";
      const a = rel(el);
      return curve(horizontal ? { x: C.r, y: C.cy } : { x: C.cx, y: C.b }, horizontal ? { x: a.l, y: a.cy } : { x: a.cx, y: a.t }, horizontal);
    });
    setPaths({ ins, outs });
  }, []);

  useEffect(() => {
    setMotion(!prefersReducedMotion());
    measure();
    const p = panel.current;
    if (!p) return;
    const resize = new ResizeObserver(measure);
    resize.observe(p);
    return () => resize.disconnect();
  }, [measure]);

  // Barra de estado com o efeito de texto baralhado.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const m = interop.methods[act];
    scramble(statusRef.current, m.status, 650);
    scramble(amountRef.current, m.amount, 650);
  }, [act]);

  const stop = () => {
    window.clearTimeout(timer.current);
    window.clearInterval(timer.current);
  };
  const start = useCallback((wait = 3600) => {
    stop();
    if (prefersReducedMotion() || !seen.current) return;
    timer.current = window.setTimeout(() => {
      timer.current = window.setInterval(() => setAct((i) => (i + 1) % interop.methods.length), 3600);
    }, wait);
  }, []);

  // Rotação automática só com a secção visível.
  useEffect(() => {
    const p = panel.current;
    if (!p) return;
    const observer = new IntersectionObserver(([entry]) => {
      seen.current = entry.isIntersecting;
      if (entry.isIntersecting) start();
      else stop();
    });
    observer.observe(p);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [start]);

  const choose = (i: number) => {
    setAct(i);
    start(9000);
  };

  const m0 = interop.methods[0];

  return (
    <section className="sec" id="interoperabilidade" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sh">
          <div>
            <p className="lbl">
              <ScrambleText text={interop.label} />
            </p>
            <h2>
              {interop.title[0]} <span className="m">{interop.title[1]}</span>
            </h2>
          </div>
          <p className="sp">{interop.intro}</p>
        </div>

        <div className="iop" ref={panel}>
          <svg className="iol" aria-hidden="true">
            {paths.ins.map((d, i) => (
              <path key={`in${i}`} id={`ioIn${i}`} className={i === act ? "on" : undefined} d={d} />
            ))}
            {paths.outs.map((d, i) => (
              <path key={`out${i}`} id={`ioOut${i}`} className="out" d={d} />
            ))}
            {motion && paths.ins.length > 0 && (
              <g key={`pulses-${act}-${paths.ins[act]}`}>
                {[0, 0.75].map((b) => (
                  <circle key={`pi${b}`} r="3">
                    <animateMotion dur="1.5s" begin={`${b}s`} repeatCount="indefinite">
                      <mpath href={`#ioIn${act}`} />
                    </animateMotion>
                  </circle>
                ))}
                {paths.outs.map((_, i) => (
                  <circle key={`po${i}`} r="2.6">
                    <animateMotion dur="1.5s" begin={`${0.75 + i * 0.12}s`} repeatCount="indefinite">
                      <mpath href={`#ioOut${i}`} />
                    </animateMotion>
                  </circle>
                ))}
              </g>
            )}
          </svg>

          <div className="ioc ioa" role="group" aria-label="Meio de pagamento">
            {interop.methods.map((m, i) => (
              <button
                key={m.title}
                ref={(el) => {
                  insRef.current[i] = el;
                }}
                className="ion"
                type="button"
                aria-pressed={i === act}
                onClick={() => choose(i)}
              >
                <span className="ioi">
                  <FlowGlyph name={m.icon} />
                </span>
                <span>
                  <b>{m.title}</b>
                  <small>{m.sub}</small>
                </span>
              </button>
            ))}
          </div>

          <div className="iocore">
            <span className="iox" ref={core}>
              <svg viewBox="48 479 234 227" aria-hidden="true">
                <use href="#o-sym" />
              </svg>
            </span>
            <b>{interop.core.title}</b>
            <small>{interop.core.sub}</small>
          </div>

          <div className="ioc iob" aria-label="Destino">
            {interop.destinations.map((d, i) => (
              <div
                key={d.title}
                ref={(el) => {
                  outsRef.current[i] = el;
                }}
                className="iod"
              >
                <span className="ioi">
                  <FlowGlyph name={d.icon} />
                </span>
                <span>
                  <b>{d.title}</b>
                  <small>{d.sub}</small>
                </span>
              </div>
            ))}
          </div>

          <p className="iost" aria-live="polite">
            <span className="k">
              <i />
              Estado
            </span>
            <span id="ioTxt" ref={statusRef}>
              {m0.status}
            </span>
            <span id="ioAmt" ref={amountRef}>
              {m0.amount}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

function FlowGlyph({ name }: { name: FlowIcon }) {
  return (
    <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
      {name === "card" && <><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6 15h4" /></>}
      {name === "phone" && <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>}
      {name === "globe" && <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" /></>}
      {name === "store" && <path d="M4 9.5V20h16V9.5M3 9.5l2-5h14l2 5M3 9.5h18M9.5 20v-5.5h5V20" />}
      {name === "building" && <><rect x="5" y="3" width="14" height="18" rx="1.5" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10.5 21v-4h3v4" /></>}
      {name === "bank" && <path d="M3 9.5L12 4l9 5.5M4.5 10v8M9.5 10v8M14.5 10v8M19.5 10v8M3 20.5h18" />}
    </svg>
  );
}
