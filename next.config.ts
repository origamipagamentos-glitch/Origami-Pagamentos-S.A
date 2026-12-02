import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exportação estática: o site é gerado em HTML na pasta "out" e publicado no Netlify.
  // Assim o Netlify Forms deteta o formulário de contacto automaticamente.
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
