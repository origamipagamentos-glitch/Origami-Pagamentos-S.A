"use client";

import { useEffect, useRef, type FormEvent, type ReactNode } from "react";
import { hero, site } from "@/lib/content";
import { prefersReducedMotion } from "@/lib/scramble";
import { Halftone } from "./Halftone";
import { ScrambleText } from "./Scramble";
import { BtnArrow, Icon } from "./Sprite";

export function Hero() {
  const band = useRef<HTMLDivElement>(null);

  // A faixa começa a toda a largura e encolhe para a largura do conteúdo ao fazer scroll.
  useEffect(() => {
    const el = band.current;
    if (!el) return;
    let top = 0;
    const measure = () => {
      top = el.getBoundingClientRect().top + window.scrollY;
    };
    const onScroll = () => {
      let p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, top * 0.8)));
      p = p * p * (3 - 2 * p);
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // O e-mail introduzido no topo passa para o formulário de contacto.
  const onCapture = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = (e.currentTarget.elements.namedItem("capEmail") as HTMLInputElement).value.trim();
    const target = document.getElementById("f-email") as HTMLInputElement | null;
    if (value && target) target.value = value;
    const reduce = prefersReducedMotion();
    document.getElementById("contacto")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    window.setTimeout(() => document.getElementById("f-nome")?.focus({ preventScroll: true }), reduce ? 0 : 700);
  };

  return (
    <section className="hero">
      <div className="wrap">
        <div className="hframe">
          <div className="hatch b" aria-hidden="true" />
          <div className="htxt">
            <div className="hl">
              <p className="lbl chip">
                <ScrambleText text={hero.tag} />
              </p>
              <h1>
                {hero.title[0]} <span className="m">{hero.title[1]}</span>
              </h1>
            </div>
            <p className="sub">{hero.sub}</p>
            <form className="cap" onSubmit={onCapture} noValidate>
              <label className="sr" htmlFor="capEmail">
                E-mail profissional
              </label>
              <input id="capEmail" name="capEmail" type="email" inputMode="email" autoComplete="email" placeholder={hero.emailPlaceholder} />
              <button className="btn" id="heroCta" type="submit">
                {site.cta}
                <BtnArrow />
              </button>
            </form>
          </div>
          <div className="hatch t" aria-hidden="true" />
        </div>
      </div>

      <div className="band" ref={band} aria-hidden="true">
        <Halftone field="band" gap={9} k={0.82} interactive />
        <div className="cards">
          <div className="gc l">
            <div className="gh">
              <small>Recebimentos de hoje</small>
              <b>Kz 2 418 500,00</b>
            </div>
            <div className="gin">
              <Row icon={<TerminalGlyph />} title="Terminais" sub="Cartão e aproximação" value="Kz 845 000,00" />
              <Row icon={<CardGlyph />} title="Online" sub="Pagamentos digitais" value="Kz 1 210 000,00" />
              <Row icon={<Icon name="nfc" />} title="Carteiras móveis" value="Kz 363 500,00" />
            </div>
          </div>

          <div className="gc c">
            <div className="gh">
              <b>Pagamento de Kz 8 500,00</b>
              <small>Por aproximação</small>
            </div>
            <div className="gbx">
              <div className="row">
                <span className="mid">Cartão •••• 4821</span>
                <span className="cur">
                  <i />
                  NFC
                </span>
              </div>
            </div>
            <div className="gnfc">
              <i />
              <i />
              <span>
                <Icon name="nfc" />
              </span>
            </div>
            <div className="gbt">Aproxime o cartão ou o telemóvel</div>
          </div>

          <div className="gc r">
            <div className="gh">
              <b>Pagamentos recentes</b>
            </div>
            <div className="gin">
              <Status title="Loja Talatona" amount="Kz 8 500,00" status="Aprovado" />
              <Status title="Farmácia Maianga" amount="Kz 4 250,00" status="Aprovado" />
              <Status title="Restaurante Ilha" amount="Kz 21 900,00" status="Em curso" pending />
            </div>
          </div>
        </div>
      </div>
      <p className="wrap note">{hero.note}</p>
    </section>
  );
}

function Row({ icon, title, sub, value }: { icon: ReactNode; title: string; sub?: string; value: string }) {
  return (
    <div className="gr">
      <i>{icon}</i>
      <span className="t">
        <b>{title}</b>
        {sub && <small>{sub}</small>}
      </span>
      <span className="v">{value}</span>
    </div>
  );
}

function Status({ title, amount, status, pending }: { title: string; amount: string; status: string; pending?: boolean }) {
  return (
    <div className="gr">
      <span className="t">
        <b>{title}</b>
        <small>{amount}</small>
      </span>
      <span className={pending ? "st o" : "st"}>{status}</span>
    </div>
  );
}

const TerminalGlyph = () => (
  <svg className="ic" viewBox="0 0 24 24">
    <rect x="6" y="3" width="12" height="18" rx="2.5" />
    <path d="M9 7h6" />
  </svg>
);
const CardGlyph = () => (
  <svg className="ic" viewBox="0 0 24 24">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3 9.5h18" />
  </svg>
);
