import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["index.ts", "src/schemas/**/index.ts"],
  format: ["cjs", "esm"],
  target: "node20",
  sourcemap: true,
  dts: true,
  clean: true,
  splitting: false,
  outDir: "dist",
  external: ["zod"],
});