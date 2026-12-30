# Portfolio — agreed decisions

Date: 2026-11-08. Last reviewed: 2026-12-10.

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
| Visual design | A dirty field-notebook collage; card pages are cream notes on the same sand field. The original 16:9 yin-yang board is superseded by the mobile-first hub. Details: [design-brief.md](design-brief.md). |
| Type | Display headings, note labels and nature/neutral titles use **Quintessential** (SIL OFL, bundled) — calligraphic and warm without reading as handwriting. Prose stays Noto Serif; kickers and metadata stay Noto Sans Mono; software titles use the formal serif. Replaced Patrick Hand on 2026-12-10. |
| Hub | Mobile-first, built 2026-12-10: portrait, then the **Work with me** invitation (headline and Collaborations button only), then a visible **Tech/Nature** switch at every width — one family at a time. Conference badge and robin return as family marks; no arrow affordances. The dirty yin-yang texture (`dirty-background.jpg`) is the page background. Portrait: `assets/ringing/otus_scops_1.jpeg`, unadorned — no device prop or overlay. The scope paragraph moved to the top of Collaborations; family label/heading/summary live in `content/families/`. Study: `design/hub-options/`. |
| Tone | Playful and illustrated, not childish. Employer-facing. |
| Interaction | Cards lift on hover and focus; keyboard and touch must work; honour `prefers-reduced-motion`. |
| Navigation | Topbar: name (hub), email, phone, and exactly one nav item, Contact. The hub panels and the Work with me card are the navigation. Contact is `hub: false`; the circular pager runs over the nine hub cards only. |
| Standards | **Two pages**, split on 2026-12-10: **C++ standards** (`/wg21/`, ISO · WG21, official C++ logo, blue edge) and **Biodiversity standards** (`/tc331/`, ISO · TC 331, robin mark, olive edge). Both sit in the Tech panel and share `standards.css`; the tabbed page is gone. `/standards/` and `/cpp-standards/` redirect to `/wg21/`. Details: [design-brief.md#standards](design-brief.md#standards). |
| Collaborations | Replaced About on 2026-12-03. The page is an offer of cooperation, not a biography; on the hub it is the Work with me card in the invitation. Two colleague recommendations sit under “I bring” in a rolled letter (hover/focus unroll on pointer devices; static open on touch and reduced motion), Roy Ohad first. Details: [design-brief.md#collaborations](design-brief.md#collaborations). |
| Contact | Notebook notes under a static wire; email, phone, postal address and a `mailto:` form; one screen at standard heights. The notebook component is shared with Collaborations. Details: [design-brief.md#contact](design-brief.md#contact). |
| Learning Aid | Full page for the Latin-name trainer; Hebrew prompts with English aid; guest access; own accounts by request; desktop browser; app at <https://regevran.github.io/birds/>. Details: [design-brief.md#learning-aid](design-brief.md#learning-aid). |
| Book | **Birds of Israel Index**: PDF download and a right-to-left pdflip viewer flipping the R2 PDF itself. No page images or render step. |
| CV | `assets/documents/ran-regev-cv-2026.pdf`, served from R2 with `Content-Disposition: attachment`; a secondary download under Collaborations → Background. |
| Holding layout | The shared title-and-photo layout remains available but no card uses it. The CC BY-SA weaver photograph is retained but unreferenced. |
| Videos | R2-hosted local files. A record may switch to a YouTube embed with `youtube`; `src` is then ignored. A missing local video is a hard error unless `youtube` is set. |
| Voice-over | Deferred to the end. Every card reserves an `audio` field and a transcript slot. |
| Gallery | Deferred; the data model can accept it later. |
| Git | No LFS. Ignore `dist/`, `tags`, swap files and Python caches. Content media is untracked; local copies are the backup. |
