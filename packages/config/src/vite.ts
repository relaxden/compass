import path from "node:path";
import { defineConfig, type UserConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export function createViteConfig(appDir: string, defaultBase = "/"): UserConfig {
  const base = process.env.VITE_BASE_PATH || defaultBase;

  return defineConfig({
    base,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        "@": path.resolve(appDir, "./src"),
      },
    },
  });
}
