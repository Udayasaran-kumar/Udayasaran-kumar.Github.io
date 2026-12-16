import { defineConfig } from "vite";

// The built site goes to docs/, which GitHub Pages serves from the main branch.
export default defineConfig({
  base: "./",
  build: { outDir: "docs", emptyOutDir: true },
});
