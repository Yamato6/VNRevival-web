# VNRevival website

The website of [VNRevival](https://github.com/Yamato6/VNRevival) and
[VNTools-rs](https://github.com/Yamato6/VNTools-rs):
**https://yamato6.github.io/VNRevival-web/**

A static site built with [Astro](https://astro.build/) and deployed to
GitHub Pages.

## Where the content comes from

The landing page (`src/pages/index.astro`) and the guides
(`src/guides/`) are written here. The other documentation pages are
**not copied**: they are rendered from the
project repositories when the site is built.

| Page | Source |
|---|---|
| `/manual/` | `VNRevival/docs/MANUAL.md` |
| `/developing/` | `VNRevival/docs/DEVELOPING.md` |
| `/vntools/` | `VNTools-rs/README.md` |
| `/vntools/manual/`, `/vntools/developing/` | `VNTools-rs/docs/MANUAL.md`, `DEVELOPING.md` |
| `/vntools/<crate>/` | `VNTools-rs/<group>/<crate>/README.md` |
| `/vntools/<crate>/formats/` | `VNTools-rs/<group>/<crate>/FORMATS.md` |
| `/translations/` | `src/guides/translations.md` (written here) |

The list lives in [`src/lib/docs.mjs`](src/lib/docs.mjs). Links between
those files are turned into links between pages, and other relative
links point at the file on GitHub
([`src/lib/remark-repo-links.mjs`](src/lib/remark-repo-links.mjs)).
Screenshots, the banner and the icon are copied from VNRevival into
`public/img/` by [`scripts/sync-assets.mjs`](scripts/sync-assets.mjs)
before each build.

To change the manual or the format notes, edit them in their own
repository; the site picks them up on its next build (every push here,
every Monday, or by hand from *Actions → Deploy → Run workflow*).

## Running it locally

Requires Node.js 22.23.4 or newer. The repositories are looked for next to
this one (`../VNRevival`, `../VNTools-rs`); set `DOCS_ROOT` to the
folder that holds them if they are elsewhere.

```sh
npm install
npm run dev       # http://localhost:4321/VNRevival-web/
npm run build     # static site in dist/
npm run preview
```

## Deploying

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) checks
out this repository plus VNRevival and VNTools-rs, builds with
`DOCS_ROOT=external` and publishes `dist/` to GitHub Pages (*Settings →
Pages → Source: GitHub Actions*).

For a custom domain, add `public/CNAME` and build with `SITE` set to the
domain and `BASE=/`.

## License

[MIT](LICENSE). Game names, pictures and trademarks belong to their
owners.
