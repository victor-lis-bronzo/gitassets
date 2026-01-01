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
      fs.cpSync(
        path.resolve(__dirname, "src/templates"),
        path.resolve(__dirname, "dist/templates"),
        { recursive: true }
      );
      console.log("Templates copied.");
    } catch (error) {
      console.error("Error copying templates:", error);
    }
  },
});
