import { defineConfig } from "vite";

const pages = process.env.GITHUB_PAGES === "true";

export default defineConfig({
  base: pages ? "/pinokio-like/" : "/",
  server: {
    host: "127.0.0.1",
    port: 5173,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
