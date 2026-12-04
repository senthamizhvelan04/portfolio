import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  base: "/portfolio/",
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "github-pages-about-entry",
      enforce: "post",
      generateBundle(_, bundle) {
        const home = bundle["index.html"];
        if (home?.type === "asset") {
          this.emitFile({ type: "asset", fileName: "about/index.html", source: home.source });
        }
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    host: "::",
    port: 8080,
  },
});
