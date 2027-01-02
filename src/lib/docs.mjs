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
 * A VNTools-rs crate: its README at /vntools/<crate>/ and, when it has
 * format notes, its FORMATS.md at /vntools/<crate>/formats/.
 */
function crate(dir, subject, overview, formats) {
  const name = dir.split("/").pop();
  const page = (file, path, title, description) => ({
    file: `VNTools-rs/${dir}/${file}`,
    path,
    section: "vntools",
    crumbs: ["VNTools-rs", name],
    title,
    description,
  });
  const pages = [page("README.md", `/vntools/${name}/`, name, overview)];
  if (formats) pages.push(page("FORMATS.md", `/vntools/${name}/formats/`, `${subject} formats`, formats));
  return pages;
}

/**
 * Every documentation page. `file` is "Repo/path"; `path` is the site path
 * without the deploy base; `section` is the header link it belongs to;
 * `actions` are optional buttons under the title (site paths or full URLs).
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
    description: "See, extract, repack and translate the data of 14 Japanese visual novel engines from your own copy of a game, with a window and a command line.",
    // The README's own download links are centred HTML, which the site drops.
    actions: [
      { label: "Download", note: "Windows, macOS and Linux", href: "https://github.com/Yamato6/VNTools-rs/releases/latest", primary: true },
      { label: "Read the manual", href: "/vntools/manual/" },
    ],
  },
  {
    file: "VNTools-rs/docs/MANUAL.md",
    path: "/vntools/manual/",
    section: "vntools",
    crumbs: ["VNTools-rs"],
    title: "VNTools-rs user manual",
    description: "Install VNTools-rs, open a game, look at its files, extract and repack them, and translate its text, engine by engine.",
  },
  {
    file: "VNTools-rs/docs/DEVELOPING.md",
    path: "/vntools/developing/",
    section: "vntools",
    crumbs: ["VNTools-rs"],
    title: "Developing VNTools-rs",
    description: "How the repository is put together, and how to build, test and fuzz it, add an engine and make the release packages.",
  },
  {
    file: "VNTools-rs/docs/ROADMAP.md",
    path: "/vntools/roadmap/",
    section: "vntools",
    crumbs: ["VNTools-rs"],
    title: "VNTools-rs roadmap",
    description: "What is done for each engine, what is still open and what comes next.",
  },
  {
    file: "VNTools-rs/docs/DECISIONS.md",
    path: "/vntools/decisions/",
    section: "vntools",
    crumbs: ["VNTools-rs"],
    title: "VNTools-rs decisions",
    description: "The settled choices behind VNTools-rs's crates, window and format notes, and why they were made.",
  },
  // Engines, as in the README's table: the readers first, then the ones VNRevival plays.
  ...crate("engines/willplus-advhd", "AdvHD",
    "Reads and writes the data of WillPlus' AdvHD engine, tried with CROSS†CHANNEL (2012): .arc packs, WIPF pictures, scripts and their text.",
    "Notes on the packs, WIPF pictures and .wsc scripts of WillPlus' AdvHD engine."),
  ...crate("engines/buriko-bgi", "BGI / Ethornell",
    "Reads and writes the data of BGI / Ethornell, tried with 大図書館の羊飼い: .arc packs, CompressedBG pictures, sound, scripts and their text.",
    "Notes on the packs, compression, pictures, sound and scripts of the Buriko General Interpreter."),
  ...crate("engines/ares-cs2", "CatSystem2",
    "Reads and writes the data of Ares' CatSystem2, tried with グリザイアの果実: encrypted .int packs, HG-3 pictures, scripts, patch packs and their text.",
    "Notes on the packs, pictures and scripts of CatSystem2, as グリザイアの果実 has them."),
  ...crate("engines/flyingshine-fs", "FS",
    "Reads and writes the .pd packs and scripts of FlyingShine's FS engine, tried with CROSS†CHANNEL (2003), and their text.",
    "Notes on the packs and scripts of FlyingShine's FS engine."),
  ...crate("engines/favorite-fvp", "FVP",
    "Reads and writes the data of Favorite's FVP engine, tried with 星空のメモリア HD: .bin packs, NVSG pictures, the .hcb script and its text.",
    "Notes on the packs, NVSG pictures and compiled script of Favorite's FVP engine."),
  ...crate("engines/kirikiri", "KiriKiri 2",
    "Reads and writes the data of KiriKiri 2 with KAGEX scripts, tried with ノーブル☆ワークス: .xp3 packs, TLG pictures, layered sprites, PSB data, patches and their text.",
    "Notes on the packs, pictures, sprites and scene databases of KiriKiri 2 with the KAGEX scripts."),
  ...crate("engines/giga-nexas", "NeXAS",
    "Reads and writes the data of GIGA's NeXAS engine, tried with マジこい！: .pac packs, pictures, sprites, tables, scripts, patch packs and their text.",
    "Notes on the packs, pictures, tables and scripts of GIGA's NeXAS engine."),
  ...crate("engines/visualarts-siglus", "SiglusEngine",
    "Reads and writes the data of VisualArt's SiglusEngine, tried with 星織ユメミライ Perfect Edition: scenes, pictures, sound, tables, their keys and their text.",
    "Notes on the scenes, pictures, sound and tables of SiglusEngine, VisualArt's engine after RealLive."),
  ...crate("engines/yeti-regista", "Yeti / Regista",
    "Reads and writes the data of the Yeti / Regista engine, tried with CROSS†CHANNEL -Final Complete-: LZSS, pak containers, XTX textures, sn.bin scripts and their text.",
    "Notes on the compression, Xbox 360 textures and scripts of Yeti's Regista engine."),
  ...crate("engines/overflow-lpp", "Large PonPon",
    "Reads the data of Overflow's first engine, used by Large PonPon: packs, images, audio, music, scripts, text for translation and saves.",
    "Notes on the file formats, script machine and screens of Overflow's first engine."),
  ...crate("engines/overflow-adv2", "OverflowADV2",
    "Reads the data of OverflowADV2, the engine of Pure Mail and Pleasure Box: packs, LZSS, images, audio, scripts, text for translation and saves.",
    "Notes on the packs, pictures, scripts and sound of OverflowADV2, and of its earlier build 201 for Pleasure Box."),
  ...crate("engines/overflow-adv3", "OverflowADV3",
    "Reads the data of OverflowADV3, the engine of Snow Radish Vacation: scripts, images, audio, saves and the script machine.",
    "Notes on OverflowADV3: its file formats, script machine, message window, transitions and screens."),
  ...crate("engines/overflow-mainsystem", "Overflow MainSystem",
    "Reads the data of Overflow's modular MainSystem engine, the engine of 妹でいこう！ and, with XML scripts, of Summer Radish Vacation!! and its sequel, and, with no scripts, of the quiz game マジカル★ユニティー: packs, pictures, scripts, stage tables, text for translation and saves.",
    "Notes on Overflow's MainSystem engine: its packs, pictures, scripts, stage tables and saves, with the modules' addresses they come from."),
  ...crate("engines/topcat-tcd3", "TOPCAT TCD3",
    "Reads the data of TOPCAT's engine with TCD3 packs, used by 果てしなく青い: packs, images, audio, movies, scripts and saves.",
    "Notes on the file formats and the interpreter of TOPCAT's TCD3 engine."),
  // Movies and shared formats.
  ...crate("codecs/mpeg1", "MPEG-1",
    "An MPEG-1 program stream demuxer and MPEG-1 video and Layer II sound decoders in safe Rust.",
    "What the mpeg1 crate implements of ISO 11172, checked against another decoder."),
  ...crate("codecs/indeo", "AVI, Indeo 5 and ADPCM",
    "An AVI reader, an Intel Indeo Video 5 decoder and a Microsoft ADPCM sound decoder in safe Rust.",
    "Notes on the AVI container, the Intel Indeo Video 5 codec and Microsoft ADPCM sound."),
  ...crate("codecs/criware", "CRIWARE",
    "Reads and writes CRI Middleware's containers: .cpk packs, @UTF tables and CRILAYLA compression.",
    "Notes on CRI Middleware's packs, the tables that describe them and their compression."),
  // The programs and the PO library.
  ...crate("tools/vntools-gui", null,
    "The window of VNTools-rs: open a game's folder, see and hear its files, extract and repack them, and translate their text."),
  ...crate("tools/vntools-cli", null,
    "The vntools command: everything the crates can do, engine by engine, from a terminal."),
  ...crate("tools/vntools-po", null,
    "A reader and writer for gettext PO files, the format every engine exports its text in for translators."),
];

/** Repo file → site path, for rewriting links between documents. */
export const PAGES = Object.fromEntries(DOC_PAGES.map((p) => [p.file, p.path]));
