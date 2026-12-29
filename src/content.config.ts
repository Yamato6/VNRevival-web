import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { pathToFileURL } from "node:url";
import { REPOS } from "./lib/docs.mjs";

// The documentation is read straight from the project repositories, so it
// never has to be copied here. Entry ids are the repo-relative paths.
const keepPath = ({ entry }: { entry: string }) => entry;

const vnrevival = defineCollection({
  loader: glob({ base: pathToFileURL(REPOS.VNRevival.dir + "/"), pattern: "docs/{MANUAL,DEVELOPING,ROADMAP,DECISIONS}.md", generateId: keepPath }),
});

const vntools = defineCollection({
  loader: glob({
    base: pathToFileURL(REPOS["VNTools-rs"].dir + "/"),
    pattern: ["README.md", "docs/{ROADMAP,DECISIONS}.md", "engines/{overflow-adv2,overflow-lpp,overflow-adv3,overflow-mainsystem,topcat-tcd3}/{README,FORMATS}.md", "codecs/{indeo,mpeg1}/{README,FORMATS}.md", "tools/vntools-po/README.md"],
    generateId: keepPath,
  }),
});

// Guides written for this website, such as the translation tutorial.
const guides = defineCollection({
  loader: glob({ base: pathToFileURL(REPOS["VNRevival-web"].dir + "/"), pattern: "src/guides/*.md", generateId: keepPath }),
});

export const collections = { vnrevival, vntools, guides };
