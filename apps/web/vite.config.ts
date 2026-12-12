import { appConfig } from "@my-better-t-app/config/app";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [tailwindcss(), tanstackStart(), viteReact()],
  resolve: { tsconfigPaths: true },
  server: {
    port: appConfig.devPort,
  },
  ssr: {
    noExternal: ["@convex-dev/better-auth"],
  },
});
