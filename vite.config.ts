import {localWorld} from "./server/local";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";

export default defineConfig(({ isSsrBuild }) => ({
  server: { host: "127.0.0.1", port: 8081 },
  preview: { host: "127.0.0.1", port: 8081 },
  plugins: [react(), localWorld],
  build: {
    copyPublicDir: !isSsrBuild,
    rollupOptions: {
      maxParallelFileOps: 32,
      output: isSsrBuild ? { entryFileNames: "[name].mjs" } : undefined,
    },
  },
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
