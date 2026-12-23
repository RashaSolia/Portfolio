import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

// Multi-page build: the home page plus one real HTML file per case study, so
// every case study has its own URL, title and share metadata with no router.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        marketly: resolve(__dirname, "work/marketly/index.html"),
        storefront: resolve(__dirname, "work/storefront/index.html"),
        musafer: resolve(__dirname, "work/musafer/index.html"),
      },
    },
  },
});
