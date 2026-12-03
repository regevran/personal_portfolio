# Portfolio — agreed decisions

Date: 2026-11-08

## Working agreement

Discuss, summarize, and agree **before** implementing. The structure is built
first; content and visual design follow. The site is static output but
data-driven, because it will be updated from time to time.

## Decisions

| Area | Decision |
|---|---|
| Language | English only. Hebrew is deferred; the cost of retrofitting is accepted. |
| Hosting | **GitHub Pages** project site at <https://regevran.github.io/personal_portfolio/>; pushes to `main` build and test in GitHub Actions and publish `dist/` through the Pages artifact. **Cloudflare R2 is the source of truth for content media**: every `.jpeg`, `.mp4` and `.pdf` under `ringing/`, `rescues/`, `podcast/` and `documents/`, using the free public `r2.dev` base in `deploy.json`. Theme assets stay on Pages. No paid domain: `r2.dev` rate limits are accepted for low traffic, and `github.io` cannot be attached to R2 as a custom domain. |
| Build | **CMake** (same single build system as `../birds`) → `dist/`. `CMakeLists.txt` + `CMakePresets.json`; targets, tests and workflow presets. The default build is offline; repo-date refresh is an explicit target/workflow. Data/view split: prose in Markdown, structured content in JSON, view in templates. |
| Content model | `content/data/` holds canonical records, each with a stable `id` and a `collections` list. `content/cards/<slug>/card.json` holds page metadata and ordered `blocks`; page prose is sibling Markdown. Cards select data by collection or explicit ids — no duplicate membership index. `hidden` is a reserved collection for soft removal. |
| Record prose | Episode descriptions live in `content/data/episodes/<slug>.md` and repository descriptions in `content/data/repos/<name>.md`, both referenced by `description_src`; the inline `description` remains the fallback for other datasets. An episode or repository needs one of the two. |
| Toolchain | `cmake` 3.25+ + Ninja + `python3` standard library + `pandoc` (3.9.0.2). No Node/npm, no third-party Python packages. |
| Visual design | Chosen: a 16:9 yin-yang poster. One dirty composite background with the sharp cutout; nine title-only cards around it — nature scattered on the left, software on the right, and the single neutral Collaborations card flat at the bottom centre at 36cqh, deliberately the largest card on the board. No separate page texture and no tape. Compact C05 lanyards sit above the software cards; compact N03 robin perches above the nature cards. The poster fits the viewport when it can and pans horizontally when it cannot; there is no vertical page scroll. Every card links to its page. |
| Standards | One page with two committee tabs: **WG21 — C++** (default) and **TC 331 — Biodiversity**. A visible sand track with cream active tab; the active tab carries its committee colour. The choice is remembered in `sessionStorage` and mirrored in the hash (`#wg21`, `#tc-331`). The combined badge — blue/olive lanyard, robin on the clip, split cream tag — is the page artifact and the compact hub card mark, in the old C++ card slot; the hub card's top edge is split blue/olive like the page sheet. The C++ logo stays in the WG21 paper rail. The old `/cpp-standards/` URL redirects. TC 331 copy is a first draft. |
| Tone | Playful / illustrated, not childish. Employer-facing. |
| Interaction | Cards lift on hover and focus; clicking opens a separate page per card. Keyboard and touch must work; honor `prefers-reduced-motion`. |
| Voice-over | English, added at the very end. Every card reserves an `audio` field and a transcript slot in the template from the start. |
| Videos | Local files embedded during development. Data model supports switching each entry to a YouTube embed later. |
| Contact | Implemented as two clipped notebook notes beneath a static power line, with a robin standing on the wire. The left note holds the public email and phone plus a Copy button, and the postal address (Kibbutz Beit-Alfa, 1080200, Israel) under a “Postal address” rule; the right note holds a form that composes a `mailto:` with the typed message. The form asks only for a name and message: the sender's own mail account supplies the `From` address, so there is no redundant email field. The composed body is just the message; the mail context is enough. The form keeps a draft in `sessionStorage` for the tab session and offers a Clear button that empties the message after confirmation. The notes straighten on hover or keyboard focus; the wire does not move. The page fits between the topbar and footer without scrolling at standard desktop and mobile heights; mobile compacts the direct note into a strip and stacks the notes. The page is not on the board (`hub: false`); it is reached from the topbar and from the bottom of Collaborations. The notebook component lives in `site.css` because Collaborations renders it too; the one-screen layout stays in `contact.css`. A true one-click send would require a third-party endpoint or a backend; deferred. |
| Gallery | Deferred. The data model can accept it later, with per-photo text/audio. |
| Book | Implemented as **Birds of Israel Index**: a PDF download and a right-to-left page-turn viewer built on the ready-made pdflip engine, flipping the PDF itself from R2. |
| Holding layout | The shared title-and-photo layout (`holding: true` + `assets/css/pages/holding.css`) remains available but no card uses it: Learning Aid became a full page on 2026-12-03. The CC BY-SA weaver photograph is retained but unreferenced. About was replaced by Collaborations on 2026-12-03. |
| Learning Aid | Full page, nature family, status ready. First-person copy: a small application for the Latin names of the birds of Israel, built end to end (program and pedagogy), learned gradually at the learner's pace. The page adds a “How it works” section: Hebrew prompts with English as an aid, the read → match meanings → recognize → construct with hints → type unaided chain, no timer, saved progress, and sessions built from a search. It also says the app is built for a desktop browser. A perforated “Guest pass” ticket carries `guest` / `guest` and warns that the guest account is shared. A closing section offers a private account and links to Contact. The app CTA links to <https://regevran.github.io/birds/> and opens in a new tab. The weaver holding photograph is no longer used; the page instead carries the learning-aid mark in the header. |
| Collaborations | Replaced About on 2026-12-03 as the point of the site: cooperation leads, not biography. Neutral family, flat at the bottom centre of the hub, with the sections “I am interested in”, “I bring”, “Background” and “Contact” — plain statements, no question-form headings. “I bring” closes on the one Working-style sentence worth keeping: “I leave the team more capable than I found it.” Background links the full software CV as a secondary download; the CV is on R2 with an attachment disposition. Location is public: “Kibbutz Beit-Alfa, Israel”. The page ends with the shared contact notebook, so the natural next step is to write. The location is public but not in the lede: the full postal address (Kibbutz Beit-Alfa, 1080200, Israel) sits in the “Say hello” note in the shared contact notebook, framed as a letter address rather than a headline. |
| Navigation | The topbar holds the name (back to the hub), the static email and phone, and exactly one nav item: Contact. The board itself is the navigation. About, Work and Nature were removed from the strip, and the Contact hub card was removed too (`hub: false`), leaving nine cards. The circular pager runs over the nine board cards only; Contact is outside the loop and gets a single back link to Collaborations, so Collaborations' Next wraps to Public GitHub. |
| CV | `assets/documents/ran-regev-cv-2026.pdf`, three pages, served from R2 with `Content-Disposition: attachment`. The CV is a secondary download under Collaborations → Background, not a hub card. |
| Git | No LFS. Ignore `tags`, `*.swp`, `dist/`, Python caches. |

