import { paraglideVitePlugin } from "@inlang/paraglide-js";
import { appConfig } from "@my-better-t-app/config/app";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { brandAssets } from "./plugins/brand-assets.ts";

export default defineConfig({
  plugins: [
    paraglideVitePlugin({ project: "./project.inlang" }),
    brandAssets(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
  resolve: { tsconfigPaths: true },
  server: {
    port: appConfig.devPort,
  },
  ssr: {
    noExternal: ["@convex-dev/better-auth"],
  },
});
