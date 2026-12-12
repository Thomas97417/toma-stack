import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createInterface } from "node:readline/promises";
import { parse } from "dotenv";
import { appConfig } from "../packages/config/app.config.ts";

const frontend = "apps/web/.env";
const backend = "packages/backend/.env";
const cliFile = backend + ".local";

function template(file, values) {
  const text = readFileSync(file + ".example", "utf8").replace(
    /^([A-Z_]+)=.*$/gm,
    (line, key) =>
      Object.hasOwn(values, key) ? key + "=" + values[key] : line,
  );
  writeFileSync(file, text, { flag: "wx", mode: 0o600 });
  console.log("Fichier créé — " + file);
}

async function origin(rl, label, initial = "") {
  while (true) {
    const hint = initial ? " [" + initial + "]" : "";
    const answer = (await rl.question(label + hint + " ")).trim() || initial;
    try {
      const url = new URL(answer);
      if (
        ["http:", "https:"].includes(url.protocol) &&
        !url.username &&
        !url.password &&
        url.pathname === "/" &&
        !url.search &&
        !url.hash
      )
        return url.origin;
    } catch {
      // Invalid input. Never echo a pasted value.
    }
    console.log(
      "Indique une origine HTTP ou HTTPS sans chemin ni identifiants.",
    );
  }
}

async function confirm(rl, question) {
  const reply = await rl.question(question + " [o/N] ");
  return /^(o|oui|y|yes)$/i.test(reply.trim());
}

async function setup() {
  console.log("Configuration locale de " + appConfig.name);
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try {
    if (
      !existsSync(cliFile) &&
      (await confirm(
        rl,
        "Lancer maintenant la configuration de Convex (bun run dev:setup) ?",
      ))
    ) {
      rl.pause();
      const result = spawnSync("bun", ["run", "dev:setup"], {
        stdio: "inherit",
      });
      rl.resume();
      if (result.status !== 0)
        throw new Error("Initialisation de Convex interrompue.");
    }
    const cli = existsSync(cliFile) ? parse(readFileSync(cliFile)) : {};
    const needsFrontend =
      !existsSync(frontend) && !existsSync(frontend + ".local");
    const needsBackend =
      !existsSync(backend) &&
      (await confirm(
        rl,
        "Préparer un nouveau secret et un modèle local pour un déploiement Convex vierge ?",
      ));
    const site =
      needsFrontend || needsBackend
        ? await origin(
            rl,
            "Adresse de l’application",
            "http://localhost:" + appConfig.devPort,
          )
        : "";

    if (needsFrontend) {
      const cloud = await origin(
        rl,
        "URL du backend Convex (.cloud)",
        cli.CONVEX_URL,
      );
      const http = await origin(
        rl,
        "URL des actions HTTP (.site)",
        cli.CONVEX_SITE_URL ??
          (cloud.endsWith(".convex.cloud")
            ? cloud.replace(/\.cloud$/, ".site")
            : ""),
      );
      template(frontend, {
        VITE_CONVEX_URL: cloud,
        VITE_CONVEX_SITE_URL: http,
        VITE_SITE_URL: site,
      });
    } else {
      console.log("Configuration frontend existante conservée.");
    }

    if (needsBackend) {
      template(backend, {
        SITE_URL: site,
        BETTER_AUTH_SECRET: randomBytes(32).toString("base64"),
      });
      console.log(
        "Complète RESEND_API_KEY et EMAIL_FROM dans " + backend + ".",
      );
      console.log(
        "Vérifie la cible Convex avant l’import décrit dans le README.",
      );
    }
    console.log(
      "Aucun secret envoyé. Conserve les secrets déjà configurés sur Convex.",
    );
    if (!existsSync(cliFile))
      console.log("Configure le déploiement avec bun run dev:setup.");
    console.log(
      "Personnalise packages/config/app.config.ts puis lance bun run dev.",
    );
  } finally {
    rl.close();
  }
}

await setup();