## Deferred items

1. A custom domain or a Cloudflare Worker hostname, if `r2.dev` rate limits ever
   become a problem. `github.io` cannot serve as an R2 custom domain.
2. YouTube channel and upload of the six video clips.
3. Book PDF readiness; where the PDF lives.
4. Learning-aid hosting strategy.
5. Gallery as a first-class card.
6. Voice-over recording and transcripts.

## Notes

- The repository was renamed from `regevran`/`personal_protfolio` to
  `personal_portfolio`.
- `design/assets/img/main_page_concept.{jpeg,svg}` is a mood reference, not a
  spec, and lives outside `assets/` so it is not published. The SVG is a
  flattened Canva export (16,844 elements, no semantic
  labels, text outlined, 15 embedded rasters) and is not usable as separable
  production artwork. The cutout and ink background were extracted from it and
  combined into `assets/general/board-background.jpg` (1600 × 900,
  cutout 380 px wide).
- The page is a poster with exactly two layers: the single composite background
  and the data on top. The earlier paper-texture layer and taped photo frame
  were removed; the tape metaphor was rejected because it read as a to-do
  sticker. The cutout is baked into the background at 380 px wide and the whole
  yin-yang group is shifted 120 px right, so the owl's eye stays on the
  yin-yang's light eye at (927.5, 285); the extra left wall gives nature more
  room.
