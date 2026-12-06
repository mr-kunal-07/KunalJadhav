import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

import { createContactHandler } from "./server/contact";

function mountContactRoute(server: ViteDevServer | PreviewServer) {
  const { mode, envDir } = server.config;
  const contactHandler = createContactHandler(loadEnv(mode, envDir, "CONTACT_"));
  server.middlewares.use((request, response, next) => {
    if (request.url?.split("?", 1)[0] === "/api/send-email") {
      void contactHandler(request, response).catch(next);
      return;
    }
    next();
  });
}

export default defineConfig({
  server: { host: "127.0.0.1", port: 8080 },
  preview: { host: "127.0.0.1" },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  plugins: [
    react(),
    {
      name: "portfolio-contact-route",
      configureServer: mountContactRoute,
      configurePreviewServer: mountContactRoute,
    },
    {
      name: "preview-prerendered-routes",
      configurePreviewServer(server) {
        // Mirror Vercel's page rewrites during production verification.
        server.middlewares.use((request, _response, next) => {
          if (/^\/(kunal-resume|articles|admin)\/?(?:\?|$)/.test(request.url ?? "")) {
            request.url = request.url!.replace(/^\/(kunal-resume|articles|admin)\/?/, "/$1/index.html");
          } else if (/^\/articles\/[^/?]+\/?(?:\?|$)/.test(request.url ?? "")) {
            request.url = "/articles/index.html";
          }
          next();
        });
      },
    },
    VitePWA({
      registerType: "autoUpdate",
      injectRegister: "auto",
      workbox: { navigateFallbackAllowlist: [/^\/$/] },
      manifest: {
        name: "Kunal Jadhav - Full Stack Developer",
        short_name: "Kunal.dev",
        description: "Portfolio of Kunal Jadhav",
        theme_color: "#0a0a0a",
        background_color: "#0f0f0f",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/pwa-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/pwa-512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "/pwa-512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
});
