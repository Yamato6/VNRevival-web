// Where the documentation comes from, and which page shows each file.
// Shared by the content config, the remark plugin and the doc pages.
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = resolve(fileURLToPath(new URL("../..", import.meta.url)));
export const DOCS_ROOT = resolve(site, process.env.DOCS_ROOT ?? "..");

export const REPOS = {
  VNRevival: { dir: resolve(DOCS_ROOT, "VNRevival"), github: "https://github.com/Yamato6/VNRevival", collection: "vnrevival" },
  "VNTools-rs": { dir: resolve(DOCS_ROOT, "VNTools-rs"), github: "https://github.com/Yamato6/VNTools-rs", collection: "vntools" },
};

/**
 * Every documentation page. `file` is "Repo/path"; `path` is the site path
 * without the deploy base; `section` is the header link it belongs to.
 */
export const DOC_PAGES = [
  {
    file: "VNRevival/docs/MANUAL.md",
    path: "/manual/",
    section: "manual",
    crumbs: ["VNRevival"],
    title: "User manual",
    description: "Install VNRevival, add your game, and learn the controls, saves, settings and where your files are kept.",
  },
  {
    file: "VNRevival/docs/DEVELOPING.md",
    path: "/developing/",
    section: "developing",
    crumbs: ["VNRevival"],
    title: "Developing VNRevival",
    description: "How the engine is put together, how to build and test it, its command line and how releases are made.",
  },
  {
    file: "VNTools-rs/README.md",
    path: "/vntools/",
    section: "vntools",
    crumbs: ["VNTools-rs"],
    title: "VNTools-rs",
    description: "Rust tools and libraries to extract, inspect and convert the assets of old Japanese visual novels.",
  },
  {
    file: "VNTools-rs/overflow-adv2/README.md",
    path: "/vntools/overflow-adv2/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-adv2"],
    title: "overflow-adv2",
    description: "Readers for OverflowADV2, the engine of Pure Mail: packs, LZSS, images, audio and scripts.",
  },
  {
    file: "VNTools-rs/overflow-adv2/FORMATS.md",
    path: "/vntools/overflow-adv2/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-adv2"],
    title: "OverflowADV2 formats",
    description: "Reverse-engineering notes for the OverflowADV2 engine's file formats.",
  },
  {
    file: "VNTools-rs/indeo/README.md",
    path: "/vntools/indeo/",
    section: "vntools",
    crumbs: ["VNTools-rs", "indeo"],
    title: "indeo",
    description: "An AVI reader and an Intel Indeo Video 5 decoder in safe Rust.",
  },
  {
    file: "VNTools-rs/indeo/FORMATS.md",
    path: "/vntools/indeo/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "indeo"],
    title: "AVI and Indeo 5 formats",
    description: "Notes on the AVI container and the Intel Indeo Video 5 codec.",
  },
];

/** Repo file → site path, for rewriting links between documents. */
export const PAGES = Object.fromEntries(DOC_PAGES.map((p) => [p.file, p.path]));
