# Ran Regev — personal portfolio

A static, data-driven portfolio. Content lives in `content/` and `assets/`;
CMake builds the site into `dist/`. The generated output is plain HTML; content
media is referenced from Cloudflare R2, and the rest is published to GitHub
Pages at <https://regevran.github.io/personal_portfolio/>.

Open work is in [`TODO.md`](TODO.md). The documentation map is
[`.ai/README.md`](.ai/README.md).

## Requirements

- `cmake` 3.25+ and `ninja`
- `python3` (3.11+; standard library only)
- `pandoc` (tested with 3.9.0.2)

No Node, npm or Python packages are required. Network access is needed only for
the explicit GitHub refresh and R2 upload/check targets.

## Build and test

```sh
cmake --preset default          # configure the build/ tree once
cmake --build --preset default  # render dist/ (incremental)
ctest --preset default          # validate content and generated output

cmake --workflow --preset site    # configure, build, validate
cmake --workflow --preset refresh # refresh repo dates, build, validate
cmake --build --preset serve      # build, then serve dist/ on :8000
cmake --build --preset test       # build, then run ctest
cmake --build --preset upload       # upload referenced media to R2
cmake --build --preset check-media  # HEAD every R2 URL used by dist/
cmake --build --preset audit-media  # compare the bucket with dist/
cmake --build --preset help         # print the available commands

cmake --install build           # copy dist/ under build/install/
```

The default build is **offline** and uses the cached repository dates in
`content/data/repos.json`; the `refresh` workflow or the `site-refresh-repos`
target updates them from GitHub.

Most pages work from `file://`. Talk videos on YouTube and the book PDF viewer
need HTTP: YouTube requires a referrer, and the cross-origin R2 PDF needs an
allowed origin. Use `cmake --build --preset serve` for those, then open
<http://localhost:8000/>.

Missing listing dates warn before the build; they never fail it.

## Deployment

**GitHub Pages** serves the static tree; **Cloudflare R2** is the source of
truth for content media (`.jpeg`, `.mp4`, `.pdf` under `ringing/`, `rescues/`,
`podcast/`, `documents/`). The build emits absolute R2 URLs and does not copy
those directories into `dist/`, so `dist/` is both the preview and the
deployable tree.

Media workflow: put the file under its hosted directory, run the `site`
workflow, run `cmake --build --preset upload`, then `check-media` (and
`audit-media` to find unused objects). Push to `main`: GitHub Actions builds,
tests, runs `check_media check`, and deploys `dist/` through the Pages
artifact. Pages' source is **GitHub Actions**.

Full policy, CORS and object metadata are in
[`.ai/site-structure.md#deployment`](.ai/site-structure.md#deployment).

## Layout

```text
content/cards/   page metadata, summaries, descriptions and prose
content/data/    canonical records and per-record Markdown
templates/       hub, card page shells and partials
assets/          CSS, JS, fonts, icons, theme images and hosted-media sources
src/             Python build package
tests/           content, output and media-policy validation
dist/            generated output (ignored)
```

The full tree, card inventory and data model are in
[`.ai/site-structure.md`](.ai/site-structure.md).

## Content

- **Cards:** `content/cards/<slug>/card.json` holds the title, kicker, family,
  order, status, optional `mark`/`logo` and ordered `blocks`.
  `summary.md` is the visible lede; `description.md` is the meta description.
  Both are required and non-empty.
- **Hub families:** `content/families/<family>.md` holds the switch label, the
  family heading and its one-line summary.
- **All prose is Markdown.** Page prose, summaries, descriptions, species notes,
  rescue stories and record descriptions live in `.md`; JSON carries ids,
  links, dates and structured metadata only.
- **Data:** records in `content/data/*.json` have a stable `id` and a
  `collections` list. Cards select records by collection or explicit ids;
  `hidden` soft-removes a record.
- **Markdown links** are written relative to the site root (`assets/...`); the
  renderer adds the page prefix. External links open in a new tab.
- **Per-page CSS** is auto-discovered from `assets/css/pages/<slug>.css`.
- **Sorting** is latest-first for every collection; undated entries sort last.

Block types, dataset fields and the build pipeline are in
[`.ai/site-structure.md`](.ai/site-structure.md).

## Design

The hub is a mobile-first field-notebook page: a portrait, the Work with me
invitation, and a Tech/Nature switch over the project rows. Card pages are
cream notes on the same field, sharing the book palette and typography. The
design record, including the per-page treatments, is
[`.ai/design-brief.md`](.ai/design-brief.md). Reference previews live in
`design/` and are not part of the site build.

## Tests

`tests/validate.py` holds the validation logic. `tests/test_content.py` checks
the source tree (card schema, block selectors, dataset ids/collections,
referenced files); `tests/test_output.py` checks the built `dist/`; the
`site` workflow builds first, so output validation sees a fresh tree. CTest
also covers the R2 path policy in `tests/test_media.py`.
