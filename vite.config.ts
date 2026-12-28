import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    emptyOutDir: !isSsrBuild,
    // The static blog pages load the animated background as their own small entry.
    ...(isSsrBuild ? {} : {
      rollupOptions: {
        input: {
          index: path.resolve(__dirname, "index.html"),
          "blog-background": path.resolve(__dirname, "src/blog-background.tsx"),
        },
      },
    }),
  },
}));