- The nine cards are title-only (kicker + title); descriptions, statuses and
  content live in the card pages. The poster is not a grid: nature cards are
  scattered on the left in a zigzag, software cards vary their x position on the
  right, and Collaborations stays flat, centred at the bottom. Card rotations run
  to roughly ±6°, with hanging cards pivoting from their grommet. Robins are
  rotated and mirrored per card and sit on the perch branch rather than above
  it.
- The poster scales to the viewport height and fits when the resulting width
  fits; otherwise the board pans horizontally on both desktop and mobile. The
  board is the navigation; the topbar has no zone shortcuts.
- The card anchors were studied in `design/hooks.html`. Selected: **C05
  lanyard** (computer) and **N03 robin perch** (nature). On the board, compact
  versions sit above every card in each family: the lanyard V points down
  (apex at the badge clip) with the straps running up as if from the neck, and
  the perch is a small branch with the robin above the card. The other studies
  remain on the sheet for reference.
- The robin uses the book's transparent PNG
  (`assets/general/closing_on_birds_robin.png`, 359 × 356 RGBA) on the board:
  56 × 72 px above every nature card and 104 × 132 px in the enlarged N03
  study, with `object-fit: contain` and bottom alignment so the bird sits on the
  perch. The interim raster robin with the podcast microphone is no longer
  used.
- The wooden Ran Regev, Software, and Nature signs were removed: they read as
  another anchor and added mass. The title bar and tagline note carry the name
  and pitch. The tagline uses the kicker's mono uppercase style, is sized to
  its longest line with a small margin, sits left of centre above the yin-yang
  curve with the same 2% spacing from the top that Collaborations has from the
  bottom, and carries a full gold border.
- The title bar is fixed at the top: the name, email, phone, and a single
  Contact nav item. About, Work and Nature were removed from the strip once the
  board became the navigation.
- The C05 lanyard straps use the software blue and the N03 perch uses the nature
  green, matching the card family rules. The perch's earlier ochre/green/ink
  three-colour mix was collapsed to the one green. The straps are thinner and
  the V opening a little wider.
- Every board card links to its page. The card pages now use the board's
  visual language: a cream note on the sand field, Patrick Hand titles for
  nature and neutral cards, formal serif titles for software, mono kickers,
  family-coloured top edges, ledger-style lists, framed media, and the Contact
  page's notebook notes beneath a static power line.
- The topbar and footer are shared by the hub and the card pages and stay
  fixed; the content scrolls between them. The footer sentence lives in
  `site.json` (`footer`), so it is data rather than template copy. The palette,
  type, topbar and footer live in `assets/css/theme.css`; `board.css` and
  `site.css` hold only their page-specific rules.
- The book palette is the design base; Patrick Hand (OFL) is bundled for
  handwritten labels. Software titles use the formal serif instead, both on the
  board and on card pages; nature and neutral titles keep Patrick Hand.
- The rejected `bird-circuit` motif was removed from the design assets.
- Video files are excluded from git (`*.mp4`). A missing local video is a
  **hard validation error**, never a warning or placeholder. Once an entry has
  a `youtube` value, the local file is no longer required and the build uses
  the iframe. A clean checkout cannot build until the clips are uploaded and
  the data is switched.
- Real email and phone live in `content/data/site.json` (supplied 2026-11-08).
- All listings render latest-first. Undated entries go last and keep their
  source order. Photo and rescue-video capture dates are not embedded in the
  files, so those `date` fields are null until the user supplies them.
