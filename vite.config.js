// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // Proxy: redirige /api al servidor Express para evitar problemas de CORS en dev
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
