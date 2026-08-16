import { cp, mkdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.join(root, "_site");
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });

for (const entry of ["index.html", ".nojekyll", "a", "b", "mix", "styles"]) {
  await cp(path.join(root, entry), path.join(target, entry), { recursive: true });
}
await mkdir(path.join(target, "assets"), { recursive: true });
for (const directory of ["fonts", "kistler"]) {
  await cp(path.join(root, "assets", directory), path.join(target, "assets", directory), { recursive: true });
}
await mkdir(path.join(target, "scripts"), { recursive: true });
await cp(path.join(root, "scripts", "site.js"), path.join(target, "scripts", "site.js"));
console.log("GitHub Pages artifact prepared in _site.");
