// Makes the repositories' Markdown fit the site:
// - links between documented files point at their pages here, other relative
//   links point at the file on GitHub, and site paths ("/manual/") get the
//   deploy base;
// - short inline code does not wrap;
// - the leading "# Title", a hand-written table of contents and paragraphs
//   that link to this website are dropped,
//   because the page layout already covers them;
// - GitHub's folded sections (<details>/<summary>) and alerts ("> [!NOTE]")
//   become elements of their own;
// - other raw HTML is dropped and links may only use http, https or mailto, so the
//   other repositories' Markdown can never run script on this site.
import { posix, relative, sep } from "node:path";
import { SKIP, visit } from "unist-util-visit";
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

const SAFE_SCHEMES = new Set(["http", "https", "mailto"]);

// "<details>" (or "<details open>"), maybe followed by "<summary>…</summary>"
// in the same HTML block; and the summary or "</details>" on their own.
const DETAILS_OPEN = /^<details(\s+open)?>\s*(?:<summary>([\s\S]*?)<\/summary>)?\s*$/i;
const SUMMARY = /^<summary>([\s\S]*?)<\/summary>$/i;
const DETAILS_CLOSE = /^<\/details>$/i;

// The summary's words, without their tags; bold if they were in <b> or <strong>.
function summaryNode(inner) {
  const bold = /<(b|strong)>/i.test(inner);
  const value = inner.replace(/<[^>]*>/g, "").trim();
  const text = { type: "text", value };
  return { type: "summary", data: { hName: "summary" }, children: [bold ? { type: "strong", children: [text] } : text] };
}

/**
 * Turns the folded sections that GitHub shows (<details> with a <summary>)
 * into real elements, so their titles survive the raw HTML being dropped.
 * Only the tags themselves are recognised: whatever they hold is Markdown.
 */
function foldDetails(parent) {
  if (!parent.children) return;
  parent.children.forEach(foldDetails);
  const out = [];
  const open = [];
  const target = () => (open.length ? open[open.length - 1].children : out);
  for (const node of parent.children) {
    const html = node.type === "html" ? node.value.trim() : null;
    let m;
    if (html && (m = DETAILS_OPEN.exec(html))) {
      const details = {
        type: "details",
        data: { hName: "details", hProperties: m[1] ? { open: true } : {} },
        children: m[2] !== undefined ? [summaryNode(m[2])] : [],
      };
      target().push(details);
      open.push(details);
    } else if (html && open.length && (m = SUMMARY.exec(html)) && !open[open.length - 1].children.length) {
      target().push(summaryNode(m[1]));
    } else if (html && open.length && DETAILS_CLOSE.test(html)) {
      open.pop();
    } else {
      target().push(node);
    }
  }
  parent.children = out;
}

const ALERTS = { NOTE: "Note", TIP: "Tip", IMPORTANT: "Important", WARNING: "Warning", CAUTION: "Caution" };

// GitHub's "> [!NOTE]" quotes become a titled box instead of showing the marker.
function markAlert(node) {
  const para = node.children[0];
  const first = para?.type === "paragraph" ? para.children[0] : null;
  const m = first?.type === "text" ? /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\r?\n)?/.exec(first.value) : null;
  if (!m) return;
  first.value = first.value.slice(m[0].length);
  if (!first.value) para.children.shift();
  if (para.children[0]?.type === "break") para.children.shift();
  if (!para.children.length) node.children.shift();
  const kind = m[1].toLowerCase();
  node.data = { ...node.data, hProperties: { ...node.data?.hProperties, className: ["alert", `alert-${kind}`] } };
  node.children.unshift({
    type: "paragraph",
    data: { hProperties: { className: ["alert-title"] } },
    children: [{ type: "text", value: ALERTS[m[1]] }],
  });
}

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

    const name = file.path ?? "Markdown";
    foldDetails(tree);
    visit(tree, "blockquote", markAlert);
    visit(tree, "html", (node, index, parent) => {
      console.warn(`remark-repo-links: dropped raw HTML in ${name}: ${node.value.slice(0, 60)}`);
      parent.children.splice(index, 1);
      return [SKIP, index];
    });
    visit(tree, ["link", "definition"], (node) => {
      const scheme = /^\s*([a-z][a-z0-9+.-]*):/i.exec(node.url ?? "")?.[1].toLowerCase();
      if (scheme && !SAFE_SCHEMES.has(scheme)) {
        console.warn(`remark-repo-links: dropped a ${scheme}: link in ${name}`);
        node.url = "#";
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