- Repositories sort by `pushed_at`, refreshed from the GitHub API by
  `fetch_repos.py` only when the explicit refresh target/workflow runs. The
  value is cached in `repos.json` when the network is unavailable.
- Missing dates are non-fatal: the build prints a warning per entry with the
  file, index, title, and field to edit. Content tests only require the field to
  exist (null allowed).
- The build is CMake-only. `cmake --workflow --preset site` configures, builds
  and tests; `cmake --workflow --preset refresh` refreshes GitHub dates first.
  The default build is offline, like the birds data pipeline. `render.sh` was
  removed.
- Deployment (2026-11-18): **R2 canonical.** Cloudflare R2 is the source of
  truth for content media: all `.jpeg`, `.mp4` and `.pdf` under `ringing/`,
  `rescues/`, `podcast/` and `documents/`. The build emits absolute `deploy.json`
  URLs and does not copy those directories into `dist/`; `dist/` is already the
  publishable tree. Content media is untracked in git, including the book PDF
  (`assets/documents/*.pdf` is ignored); the local file is the backup. `src/upload_media.py` uploads only referenced files,
  `src/check_media.py check` HEADs them, and `audit` compares the bucket with
  `dist/` (unused objects warn). Versioning is off; same key overwrites, and
  local untracked copies are the backup. R2 bucket `personal-portfolio`;
  uploads use the account S3 endpoint, never the public `r2.dev` URL. Objects
  carry the correct content type and `Cache-Control: public, max-age=604800`.
- GitHub Pages deployment (2026-11-18): `.github/workflows/pages.yml` runs on
  pushes to `main` and `workflow_dispatch`. It builds/tests with CMake, runs
  `check_media check`, uploads `dist/` as the Pages artifact and deploys it
  with `actions/deploy-pages`. Pages' source is GitHub Actions, not a
  `gh-pages` branch; `configure-pages` enables it on the first run. No R2
  credentials are stored in GitHub: media is already uploaded, and the check
  uses public URLs. The bucket inventory audit remains local.
- Cards carry a `family` (`software`, `nature`, `neutral`) that drives the
  board's top rule and colour, the anchor (`lanyard`, `perch`, `none`), and the
  card page's top edge.
- The `pelacanus_onocotalus_3.jpeg` filename typo was corrected by the user;
  the current file is `pelecanus_onocrotalus_3.jpeg`.
- The approved hub placement is stored per card in `content/cards/<slug>/card.json`
  under `board` (`x`, `y` or `bottom`, `tilt`, `anchor`, `robin` for the perch,
  and optional `id` for deep links). Validation ties the anchor to the family.
  The values mirror `design/direction-a.html`. `hub: false` keeps a card out of
  the board; Contact uses it.
- The board is the real hub as of 2026-11-09: `templates/base-board.html` +
  `templates/index.html`, `assets/css/board.css`, `assets/js/board.js`, and the
  `board-card`/`perch`/`lanyard` partials. Every board card links to its page.
  Card pages use the shared board language through `theme.css` and `site.css`.
- The **Podcast page** got its own treatment on 2026-11-10 and was unified
  with the standard card sheet on 2026-11-18. It keeps the dirty ink
  background (`assets/general/dirty-background.jpg`), but the header, summary
  and `page.md` now sit inside the same cream sheet as every other page. The
  circular podcast logo (`assets/general/closing_on_birds_circle.png`) floats
  small at the header's top right, beside the title, small enough not to make
  the header taller than its text. Each episode remains a floating card
  inside the sheet, full width, with the small robin/mic logo and long,
  uncapped text lines. The cards alternate ±4° and overlap by `-1rem`; the
  bottom padding keeps the text and platform links clear. Mobile uses ±3° and
  `-0.5rem`. Hovering or focusing a card straightens it and brings it forward.
  The promo videos are
  straight and sit at the bottom. Episode titles are not links; the small
  robin/mic logo heads a narrow right-hand rail with the Spotify, Apple
  Podcasts and Pocket Casts logo links stacked tightly below it. The title and
  date share the first line; the description follows at full width. The cards
  rotate ±3°, sit `-0.1rem` apart, use `2.2rem` bottom padding, and have an
  `11.5rem` minimum height so the rail always fits; mobile uses 2.5°, `1.2rem`,
  and `9.2rem`. The rail is absolutely positioned at the top-right, its top
  aligned with the title row, with a clear gap before the icons. The mic is a
  CSS background image rather than an `<img>`, because Chromium draws an
  opaque white box around this transparent PNG when it is an image element in
  the rotated card. The links are backed by `episodes.json` `links` data. The
  rules live in
  `assets/css/pages/podcast.css`. Per-page
  stylesheets are auto-discovered from `assets/css/pages/<slug>.css`; pages
  without one get only the shared styles. The rest of the card pages keep the
  shared first-pass design for now.
