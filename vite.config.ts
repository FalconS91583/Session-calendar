import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import crypto from "node:crypto";

const adminPassword = process.env.ADMIN_PASSWORD || "admin";
const adminHash = crypto.createHash("sha256").update(adminPassword).digest("hex");

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __ADMIN_HASH__: JSON.stringify(adminHash),
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:80',
        changeOrigin: true,
      },
    },
  },
});