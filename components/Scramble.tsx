"use client";

import { useEffect, useRef } from "react";
import { scramble } from "@/lib/scramble";

/** Texto que se "baralha" e resolve quando entra no ecrã. */
export function ScrambleText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          scramble(el, text, 800);
          observer.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [text]);
  return <span ref={ref}>{text}</span>;
}

/** Ligação cujo texto se baralha ao passar o rato. */
export function ScrambleLink({ href, label, className }: { href: string; label: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <a href={href} className={className} onMouseEnter={() => scramble(ref.current, label, 420)}>
      <span ref={ref}>{label}</span>
    </a>
  );
}