- The **Public GitHub page** (`engineering`) got its first treatment on
  2026-11-10, its artifact pass on 2026-11-11, and was unified with the
  standard card sheet on 2026-11-18: the same dirty ink background and
  software-blue accents, but now a normal cream sheet. The header lives
  inside the sheet: the official **GitHub logo**
  (`assets/icons/github.svg`) at the top left and the real GitHub QR
  (`assets/general/github-qr.svg`, generated for
  `https://github.com/regevran`) in a white quiet-zone frame at the top right.
  The kicker, formal-serif title and summary sit under them. The old portrait
  note and lanyard are gone. `page.md` is ordinary prose in the sheet; there
  are no separate intro notes. Repository cards are straight with a blue
  top edge; the last-push date is centred on the first line, and the
  right-hand rail holds a small two-line CMake build tag (`[ 20%] Building CXX
  object` / `[100%] Linking CXX executable`) above the GitHub mark (`assets/icons/github.svg`) in a cream
  circle, linking to the repository in a new tab. The mini conference badge has moved to Talks.
  The repository title keeps its own link.
  Hovering or focusing pulls the card out and enlarges it
  (`translateY(-6px) scale(1.02)`) with a blue glow instead of Podcast's
  rotation. The rules live in `assets/css/pages/engineering.css`.
- The **Standards page** (`standards`, formerly `cpp-standards`) got its
  artifact pass on 2026-11-11 and was unified with the standard card sheet on
  2026-11-18. On 2026-12-02 it became one page with two committee tabs:
  **WG21 — C++** (default) and **TC 331 — Biodiversity**. The tab choice is
  remembered in `sessionStorage` and mirrored in the hash; the old
  `/cpp-standards/` URL redirects to `/standards/`. The header carries the
  **combined badge** — blue and olive lanyard straps, a split cream tag and
  the robin on the clip — instead of the C++ logo; the C++ logo remains in the
  WG21 paper-card rail (`assets/icons/cpp-logo.svg`), above the document link
  (`assets/icons/paper.svg`). The page edge is split blue/olive. The TC 331
  panel is prose plus a ledger of the four working groups; its copy and the
  WG titles are a first draft. No ISO logo. The rules live in
  `assets/css/pages/standards.css`.
