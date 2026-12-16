import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ command }) => ({
  // На GitHub Pages сайт живёт в подпапке /forma-kuhni/, локально — в корне.
  base: command === "build" ? "/forma-kuhni/" : "/",
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
}));
