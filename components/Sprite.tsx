import type { CSSProperties } from "react";
import { LETTER_PATHS, SYMBOL_PATH } from "@/lib/logo";

/** Definições SVG partilhadas (logótipo e ícones), referenciadas com <use href="#..." />. */
export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <path id="o-sym" d={SYMBOL_PATH} />
        <g id="o-let" fillRule="evenodd">
          {LETTER_PATHS.map((d) => (
            <path key={d.slice(0, 12)} d={d} />
          ))}
        </g>
        <g id="arr">
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </g>
        <g id="nfc">
          <path d="M6 9.5a3.5 3.5 0 0 1 0 5" />
          <path d="M9.5 7a7 7 0 0 1 0 10" />
          <path d="M13 4.5a10.5 10.5 0 0 1 0 15" />
          <path d="M16.5 2a14 14 0 0 1 0 20" />
        </g>
        <g id="pin">
          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </g>
        <g id="chk">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </g>
        <g id="swp">
          <path d="M7 4v16M7 4L3.5 7.5M7 4l3.5 3.5M17 20V4M17 20l-3.5-3.5M17 20l3.5-3.5" />
        </g>
      </defs>
    </svg>
  );
}

type IconName = "arr" | "nfc" | "pin" | "chk" | "swp";

export function Icon({ name, className, style }: { name: IconName; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className ? `ic ${className}` : "ic"} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <use href={`#${name}`} />
    </svg>
  );
}

/** Seta dentro do quadrado escuro dos botões. */
export function BtnArrow() {
  return (
    <span className="ar">
      <Icon name="arr" />
    </span>
  );
}

/** Símbolo Origami isolado. */
export function Mark({ className, fill }: { className?: string; fill?: string }) {
  return (
    <svg className={className} viewBox="48 479 234 227" aria-hidden="true">
      <use href="#o-sym" fill={fill} />
    </svg>
  );
}

/** Logótipo horizontal completo (símbolo laranja + lettering). */
export function Logo({
  className,
  letters = "#fff",
  descriptor = false,
  label,
}: {
  className?: string;
  letters?: string;
  descriptor?: boolean;
  label?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="48 479 1154 292"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <use href="#o-sym" fill="#EF680C" />
      <use href="#o-let" fill={letters} />
      {descriptor && (
        <text x="908.13" y="755.17" fontFamily="Manrope, sans-serif" fontSize="38" fill={letters}>
          Pagamentos S.A.
        </text>
      )}
    </svg>
  );
}