- **Book page (2026-11-18).** The card is **Birds of Israel Index**. It uses the
  standard cream sheet and dirty field, with the open-book icon as the page
  artifact. The PDF (`assets/documents/birds-of-israel-index.pdf`) is R2-only and
  untracked; the local copy is a backup. The page-turn preview flips the actual
  PDF with the ready-made **pdflip 0.1.0** (BSD-3, pdf.js, vendored under
  `assets/vendor/pdflip/`), not custom mechanics: `direction: "rtl"`,
  `flipStyle: "cover"`, `pageMode: "auto"`, and `pdfjs.disableRange: true`. No
  page images and no render step. The controls are Next on the left with a left
  arrow, Previous on the right with a right arrow, a **Go to** number input
  between them, and the page counter below. The counter and the Go input use
  the book's printed page numbers, 1–87: printed page N is PDF page N+6, so Go
  to 72 opens PDF pages 78–79. The cover, front matter, blank leaves and back
  cover are labelled rather than numbered. The intro is a two-column note:
  **565 species in 84 families** on the left with the download button aligned
  to the bottom of the column, three short paragraphs on the right, with bold
  facts, italic language names, and one full-line ochre highlighter on “unpacks
  the Latin.” The classes are generic (`note-intro`, `note-intro-figure`,
  `note-intro-copy`, `note-intro-kicker`) and live in `site.css`; `book.css`
  only places the download and the viewer. The old “A learning aid, not a
  field guide” sentence was removed. The PDF is uploaded with
  `Content-Disposition: attachment` so the cross-origin download button
  downloads rather than opening the browser's PDF viewer. The R2 bucket CORS
  policy allows `https://regevran.github.io` and `http://localhost:8000` with
  `GET`/`HEAD`; with range loading disabled that simple policy is enough.
- **Prose pages use the split note intro (2026-11-18).** Public GitHub,
  Standards, Talks, Ringing, Rescues and Podcast now share the book's
  generic `.note-intro` composition and received a voice-preserving language
  and emphasis pass. The left column carries a line from the page; the copy
  uses restrained bold, italic names and at most one ochre highlight. Shared
  `theme.css`, `site.css` and `board.css` links now carry content hashes too,
  so the new shared styles cannot be served stale. No new block type or
  per-page intro CSS was needed.
- Markdown links and images use **site-root-relative** paths (`assets/...`).
  `markdown_to_html()` rewrites relative `href`/`src` values with the page
  root (`../` on card pages), so `assets/documents/birds-of-israel-index.pdf`
  works both from the source file and from a card page. Absolute URLs,
  anchors, query-only links and paths already starting with `/` or `../` are
  left alone. This applies to card prose and to every `description_src`
  dataset (papers, talks, episodes, repos).
- **Card summary and meta description moved to Markdown on 2026-11-17.**
  Every card directory now requires `summary.md` and `description.md`.
  `summary.md` is rendered as Markdown for the visible lede;
  `description.md` is flattened to plain text for `<meta name="description">`.
  There are no JSON fallbacks: a missing or empty file is a validation and
  build error. This removes the duplicated `summary`/`description` fields
  from `card.json` and makes the card text discoverable alongside `page.md`.
- **External links open in a new tab** (2026-11-11): http(s) links in rendered
  Markdown, and the paper, repository and talk data links, get
  `target="_blank" rel="noopener"`. Internal navigation (hub cards, back link,
  pager) stays in the same tab. This keeps the title and the icon consistent
  within a card; forcing new tabs for internal pages would break the normal
  browsing flow.
- Repository cards became **accordion cards** on 2026-11-11: the description is
  clamped to a preview (`max-height: 7.5rem`) with a soft bottom fade, and a
  `More…` pill expands the card to its full height (`Less…` collapses it).
  Only one repository is open at a time; opening another closes the previous
  one. `site.js` adds `.has-more` only when the text overflows, so short
  descriptions get no toggle, and a `<noscript>` rule disables the clamp when
  JavaScript is off. The toggle uses `aria-expanded`/`aria-controls`. The
  expansion is animated: `site.js` seeds the start and end pixel heights,
  toggles `is-open`, and clears the inline values after the 240 ms
  `max-height` transition. `prefers-reduced-motion` removes the transition,
  and the JS reads the resulting zero duration so it still completes. The
  grid reset (`grid-template-areas: none`, `grid-area: auto` on
  `.item-desc`) prevents the shared two-column `site.css` areas from leaking
  into the engineering cards.
- Repository descriptions moved out of `repos.json` into
  `content/data/repos/<name>.md` on 2026-11-11, referenced by
  `description_src`. This keeps the card one-liner from being the whole story
  and lets each repository carry Markdown subheadings, lists, links and inline
  code without touching the build. The first paragraph doubles as the scan
  line. `.item-desc` styles this body and caps it at a readable `72ch`.
  Validation now requires every repository to have an inline `description` or
  a `description_src`, and still rejects using both.
