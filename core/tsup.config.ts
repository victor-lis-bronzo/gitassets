import { defineConfig } from "tsup";
import fs from "node:fs/promises";
import path from "node:path";

export default defineConfig({
  entry: [
    "src/index.ts",
    "src/services/index.ts",
    "src/utils/index.ts",
    "src/errors/index.ts",
  ],
  format: ["esm"],
  target: "node20",
  sourcemap: true,
  dts: true,
  clean: true,
  splitting: false,
  outDir: "dist",
  external: ["@gitassets/packages", "@gitassets/database"],
  onSuccess: async () => {
    console.log("Copying templates...");
    try {
      const srcDir = path.resolve(__dirname, "src/templates");
      const destDir = path.resolve(__dirname, "dist/templates");

      try {
        await fs.access(srcDir);
      } catch {
        console.warn("Template directory not found:", srcDir);
        return;
      }

      // Create destDir and copy
      await fs.mkdir(destDir, { recursive: true });
      await fs.cp(srcDir, destDir, { recursive: true });
      console.log("Templates copied.");
    } catch (error) {
      console.error("Error copying templates:", error);
    }
  },
});
