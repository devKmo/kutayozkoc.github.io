import type { NextConfig } from "next";

const config: NextConfig = {
  // GitHub Pages sunucusuz çalışır: derleme `out/` klasörüne düz HTML yazar.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};

export default config;