- The hub's software notes became portrait notes on 2026-11-10: narrower and
  taller than the nature notes, with the narrow lanyard clip on the top edge,
  no punched-hole circle, a per-page artifact mark above the kicker and
  title, and the group aligned to the top of the card. Public GitHub uses the
  GitHub logo (`assets/icons/github.svg`); Standards uses the official
  C++ logo (`assets/icons/cpp-logo.svg`) and the full
  `ISO/IEC JTC1/SC22/WG21` kicker; Talks uses the conference-badge name tag
  (`assets/icons/conference-badge-mark.svg`). Nature and neutral
  notes keep the landscape note treatment.
- The **software page artifact system** was agreed on 2026-11-11. On the hub,
  the shared container stays the portrait cream note, lanyard, software-blue
  edge and formal serif; the card-page headers were later unified with the
  standard sheet. The conference badge becomes the **Talks** identity (speaker
  badge). **Public GitHub** gets the official GitHub logo; the CMake reference
  is only a small build tag in the repository-card rail, not a page or hub
  artifact. **Standards** (then `C++ & Standards`) originally took the
  official C++ logo; from 2026-12-02 it uses the combined badge on the page
  header and the compact badge on the hub card, and the C++ logo remains in
  the WG21 paper-card rail. The hexagon C++ logo is a trademark of the
  Standard C++ Foundation, but the Foundation's terms permit the unaltered
  logo alongside materials about standardized C++ and working drafts,
  provided it does not imply endorsement; we use the official SVG unchanged.
  No ISO logo. The hub cards keep the container and swap only the top mark;
  page headers follow the same artifact. Public GitHub is committed;
  Standards is implemented; Talks is implemented and awaiting review.
- **Talks became embedded video boxes** on 2026-11-11. The title-and-link list
  was replaced with boxes: the badge name-tag stamp at the top left, copy
  (date, serif title, description) on the left, an icon row underneath, and a
  16:9 YouTube video on the right. `talks.json` gained optional `youtube` and
  `slides` fields; the slides for the ScyllaDB talk moved into the recording's
  box, as did the P3817 Core C++ deck. The player is a click-to-play thumbnail
  facade, so the page stays light; over HTTP(S) the click swaps in an
  autoplaying iframe, while `file://` opens the watch page because YouTube
  rejects a player without an HTTP referrer. The icon row uses the YouTube
  mark and a document mark, not the `Open origin` text; `url` is the fallback
  origin icon when a talk has neither.
- **Software page headers were unified with the standard card sheet** on
  2026-11-18. Public GitHub, Standards and Talks now use the same cream
  sheet, title, summary and `page.md` flow as the other pages; their page
  artifacts (GitHub logo with QR, C++ logo, conference badge) sit at the
  header's top right, beside the title. On Public GitHub the GitHub logo sits
  above the QR in the right rail. The old portrait header notes, note lanyards
  and separate intro notes are gone. The **hub** software notes remain
  portrait with their lanyards; only the card pages changed.
- **All card-page artifacts now sit at the header's top right** (2026-11-18).
  The four outliers were fixed: Public GitHub, Standards, Talks and
  Birds of Israel Index. The mark is absolutely positioned at `top: 0;
  right: 0`, and the header reserves space with `padding-right` so the title
  and lede never run beneath it. The nature and neutral pages already used
  this alignment.
- The **Ringing page** (`ringing`) got its field-sheet treatment on
  2026-11-15 and was folded back into the standard card sheet on 2026-11-18.
  It keeps the dirty ink field and nature-green accent. A **narrow, tall,
  open silver** leg ring (`assets/icons/bird-ring.svg`) is the page artifact
  at the header's top right, mimicking a real ringing band with its seam open.
  `page.md` is ordinary prose inside the same sheet, matching Rescues; the old
  separate header note and intro-note cards are gone. The page robin was
  removed for now; page robins return only with the all-pages pass.
