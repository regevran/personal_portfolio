# Portfolio — agreed decisions

Date: 2026-11-08. Last reviewed: 2026-12-03.

## Working agreement

Discuss, summarise and agree before implementing. Structure comes first;
content and visual design follow. The output is static, but the site is
data-driven because it will be updated over time. Open work lives in
[`../TODO.md`](../TODO.md); this file records only settled decisions. Details
live in `site-structure.md` and `design-brief.md`, not here.

## Decisions

| Area | Decision |
|---|---|
| Language | English only. Hebrew is deferred; the cost of retrofitting is accepted. |
| Hosting | **GitHub Pages** for the site; **Cloudflare R2** is the source of truth for content media. No paid domain; `r2.dev` is accepted for this traffic. Details: [site-structure.md#deployment](site-structure.md#deployment). |
| Build | **CMake + Ninja + Python standard library + Pandoc**, producing `dist/`. Offline by default; refresh, upload and media checks are explicit targets. Details: [site-structure.md#build-pipeline](site-structure.md#build-pipeline). |
| Content model | `content/data/` holds records with stable `id` and `collections`; `content/cards/` holds page metadata, blocks and prose. Cards select by collection or ids; `hidden` soft-removes. Details: [site-structure.md#data-model](site-structure.md#data-model). |
| All prose in Markdown | Every visitor-facing word lives in `.md`: page prose, summaries, descriptions, species notes, rescue stories. JSON carries ids, links, dates and structured metadata only. |
| Visual design | A dirty yin-yang field board with nine title-only cards; card pages are cream notes on the same field. Details: [design-brief.md](design-brief.md). |
| Tone | Playful and illustrated, not childish. Employer-facing. |
| Interaction | Cards lift on hover and focus; keyboard and touch must work; honour `prefers-reduced-motion`. |
| Navigation | Topbar: name (hub), email, phone, and exactly one nav item, Contact. The board is the navigation. Contact is `hub: false`; the circular pager runs over the nine board cards only. |
| Standards | One page, two committee tabs: **WG21 — C++** (default) and **TC 331 — Biodiversity**, remembered in `sessionStorage` and the hash. The combined blue/olive robin badge is the page artifact and hub mark. `/cpp-standards/` redirects. Details: [design-brief.md#standards](design-brief.md#standards). |
| Collaborations | Replaced About on 2026-12-03. The page is an offer of cooperation, not a biography; the neutral card sits at the bottom centre and is the largest on the board. Details: [design-brief.md#collaborations](design-brief.md#collaborations). |
| Contact | Notebook notes under a static wire; email, phone, postal address and a `mailto:` form; one screen at standard heights. The notebook component is shared with Collaborations. Details: [design-brief.md#contact](design-brief.md#contact). |
| Learning Aid | Full page for the Latin-name trainer; Hebrew prompts with English aid; guest access; own accounts by request; desktop browser; app at <https://regevran.github.io/birds/>. Details: [design-brief.md#learning-aid](design-brief.md#learning-aid). |
| Book | **Birds of Israel Index**: PDF download and a right-to-left pdflip viewer flipping the R2 PDF itself. No page images or render step. |
| CV | `assets/documents/ran-regev-cv-2026.pdf`, served from R2 with `Content-Disposition: attachment`; a secondary download under Collaborations → Background. |
| Holding layout | The shared title-and-photo layout remains available but no card uses it. The CC BY-SA weaver photograph is retained but unreferenced. |
| Videos | R2-hosted local files. A record may switch to a YouTube embed with `youtube`; `src` is then ignored. A missing local video is a hard error unless `youtube` is set. |
| Voice-over | Deferred to the end. Every card reserves an `audio` field and a transcript slot. |
| Gallery | Deferred; the data model can accept it later. |
| Git | No LFS. Ignore `dist/`, `tags`, swap files and Python caches. Content media is untracked; local copies are the backup. |
