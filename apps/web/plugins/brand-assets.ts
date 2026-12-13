import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import type { Plugin } from "vite";
import { appConfig } from "@my-better-t-app/config/app";
import en from "../messages/en.json" with { type: "json" };
import fr from "../messages/fr.json" with { type: "json" };
import { homePaths } from "../project.inlang/paraglide.config.ts";
import languageSettings from "../project.inlang/settings.json" with { type: "json" };

const catalogs = [["en", en], ["fr", fr]] as const;

function escapeText(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

async function shareImage(
  publicDir: string,
  logo: string,
  tagline: string,
  output: string,
) {
  const titleSize = Math.min(87, 1180 / Math.max(1, appConfig.name.length));
  const subtitleSize = Math.min(36, 1100 / Math.max(1, tagline.length));
  const text =
    Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="sky">
      <stop stop-color="#fff0d9"/><stop offset="0.35" stop-color="#fff0d9" stop-opacity=".96"/>
      <stop offset="0.74" stop-color="#fff0d9" stop-opacity="0"/>
    </linearGradient></defs>
    <rect width="1200" height="630" fill="url(#sky)"/>
    <g fill="#174b40" font-family="sans-serif">
      <text x="74" y="338" font-size="${titleSize}" font-weight="bold">${escapeText(appConfig.name)}</text>
    <text x="78" y="404" font-size="${subtitleSize}">${escapeText(tagline)}</text>
    </g>
  </svg>`);
  const mark = await sharp(logo, { density: 300 })
    .resize(100, 100, { fit: "contain", background: "transparent" })
    .png()
    .toBuffer();
  await sharp(join(publicDir, "alpine-day.webp"))
    .resize(1200, 630, { position: "right" })
    .composite([{ input: text }, { input: mark, top: 140, left: 76 }])
    .png()
    .toFile(output);
}

// Generate the icons and social preview before Vite copies the public directory.
export function brandAssets(): Plugin {
  return {
    name: "brand-assets",
    async configResolved({ publicDir }) {
      const output = join(publicDir, "generated");
      const logo = join(publicDir, appConfig.logo);
      await mkdir(output, { recursive: true });
      const sizes = [32, 180, 192, 512];
      for (const size of sizes) {
        const margin = Math.round(size * 0.1);
        const side = size - 2 * margin;
        const background = "#fffefa";
        await sharp(logo, { density: 900 })
          .resize(side, side, { fit: "contain", background })
          .flatten({ background })
          .extend({
            top: margin,
            left: margin,
            bottom: margin,
            right: margin,
            background,
          })
          .png()
          .toFile(join(output, `icon-${size}.png`));
      }
      // Frame the cabin and the sun or moon in a wide, double-resolution banner.
      for (const scene of ["day", "night"]) {
        await sharp(join(publicDir, `alpine-${scene}.webp`))
          .resize(1380, 552, { position: "right" })
          .extract({ left: 276, top: 48, width: 1104, height: 414 })
          .jpeg({ quality: 84 })
          .toFile(join(output, `email-${scene}.jpg`));
      }
      for (const [locale, catalog] of catalogs) {
        const suffix = locale === languageSettings.baseLocale ? "" : `-${locale}`;
        await shareImage(
          publicDir,
          logo,
          catalog.home_tagline,
          join(output, `share${suffix}.png`),
        );
        await writeFile(
          join(output, `site${suffix}.webmanifest`),
          JSON.stringify({
            id: "/",
            name: appConfig.name,
            short_name: appConfig.name,
            description: catalog.home_description,
            lang: locale,
            start_url: homePaths[locale],
            display: "standalone",
            background_color: "#faf9f5",
            theme_color: "#174b40",
            icons: sizes
              .filter((size) => size >= 192)
              .map((size) => ({
                src: `/generated/icon-${size}.png`,
                sizes: `${size}x${size}`,
                type: "image/png",
              })),
          }),
        );
      }
    },
  };
}
