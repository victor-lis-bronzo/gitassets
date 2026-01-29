import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/app.ts"], // ou seu entrypoint
  format: ["cjs"], // ou 'esm' se estiver usando type: 'module'
  target: "node20",
  sourcemap: true,
  dts: false,
  clean: true,
  outDir: "dist",
  external: ["@gitcards/packages", "@gitcards/database" ],
});
