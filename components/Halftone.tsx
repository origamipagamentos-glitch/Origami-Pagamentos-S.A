"use client";

import { useEffect, useRef } from "react";
import { registerHalftone, type FieldName } from "@/lib/halftone";

/** Canvas de pontos laranja. Ocupa o elemento pai (posicionado). */
export function Halftone({
  field,
  gap = 8,
  k = 0.8,
  interactive = false,
  id,
}: {
  field: FieldName;
  gap?: number;
  k?: number;
  interactive?: boolean;
  id?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    return registerHalftone(ref.current, { field, gap, k, interactive });
  }, [field, gap, k, interactive]);
  return <canvas ref={ref} id={id} aria-hidden="true" />;
}
