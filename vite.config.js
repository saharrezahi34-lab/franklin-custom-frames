import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        home: "index.html",
        designer: "designer.html",
        designs: "designs.html",
        services: "services.html",
        visit: "visit.html",
        notFound: "404.html"
      }
    }
  }
});
