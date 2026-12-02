import { about, site } from "@/lib/content";
import { Halftone } from "./Halftone";
import { ScrambleText } from "./Scramble";

export function About() {
  const [p1, p2, p3] = about.pillars;
  return (
    <section className="sec" id="sobre" style={{ paddingTop: "clamp(40px,6vw,80px)" }}>
      <div className="wrap">
        <p className="lbl">
          <ScrambleText text={about.label} />
        </p>
        <h2 style={{ maxWidth: "20em" }}>
          {about.title[0]} <span className="m">{about.title[1]}</span>
        </h2>

        <div className="kgrid">
          <div className="kc">
            <Halftone field="cell" />
            <span className="kn">{p1.n}</span>
            <p className="kt">{p1.title}</p>
            <p className="kd">{p1.text}</p>
          </div>

          <div className="kc">
            <span className="kn">{p2.n}</span>
            <p className="kt">{p2.title}</p>
            <p className="kd">{p2.text}</p>
            <span className="kic" aria-hidden="true">
              <svg className="ic" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8" />
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
              </svg>
            </span>
          </div>

          <div className="kc w2">
            <p className="lbl">
              <span>Missão</span>
            </p>
            <p className="kq">{about.mission}</p>
            <p className="ka">
              <b>{site.name}</b>
              {site.location}
            </p>
          </div>

          <div className="kc w2">
            <p className="lbl">
              <span>Visão</span>
            </p>
            <p className="kq">{about.vision}</p>
            <p className="ka">
              <b>{site.name}</b>
              {site.location}
            </p>
          </div>

          <div className="kc">
            <span className="kn">{p3.n}</span>
            <p className="kt">{p3.title}</p>
            <p className="kd">{p3.text}</p>
            <span className="kic" aria-hidden="true">
              <svg className="ic" viewBox="0 0 24 24">
                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
          </div>

          <div className="kc">
            <Halftone field="cell2" />
            <p className="ksl">
              Pagamentos simples. <span className="m">Operação precisa.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
