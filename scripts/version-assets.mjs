import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const [directory, revision] = process.argv.slice(2);
if (!directory || !/^[a-f0-9]{7,40}$/.test(revision ?? "")) {
  throw new Error("Usage: node scripts/version-assets.mjs SITE_DIR GIT_SHA");
}

for (const name of await readdir(directory)) {
  if (!name.endsWith(".html") && !name.endsWith(".js")) continue;
  const file = join(directory, name);
  const content = await readFile(file, "utf8");
  const references = name.endsWith(".html")
    ? /(\b(?:src|href)=")(\.\/[\w-]+\.(?:js|css))(")/g
    : /(\b(?:import\s+|from\s+)")(\.\/[\w-]+\.js)(")/g;
  await writeFile(file, content.replace(references, `$1$2?v=${revision}$3`));
}
