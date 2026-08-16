import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "a/index.html", "b/index.html", "mix/index.html"];
const requiredAssets = [
  "assets/kistler/hero-atelier.jpg",
  "assets/kistler/trauringe-prinzessinnen.jpg",
  "assets/kistler/verlobungsring.jpg",
  "assets/kistler/arabella.jpg",
  "assets/kistler/service-reparatur.jpg",
  "assets/fonts/cormorant-latin-400-normal.woff2",
  "assets/fonts/manrope-latin-400-normal.woff2",
  "assets/fonts/ibm-plex-sans-latin-400-normal.woff2",
  "styles/site.css",
  "scripts/site.js"
];

for (const relative of [...pages, ...requiredAssets]) await access(path.join(root, relative));

for (const relative of pages) {
  const html = await readFile(path.join(root, relative), "utf8");
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) throw new Error(`${relative}: exactly one h1 required`);
  if (!html.includes('lang="de"') || !html.includes('name="viewport"')) throw new Error(`${relative}: language or viewport missing`);
  const base = path.dirname(path.join(root, relative));
  for (const source of [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1])) {
    if (source.startsWith("http") || source.startsWith("#") || source.startsWith("mailto:") || source.startsWith("tel:")) continue;
    await access(path.resolve(base, source.split(/[?#]/)[0]));
  }
}

for (const slug of ["a", "b", "mix"]) {
  const html = await readFile(path.join(root, slug, "index.html"), "utf8");
  for (const marker of ["data-open-booking", "booking-dialog", "skip-link", 'aria-label="Hauptnavigation"', "service-card", "Goldschmiede Kistler", "assets/kistler/"]) {
    if (!html.includes(marker)) throw new Error(`${slug}: missing ${marker}`);
  }
  if ((html.match(/<img/g) || []).length < 18) throw new Error(`${slug}: too few original content images`);
  if ((html.match(/<section/g) || []).length < 12) throw new Error(`${slug}: incomplete page structure`);
}

const css = await readFile(path.join(root, "styles/site.css"), "utf8");
for (const marker of ["@font-face", "overflow-x:clip", "prefers-reduced-motion", "forced-colors", ".theme-a", ".theme-b", ".theme-mix"]) {
  if (!css.includes(marker)) throw new Error(`CSS missing ${marker}`);
}

console.log("Validation passed: complete content, local assets/fonts, three themes and accessible booking demo.");
