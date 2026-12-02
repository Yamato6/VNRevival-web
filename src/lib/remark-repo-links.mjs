// Makes the repositories' Markdown fit the site:
// - links between documented files point at their pages here, other relative
//   links point at the file on GitHub, and site paths ("/manual/") get the
//   deploy base;
// - short inline code does not wrap;
// - the leading "# Title", a hand-written table of contents and paragraphs
//   that link to this website are dropped,
//   because the page layout already covers them.
import { posix, relative, sep } from "node:path";
import { visit } from "unist-util-visit";
import { PAGES, REPOS } from "./docs.mjs";

function locate(filePath) {
  for (const [name, repo] of Object.entries(REPOS)) {
    const rel = relative(repo.dir, filePath);
    if (rel && !rel.startsWith("..") && !rel.includes(":")) return { name, repo, rel: rel.split(sep).join("/") };
  }
  return null;
}

const isTocList = (node) =>
  node.type === "list" &&
  node.children.every((item) => {
    const para = item.children?.[0];
    const link = para?.children?.[0];
    return item.children.length === 1 && para.children.length === 1 && link?.type === "link" && link.url.startsWith("#");
  });

// Longest inline code kept on one line; longer code (paths, commands) may wrap.
const SHORT_CODE = 24;

export default function remarkRepoLinks({ base = "/" } = {}) {
  const prefix = base.replace(/\/$/, "");
  return (tree, file) => {
    const where = file.path ? locate(file.path) : null;

    // Drop the title and a table of contents that comes before the first section.
    const firstH2 = tree.children.findIndex((n) => n.type === "heading" && n.depth === 2);
    // Also drop paragraphs that only point readers at this website.
    const pointsHere = (node) =>
      node.type === "paragraph" &&
      node.children.some((c) => c.type === "link" && c.url.includes("yamato6.github.io/VNRevival-web"));
    tree.children = tree.children.filter((node, i) => {
      if (node.type === "heading" && node.depth === 1) return false;
      if (pointsHere(node)) return false;
      if ((firstH2 === -1 || i < firstH2) && isTocList(node)) return false;
      return true;
    });

    // Short inline code (flags such as `--force`, names, placeholders) is
    // kept on one line: browsers would otherwise break it after a hyphen.
    visit(tree, "inlineCode", (node) => {
      if (node.value.length <= SHORT_CODE) {
        node.data = { ...node.data, hProperties: { ...node.data?.hProperties, className: ["nowrap"] } };
      }
    });

    if (!where) return;
    const dir = posix.dirname(where.rel);

    visit(tree, ["link", "definition"], (node) => {
      const url = node.url;
      if (!url || /^[a-z]+:|^#|^\/\//i.test(url)) return;
      // A site path ("/manual/"), as the guides use: add the deploy base.
      if (url.startsWith("/")) {
        node.url = `${prefix}${url}`;
        return;
      }
      const [path, hash = ""] = url.split("#");
      let target = posix.normalize(posix.join(dir, path));
      const isDir = path.endsWith("/") || path === "." || path === "";
      if (isDir) target = posix.join(target, "README.md");
      const page = PAGES[`${where.name}/${target}`];
      const anchor = hash ? `#${hash}` : "";
      if (page) {
        node.url = `${prefix}${page}${anchor}`;
      } else {
        const shown = isDir ? posix.dirname(target) : target;
        node.url = `${where.repo.github}/${isDir ? "tree" : "blob"}/main/${shown === "." ? "" : shown}${anchor}`;
      }
    });
  };
}