- **Ringing photos are species decks** (since 2026-11-15), two per row since
  2026-11-18. Each deck fills one grid column: a static cream base sits
  directly under the closed photo at the same width and carries its name,
  photo count, visit date and one shared note; a trailing odd deck centers
  under the row. This keeps the page width aligned with the other card pages
  and aligns `page.md` with the decks. Decks in a row share the row height, so
  the shorter base stretches with cream to meet the taller one. The photograph
  is much larger than the note column; there are no per-photo captions. The
  photos are a closed hand of cards above the base:
  the selected card is moved to the front of the deck and held upright, with
  the rest stacked behind it in one clean direction (not peeking out on both
  sides), their bottoms tucked behind the base. Selecting another card moves
  it to the front. Hover or keyboard focus fans the deck open **to one
  side** from a common bottom pivot; it is not a symmetric fan. The left
  column fans left, the right column and the centered last deck fan right.
  Losing hover closes it. Pressing a fanned card presents it; pressing the
  presented card advances to the next photo and wraps, matching the Rescues
  stills. One-photo decks are a single card and two-photo decks a shallow
  one-way fan. The rules live in `assets/css/pages/ringing.css`, the state and
  interaction in `assets/js/site.js`, and the fan step is responsive
  (`--fan-step` with `--i` per card) so the one-way fan still fits a phone.
  The shared perch partial now takes a `{{ROOT}}` so it works on card pages as
  well as the hub.
- **Focus rings are keyboard-only** on the photo controls (2026-11-18).
  `pointerdown` adds `html.using-pointer`; `keydown` removes it; CSS suppresses
  outlines in pointer mode. This stops a pointer click from leaving the global
  dashed-ochre ring on a photo. Keyboard focus remains visible: deck and rescue
  photo buttons use a solid gold outline instead of the dashed global style.
- **Species notes are Markdown from the start.** `content/data/species.json`
  holds `id`, `collections`, `name` and `note_src`; the note text lives in
  `content/data/species/<id>.md`. Photos carry a `species` id and the photos
  block groups by `"species"`. This follows the new working rule that all
  prose lives in Markdown files, not inline JSON, even before it grows.
- The content model was revised on 2026-11-09: `content/data/cards.json` was
  removed; each card is now a directory with `card.json` + prose. Datasets
  gained stable ids and collection tags. The podcast card's promo-video block
  now sits last, at the bottom of the page, by order in the `blocks` array.
- **Birding & Ringing was split** into two cards on 2026-11-09. `birding` is a
  placeholder for photographs and field stories (order 4, status
  `placeholder`, prose only); `ringing` owns the existing ringing photographs
  (order 5, `"collections": ["ringing"]`). The board shows both with the robin
  perch.
- **Birding was removed from the hub on 2026-11-17.** The card and its
  placeholder page were deleted; photographs and field stories are deferred to
  phase 2, if they happen. The other nature cards were renumbered to close the
  gap.
- **Nature cards gained their own marks on 2026-11-17**, mirroring the
  software notes' per-card artifacts. The robin/perch stays above the card;
  the mark sits beside the kicker and title: bird ring (Ringing), podcast logo
  (Podcast), released bird (Rescues), open book (Birds of Israel Index), and bird-name
  cards (Learning Aid).
- **Rescues got per-rescue Markdown stories, selected posters and stills on
  2026-11-17.** `videos.json` accepts `description_src` (stories in
  `content/data/rescues/`), `poster`, and optional `photos`. Each rescue now
  has six images: five in the stills stack and one separate poster. The
  pelican and kestrel use supplied photographs plus extracted frames; the
  other four clips contribute six extracted frames each. The page moved from a
  video grid to one full-width row per rescue, split evenly into stills | text
  | video. The
  stills are a pile of cream-bordered prints: the presented one is full size,
  the others peek out behind it as edges. Pressing the presented print
  advances to the next with a wrap; pressing a peeking print presents it.
  There is no ringing fan or hover opening. The per-row rescue icon and the
  page-header artifact make every row identifiable.
