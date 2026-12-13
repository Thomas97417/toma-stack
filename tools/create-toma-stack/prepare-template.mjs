import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { renameSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";

const repository = new URL("../../", import.meta.url);
const template = new URL("./template.tgz", import.meta.url);
const temporaryArchive = new URL(`./template-${randomUUID()}.tgz`, import.meta.url);

try {
  execFileSync(
    "git",
    [
      "archive",
      "--format=tar.gz",
      `--output=${fileURLToPath(temporaryArchive)}`,
      "HEAD",
      "--",
      ":(exclude)tools/create-toma-stack",
    ],
    { cwd: repository, stdio: "inherit" },
  );
  renameSync(temporaryArchive, template);
} finally {
  rmSync(temporaryArchive, { force: true });
}
