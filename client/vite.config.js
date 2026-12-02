// client/vite.config.js

// Configures Vite with React, Tailwind CSS v4, and a local /api development proxy.
// Forwards relative /api requests to the Express backend so httpOnly cookies stay same-origin.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Split chart libraries into a dedicated chunk to keep the entry bundle lean.
        manualChunks(id) {
          if (
            id.includes("node_modules/chart.js") ||
            id.includes("node_modules/react-chartjs-2")
          ) {
            return "charts";
          }
        },
      },
    },
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
