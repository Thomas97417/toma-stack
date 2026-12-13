#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const usage = "Utilisation — create-toma-stack <nouveau-dossier>";

function createProject(directory) {
  const destination = resolve(directory);
  const archive = readFileSync(new URL("./template.tgz", import.meta.url));

  mkdirSync(destination);
  try {
    execFileSync("tar", ["-xzf", "-"], {
      cwd: destination,
      input: archive,
      stdio: ["pipe", "inherit", "inherit"],
    });
  } catch (error) {
    rmSync(destination, { recursive: true, force: true });
    throw error;
  }

  console.log(`Projet créé dans ${destination}`);
  console.log("Dans ce dossier, lance bun install puis bun run setup.");
}

const [directory, ...extraArgs] = process.argv.slice(2);

if (extraArgs.length === 0 && (directory === "--help" || directory === "-h")) {
  console.log(usage);
} else if (
  !directory?.trim() ||
  directory.startsWith("-") ||
  extraArgs.length > 0
) {
  console.error(usage);
  process.exitCode = 1;
} else {
  try {
    createProject(directory);
  } catch (error) {
    console.error(
      error.code === "EEXIST"
        ? "Le dossier cible existe déjà. Choisis un nouveau dossier."
        : error.message,
    );
    process.exitCode = 1;
  }
}
