import { build } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { routes } from "../src/routes.ts";

/*
 * Each page is built on its own so every output file is a fully
 * self-contained HTML document (JS + CSS inlined) that can be opened
 * directly from disk or hosted as a static file.
 */
for (const route of routes) {
  await build({
    configFile: false,
    root: process.cwd(),
    plugins: [react(), tailwindcss(), viteSingleFile()],
    build: {
      outDir: "dist",
      emptyOutDir: false,
      assetsInlineLimit: 100_000_000,
      rollupOptions: {
        input: { main: route.file },
      },
    },
    logLevel: "warn",
  });
  console.log(`built dist/${route.file}`);
}
