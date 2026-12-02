"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { BtnArrow, Logo } from "./Sprite";
import { ScrambleLink } from "./Scramble";

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.getElementById("menuBtn")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap navin">
        <a href="#topo" aria-label="Origami Pagamentos, início">
          <Logo className="logo" />
        </a>
        <nav className="links" aria-label="Principal">
          {site.nav.map((l) => (
            <ScrambleLink key={l.href} href={l.href} label={l.label} />
          ))}
        </nav>
        <div className="navr">
          <a className="btn" href="#contacto">
            {site.cta}
            <BtnArrow />
          </a>
          <button
            className="menu"
            id="menuBtn"
            type="button"
            aria-expanded={open}
            aria-controls="mnav"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="mnav" id="mnav" hidden={!open} onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
        {site.nav.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <a className="btn o" href="#contacto">
          {site.cta}
          <BtnArrow />
        </a>
      </div>
    </header>
  );
}
