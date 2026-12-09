// Copies the pictures the site shows from the project repositories into public/img.
// The repositories are found under DOCS_ROOT (default: the parent folder, where
// VNRevival and VNTools-rs are checked out next to this one).
import { copyFileSync, existsSync, lstatSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, "..");
const root = resolve(site, process.env.DOCS_ROOT ?? "..");
const vnr = join(root, "VNRevival");

const files = {
  "docs/images/game.png": "game.png",
  "docs/images/library.png": "library.png",
  "docs/images/history.png": "history.png",
  "docs/images/settings.png": "settings.png",
  "assets/banner.png": "banner.png",
  "assets/icon/vnrevival-256.png": "icon-256.png",
};

const out = join(site, "public", "img");
mkdirSync(out, { recursive: true });

let missing = 0;
for (const [from, to] of Object.entries(files)) {
  const src = join(vnr, from);
  if (!existsSync(src)) {
    console.error(`sync-assets: missing ${src}`);
    missing++;
    continue;
  }
  // Only plain files: a link could publish any file of the machine that builds the site.
  if (!lstatSync(src).isFile()) {
    console.error(`sync-assets: ${src} is not a regular file`);
    missing++;
    continue;
  }
  copyFileSync(src, join(out, to));
}
if (missing) {
  console.error(`sync-assets: ${missing} file(s) missing or not regular files. Is DOCS_ROOT (${root}) the folder that holds VNRevival/?`);
  process.exit(1);
}
console.log(`sync-assets: ${Object.keys(files).length} pictures from ${vnr}`);
