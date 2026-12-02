"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { BtnArrow } from "./Sprite";

/** Botão de contacto fixo no telemóvel, visível entre o topo e a secção de contacto. */
export function MobileCta() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const heroCta = document.getElementById("heroCta");
    const contact = document.getElementById("contacto");
    if (!heroCta || !contact) return;
    let heroSeen = true;
    let contactSeen = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.target === heroCta) heroSeen = en.isIntersecting;
        else contactSeen = en.isIntersecting;
      });
      setOn(!heroSeen && !contactSeen);
    });
    observer.observe(heroCta);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={on ? "mcta on" : "mcta"}>
      <a className="btn o" href="#contacto" tabIndex={on ? 0 : -1}>
        {site.cta}
        <BtnArrow />
      </a>
    </div>
  );
}
