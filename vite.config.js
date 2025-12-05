import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Forward requests to /api to your backend server
      "/api": {
        target: "http://localhost:5000", // Backend URL
        changeOrigin: true, // Ensures the Origin header is set to the target
        rewrite: (path) => path.replace(/^\/api/, ""), // Optional: rewrites the URL path
      },
    },
  },
});
