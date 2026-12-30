import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Endereço usado no canonical e na imagem de compartilhamento. Na Vercel ele vem sozinho,
// e passa a ser o domínio próprio assim que um for ligado ao projeto.
const producao = process.env["VERCEL_PROJECT_PRODUCTION_URL"];
const endereco =
  process.env["VITE_SITE_URL"] ?? (producao ? `https://${producao}` : "http://localhost:3000");

export default defineConfig({
  define: { "import.meta.env.VITE_SITE_URL": JSON.stringify(endereco) },
  plugins: [
    tsconfigPaths(),
    tailwindcss(),
    // O site não tem servidor: cada página vira HTML pronto em dist/client.
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, failOnError: true },
      pages: [{ path: "/" }],
    }),
    react(),
  ],
});
