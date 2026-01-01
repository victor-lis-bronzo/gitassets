import { defineConfig } from "tsup";
import fs from "node:fs";
import path from "node:path";

export default defineConfig({
  entry: ["src/app.ts"],
  format: ["esm"],
  target: "node20",
  sourcemap: true,
  dts: false,
  clean: true,
  outDir: "dist",
  external: ["@prisma/client"],
  onSuccess: async () => {
    console.log("Copying templates...");
    try {
      const srcDir = path.resolve(__dirname, "src/templates");
      const destDir = path.resolve(__dirname, "dist/templates");

      if (fs.existsSync(srcDir)) {
          fs.mkdirSync(destDir, { recursive: true });
          fs.cpSync(srcDir, destDir, { recursive: true });
          console.log("Templates copied.");
      } else {
          console.warn("Template directory not found:", srcDir);
      }
    } catch (error) {
      console.error("Error copying templates:", error);
    }
  },
});
