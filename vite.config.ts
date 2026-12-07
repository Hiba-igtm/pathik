import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import netlify from "@netlify/vite-plugin-tanstack-start";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    tsConfigPaths(),

    tanstackStart({
      server: {
        entry: "server",
      },
    }),

    viteReact(),
    tailwindcss(),

    netlify({
      dev: {
        edgeFunctions: {
          enabled: false,
        },
      },
    }),

    VitePWA({
      registerType: "autoUpdate",

      manifest: {
        name: "Pathik - The Heritage Route Traveler",
        short_name: "Pathik",
        description: "A Journey Across Ancient India",
        display: "fullscreen",
        orientation: "landscape",
        start_url: "/",
        scope: "/",
        theme_color: "#8b6b9e",
        background_color: "#8b6b9e",
        icons: [
          {
            src: "/icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/icon-512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});