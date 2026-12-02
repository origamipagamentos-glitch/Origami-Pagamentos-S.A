import type { CSSProperties, ReactNode } from "react";
import { payments, type DotKind } from "@/lib/content";
import { ScrambleText } from "./Scramble";

export function Payments() {
  return (
    <section className="sec" id="pagamentos">
      <div className="wrap">
        <div className="sh">
          <div>
            <p className="lbl">
              <ScrambleText text={payments.label} />
            </p>
            <h2>
              {payments.title[0]} <span className="m">{payments.title[1]}</span>
            </h2>
          </div>
          <p className="sp">{payments.intro}</p>
        </div>
        <div className="cols3">
          {payments.items.map((it) => (
            <article className="col" key={it.kind}>
              <DotMatrix kind={it.kind} />
              <p className="lbl plain">{it.label}</p>
              <p className="ct">
                <b>{it.title}</b> {it.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const X = (i: number) => 8 + i * 16;
const Y = (j: number) => 8 + j * 13;
const v = (o: Record<string, string>) => o as CSSProperties;

/** Ícone animado em matriz de pontos (Processar / Aproximar / Conciliar). */
function DotMatrix({ kind }: { kind: DotKind }) {
  const dots = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) dots.push(<circle key={`${i}-${j}`} cx={X(i)} cy={Y(j)} r="1.15" />);

  let squares: ReactNode[] = [];
  if (kind === "proc") {
    squares = [
      ...[[1, 0], [3, 0.5], [5, 1]].map(([c, d]) => (
        <rect key={`f${c}`} className="fall" x={X(c) - 3} y={5} width="6" height="6" style={v({ "--ty": `${5 * 13}px`, animationDelay: `${d}s` })} />
      )),
      <rect key="hub" className="pulse" x={X(6) - 3} y={Y(5) - 3} width="6" height="6" />,
    ];
  } else if (kind === "prox") {
    squares = [[1, 0], [2, 0.45], [3, 0.9], [4, 1.35]].map(([r, d]) => (
      <rect key={`s${r}`} className="slide" x={5} y={Y(r) - 3} width="6" height="6" style={v({ "--tx": `${7 * 16}px`, animationDelay: `${d}s` })} />
    ));
  } else {
    squares = [[0, 0], [2, 0.7], [4, 1.4]].flatMap(([r, d]) => [
      <rect key={`l${r}`} className="meet" x={5} y={Y(r) - 3} width="6" height="6" style={v({ "--tx": "48px", animationDelay: `${d}s` })} />,
      <rect key={`r${r}`} className="meet" x={X(7) - 3} y={Y(r) - 3} width="6" height="6" style={v({ "--tx": "-48px", animationDelay: `${d}s` })} />,
    ]);
  }

  return (
    <svg className="dm" viewBox="0 0 128 81" aria-hidden="true">
      {dots}
      {squares}
    </svg>
  );
}
