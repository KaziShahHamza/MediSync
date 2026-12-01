// client/vite.config.js

// Configures Vite with React, Tailwind CSS v4, and a local /api development proxy.
// Forwards relative /api requests to the Express backend so httpOnly cookies stay same-origin.

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
