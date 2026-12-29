// Where the documentation comes from, and which page shows each file.
// Shared by the content config, the remark plugin and the doc pages.
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const site = resolve(fileURLToPath(new URL("../..", import.meta.url)));
export const DOCS_ROOT = resolve(site, process.env.DOCS_ROOT ?? "..");

export const REPOS = {
  VNRevival: { dir: resolve(DOCS_ROOT, "VNRevival"), github: "https://github.com/Yamato6/VNRevival", collection: "vnrevival" },
  "VNTools-rs": { dir: resolve(DOCS_ROOT, "VNTools-rs"), github: "https://github.com/Yamato6/VNTools-rs", collection: "vntools" },
  // Guides written for the website itself. Keep it last: in CI the other
  // repositories are checked out inside this one (DOCS_ROOT=external).
  "VNRevival-web": { dir: site, github: "https://github.com/Yamato6/VNRevival-web", collection: "guides" },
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
    file: "VNRevival-web/src/guides/translations.md",
    path: "/translations/",
    section: "translations",
    crumbs: ["Guides"],
    title: "Translating a game",
    description: "From the game's scripts to a translation you can play: export the text, translate it, check it and install it in VNRevival as a mod.",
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
    file: "VNRevival/docs/ROADMAP.md",
    path: "/roadmap/",
    section: "developing",
    crumbs: ["VNRevival"],
    title: "Roadmap",
    description: "What is done and what is still open for each game VNRevival plays, and what comes next.",
  },
  {
    file: "VNRevival/docs/DECISIONS.md",
    path: "/decisions/",
    section: "developing",
    crumbs: ["VNRevival"],
    title: "Decisions",
    description: "The settled choices behind VNRevival's design, and why they were made.",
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
    file: "VNTools-rs/docs/ROADMAP.md",
    path: "/vntools/roadmap/",
    section: "vntools",
    crumbs: ["VNTools-rs"],
    title: "VNTools-rs roadmap",
    description: "What each format crate reads today and what is still open, engine by engine.",
  },
  {
    file: "VNTools-rs/docs/DECISIONS.md",
    path: "/vntools/decisions/",
    section: "vntools",
    crumbs: ["VNTools-rs"],
    title: "VNTools-rs decisions",
    description: "The settled choices behind VNTools-rs's crates and formats notes, and why they were made.",
  },
  {
    file: "VNTools-rs/engines/overflow-adv2/README.md",
    path: "/vntools/overflow-adv2/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-adv2"],
    title: "overflow-adv2",
    description: "Readers for OverflowADV2, the engine of Pure Mail and Pleasure Box: packs, LZSS, images, audio, scripts and saves.",
  },
  {
    file: "VNTools-rs/engines/overflow-adv2/FORMATS.md",
    path: "/vntools/overflow-adv2/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-adv2"],
    title: "OverflowADV2 formats",
    description: "Reverse-engineering notes for the OverflowADV2 engine's file formats, with Pleasure Box's build 201.",
  },
  {
    file: "VNTools-rs/engines/overflow-lpp/README.md",
    path: "/vntools/overflow-lpp/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-lpp"],
    title: "overflow-lpp",
    description: "Readers for Overflow's first engine, used by Large PonPon: packs, images, audio, music and scripts.",
  },
  {
    file: "VNTools-rs/engines/overflow-lpp/FORMATS.md",
    path: "/vntools/overflow-lpp/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-lpp"],
    title: "Large PonPon formats",
    description: "Reverse-engineering notes for the file formats of Overflow's first engine.",
  },
  {
    file: "VNTools-rs/engines/overflow-adv3/README.md",
    path: "/vntools/overflow-adv3/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-adv3"],
    title: "overflow-adv3",
    description: "Readers for OverflowADV3, the engine of Snow Radish Vacation: scripts, images, audio, saves and the script machine.",
  },
  {
    file: "VNTools-rs/engines/overflow-adv3/FORMATS.md",
    path: "/vntools/overflow-adv3/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-adv3"],
    title: "OverflowADV3 formats",
    description: "Reverse-engineering notes for OverflowADV3: its file formats, script machine, message window, transitions and screens.",
  },
  {
    file: "VNTools-rs/engines/overflow-mainsystem/README.md",
    path: "/vntools/overflow-mainsystem/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-mainsystem"],
    title: "overflow-mainsystem",
    description: "Readers for Overflow's modular MainSystem engine, the engine of 妹でいこう！ and, with XML scripts, of Summer Radish Vacation!!: packs, pictures, scripts, text for translation and saves.",
  },
  {
    file: "VNTools-rs/engines/overflow-mainsystem/FORMATS.md",
    path: "/vntools/overflow-mainsystem/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "overflow-mainsystem"],
    title: "Overflow MainSystem formats",
    description: "Reverse-engineering notes for Overflow's MainSystem engine: its packs, pictures, scripts and saves, with the modules' addresses they come from.",
  },
  {
    file: "VNTools-rs/engines/topcat-tcd3/README.md",
    path: "/vntools/topcat-tcd3/",
    section: "vntools",
    crumbs: ["VNTools-rs", "topcat-tcd3"],
    title: "topcat-tcd3",
    description: "Readers for TOPCAT's engine with TCD3 packs, used by 果てしなく青い: packs, images, audio, scripts and saves.",
  },
  {
    file: "VNTools-rs/engines/topcat-tcd3/FORMATS.md",
    path: "/vntools/topcat-tcd3/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "topcat-tcd3"],
    title: "TOPCAT TCD3 formats",
    description: "Reverse-engineering notes for the file formats and the interpreter of TOPCAT's TCD3 engine.",
  },
  {
    file: "VNTools-rs/codecs/indeo/README.md",
    path: "/vntools/indeo/",
    section: "vntools",
    crumbs: ["VNTools-rs", "indeo"],
    title: "indeo",
    description: "An AVI reader, an Intel Indeo Video 5 decoder and a Microsoft ADPCM sound decoder in safe Rust.",
  },
  {
    file: "VNTools-rs/codecs/indeo/FORMATS.md",
    path: "/vntools/indeo/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "indeo"],
    title: "AVI, Indeo 5 and ADPCM formats",
    description: "Notes on the AVI container, the Intel Indeo Video 5 codec and Microsoft ADPCM sound.",
  },
  {
    file: "VNTools-rs/codecs/mpeg1/README.md",
    path: "/vntools/mpeg1/",
    section: "vntools",
    crumbs: ["VNTools-rs", "mpeg1"],
    title: "mpeg1",
    description: "An MPEG-1 program stream demuxer and MPEG-1 video and Layer II sound decoders in safe Rust.",
  },
  {
    file: "VNTools-rs/codecs/mpeg1/FORMATS.md",
    path: "/vntools/mpeg1/formats/",
    section: "vntools",
    crumbs: ["VNTools-rs", "mpeg1"],
    title: "MPEG-1 movies",
    description: "Notes on what the mpeg1 crate implements of ISO 11172, checked against another decoder.",
  },
  {
    file: "VNTools-rs/tools/vntools-po/README.md",
    path: "/vntools/vntools-po/",
    section: "vntools",
    crumbs: ["VNTools-rs", "vntools-po"],
    title: "vntools-po",
    description: "A reader and writer for gettext PO files, the format game translations are exchanged in.",
  },
];

/** Repo file → site path, for rewriting links between documents. */
export const PAGES = Object.fromEntries(DOC_PAGES.map((p) => [p.file, p.path]));
