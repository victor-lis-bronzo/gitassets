import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/app.ts"],
  format: ["esm"],
  target: "node20",
  sourcemap: true,
  dts: true,
  clean: true,
  splitting: false,
  outDir: "dist",
  external: ["@gitassets/packages", "@gitassets/database", "@gitassets/core"],
});
