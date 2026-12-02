"use client";

import { useEffect, useState } from "react";
import { founder, site } from "@/lib/content";

/**
 * Secção do Fundador e Director-Geral.
 * Única animação: ao passar o rato pela foto (no telemóvel, ao tocar), a imagem ganha cor,
 * os pontos laranja dissolvem-se e os cantos fecham-se.
 */
export function Founder() {
  const [on, setOn] = useState(false);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    setTouch(!window.matchMedia("(hover: hover)").matches);
  }, []);

  return (
    <section className="sec" id="fundador" style={{ paddingTop: "clamp(40px,6vw,80px)" }}>
      <div className="wrap fdr">
        <div className="fpw">
          <div className={on ? "ff on" : "ff"} onClick={touch ? () => setOn((v) => !v) : undefined}>
            <img
              src={founder.photo.src}
              width={founder.photo.width}
              height={founder.photo.height}
              alt={founder.photo.alt}
              loading="lazy"
              decoding="async"
            />
            <span className="fk a" />
            <span className="fk b" />
            <span className="fk c" />
            <span className="fk d" />
          </div>
          <p className="fmeta">
            <span>{site.name}</span>
            <span>{site.location}</span>
          </p>
        </div>

        <figure style={{ margin: 0 }}>
          <h2 className="lbl">{founder.label}</h2>
          <blockquote className="fq">{founder.quote}</blockquote>
          <figcaption className="fsig">
            <div>
              <b>{founder.name}</b>
              <span>{founder.role}</span>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
