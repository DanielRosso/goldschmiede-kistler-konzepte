import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = ["index.html", "a/index.html", "b/index.html", "mix/index.html", "styles/site.css", "scripts/site.js", "assets/kistler-atelier-hero-800.jpg"];
for (const relative of required) await stat(path.join(root, relative));

for (const slug of ["a", "b", "mix"]) {
  const html = await readFile(path.join(root, slug, "index.html"), "utf8");
  for (const marker of ["<h1>", "data-open-booking", "booking-dialog", "skip-link", "aria-label=\"Hauptnavigation\""]) {
    if (!html.includes(marker)) throw new Error(`${slug}: missing ${marker}`);
  }
  if ((html.match(/<h1>/g) || []).length !== 1) throw new Error(`${slug}: expected one h1`);
}

console.log("Validation passed: 3 concepts, assets, navigation and booking demo present.");
