// VNRevival site: small progressive enhancements. Every page works without this file.
(() => {
  "use strict";

  const REPO = "Yamato6/VNRevival";
  const PACKAGES = {
    windows: { suffix: "windows-x64.zip" },
    macos: { suffix: "macos.dmg" },
    appimage: { suffix: "linux-x64.AppImage" },
    targz: { suffix: "linux-x64.tar.gz" },
  };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
    remove(k) { try { localStorage.removeItem(k); } catch { /* private mode */ } },
  };

  // ---- theme ----
  // No stored value follows the system; "light" or "dark" pins one. The CSS
  // reads <meta name="color-scheme">, and the browser's bar follows theme-color.
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  const systemDark = matchMedia("(prefers-color-scheme: dark)");
  const pinned = (v) => (v === "light" || v === "dark" ? v : null);
  const applyTheme = (theme) => {
    if (schemeMeta) schemeMeta.content = theme || "light dark";
    document.querySelectorAll('meta[name="theme-color"][data-scheme]').forEach((m) => {
      const own = m.dataset.scheme;
      m.media = theme ? (theme === own ? "all" : "not all") : `(prefers-color-scheme: ${own})`;
    });
  };
  applyTheme(pinned(store.get("theme")));
  document.querySelectorAll(".theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const system = systemDark.matches ? "dark" : "light";
      const shown = pinned(store.get("theme")) || pinned(schemeMeta?.content) || system;
      const target = shown === "dark" ? "light" : "dark";
      // Going back to the system's own scheme undoes the choice rather than pinning it.
      if (target === system) store.remove("theme");
      else store.set("theme", target);
      applyTheme(target === system ? null : target);
    });
  });
  // A change made in another tab.
  addEventListener("storage", (e) => { if (e.key === "theme") applyTheme(pinned(e.newValue)); });

  // ---- mobile menu ----
  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
    });
  }

  // ---- copy buttons on code blocks ----
  document.querySelectorAll("main pre").forEach((pre) => {
    if (!navigator.clipboard) return;
    let block = pre.parentElement;
    if (!block.classList.contains("code")) {
      block = document.createElement("div");
      block.className = "code";
      pre.replaceWith(block);
      block.appendChild(pre);
    }
    const btn = document.createElement("button");
    btn.className = "copy";
    btn.type = "button";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.trim());
        btn.textContent = "Copied";
      } catch {
        btn.textContent = "Failed";
      }
      setTimeout(() => (btn.textContent = "Copy"), 1600);
    });
    block.appendChild(btn);
  });

  // ---- typewriter in message windows ----
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("[data-type]").forEach((el) => {
    if (reduced) return;
    const full = el.textContent;
    el.setAttribute("aria-label", full);
    el.textContent = "";
    let i = 0;
    const tick = () => {
      el.textContent = full.slice(0, ++i);
      if (i < full.length) setTimeout(tick, 34);
    };
    setTimeout(tick, 400);
  });

  // ---- screenshot lightbox ----
  const box = document.querySelector(".lightbox");
  if (box && typeof box.showModal === "function") {
    const img = box.querySelector("img");
    document.querySelectorAll("[data-zoom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        img.src = btn.dataset.zoom;
        img.alt = btn.querySelector("img")?.alt || "";
        box.showModal();
      });
    });
    // closedby="any" closes it on a click outside; this does the same where it is not supported (Safari).
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
    }
  }

  // ---- downloads: detect the system and read the latest release ----
  const detectOs = () => {
    const ua = navigator.userAgent;
    const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    if (/android|iphone|ipad/i.test(ua)) return null;
    if (/win/i.test(plat) || /windows/i.test(ua)) return "windows";
    if (/mac/i.test(plat) || /mac os/i.test(ua)) return "macos";
    if (/linux/i.test(plat) || /linux/i.test(ua)) return "appimage";
    return null;
  };
  const OS_LABEL = { windows: "Windows", macos: "macOS", appimage: "Linux" };

  const fileName = (v, key) => `VNRevival-${v}-${PACKAGES[key].suffix}`;
  const directUrl = (v, key) => `https://github.com/${REPO}/releases/download/v${v}/${fileName(v, key)}`;
  const mb = (bytes) => `${(bytes / 1048576).toFixed(1)} MB`;
  // The API's URLs are used only when they point where they should: visitors run these downloads.
  const DOWNLOADS = `https://github.com/${REPO}/releases/download/`;
  const RELEASES = `https://github.com/${REPO}/releases/`;
  const within = (u, prefix) => typeof u === "string" && u.startsWith(prefix);
  const downloadUrl = (asset, v, key) => (asset && within(asset.browser_download_url, DOWNLOADS) ? asset.browser_download_url : directUrl(v, key));

  const applyRelease = (version, assets) => {
    document.querySelectorAll("[data-pkg]").forEach((a) => {
      const key = a.dataset.pkg;
      const asset = assets && assets.find((x) => x.name.endsWith(PACKAGES[key].suffix));
      a.href = downloadUrl(asset, version, key);
      const name = a.querySelector("code");
      if (name) name.textContent = asset ? asset.name : fileName(version, key);
      const size = a.querySelector("[data-size]");
      if (size && asset) size.textContent = mb(asset.size);
    });
    document.querySelectorAll("[data-version]").forEach((el) => (el.textContent = `v${version}`));

    const os = detectOs();
    const primary = document.querySelector("[data-primary-download]");
    if (primary && os) {
      const asset = assets && assets.find((x) => x.name.endsWith(PACKAGES[os].suffix));
      primary.href = downloadUrl(asset, version, os);
      primary.querySelector("[data-primary-label]").textContent = `Download for ${OS_LABEL[os]}`;
      primary.querySelector("small").textContent = `v${version} · ${fileName(version, os).split("-").slice(2).join("-")}`;
      document.querySelector(`[data-pkg="${os}"]`)?.classList.add("is-yours");
    }
  };

  // The version the page was built with (FALLBACK in index.astro), used until
  // GitHub answers and when it cannot be reached.
  const fallback = document.querySelector("[data-fallback]");
  const FALLBACK_VERSION = fallback && fallback.dataset.fallback;
  if (FALLBACK_VERSION) {
    applyRelease(FALLBACK_VERSION, null);
    const meta = document.querySelector("[data-release-meta]");
    fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((rel) => {
        const version = String(rel.tag_name || "").replace(/^v/, "") || FALLBACK_VERSION;
        applyRelease(version, rel.assets || []);
        if (meta && rel.published_at) {
          const date = new Date(rel.published_at).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
          const link = document.createElement("a");
          link.href = within(rel.html_url, RELEASES) ? rel.html_url : `${RELEASES}latest`;
          link.textContent = `v${version}`;
          meta.replaceChildren("Latest release ", link, `, published ${date}.`);
        }
      })
      .catch(() => {
        if (meta) meta.innerHTML = `Could not reach GitHub just now; these links point at v${FALLBACK_VERSION}. <a href="https://github.com/${REPO}/releases">All releases</a>.`;
      });
  }

  // ---- table of contents: folded on narrow screens, open (and fixed) on wide ones ----
  const tocBox = document.querySelector(".toc details");
  if (tocBox) {
    const narrow = matchMedia("(max-width: 880px)");
    const sync = () => { tocBox.open = !narrow.matches; };
    sync();
    narrow.addEventListener("change", sync);
    tocBox.addEventListener("click", (e) => { if (e.target.closest("a") && narrow.matches) tocBox.open = false; });
  }

  // ---- table of contents: highlight the section in view ----
  const links = [...document.querySelectorAll(".toc a[href^='#']")];
  if (links.length && "IntersectionObserver" in window) {
    const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const current = byId.get(e.target.id);
          links.forEach((a) => {
            a.classList.toggle("active", a === current);
            if (a === current) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-80px 0px -70% 0px" }
    );
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
