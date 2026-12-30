# Design brief — the field-notebook portfolio

Date: 2026-11-08. Last reviewed: 2026-12-10.

The mobile-first hub is the site entry; every card links to a page. All ten card
pages are designed, nine of them linked from the hub. Open work lives in
[`../TODO.md`](../TODO.md).

## Direction

A **dirty field notebook collage**: one dirty ink image as the whole page,
with the data placed on top. Nothing else — no separate page texture, no taped
photo frame, no tape. The pages are notes from the field, not a grid.

The card page is the **opened note**: a cream sheet on the same sand field,
with the hub's kicker, title, family colour and fixed topbar/footer.

**Constraints.** Static HTML/CSS with no runtime network; English; book palette
and type; one bundled OFL font; motion stays light, with a reduced-motion
fallback. The hub was the first surface; card pages reuse its palette and
type.

## Palette

| Token | Hex | Use |
|---|---|---|
| Sand | `#EFDFC0` | page field |
| Cream | `#FFF9EC` | paper notes |
| Ink | `#2F2714` | text, line art, dark halves |
| Ochre | `#7A4E12` | rules, links, signs |
| Gold | `#ECB652` | cover circle, highlights |
| Wood | `#C98B45` / `#E7C487` | wooden signs |
| Software | `#3E6B89` | muted teal from the cover strip |
| Nature | `#9A9A5B` | muted olive from the cover strip |
| Nature dark | `#5F6232` | nature rules and accents |

## Typography

- Kickers, metadata and navigation: `Noto Sans Mono`.
- Prose: `Noto Serif`.
- Display headings, note labels and nature/neutral card titles: Quintessential
  (bundled, OFL) — a calligraphic serif; warm and playful without reading as
  handwriting. Software titles use the formal serif.
- Fallbacks: `ui-monospace`, Palatino/Georgia for the display face, Georgia for
  prose.

## Source artwork

The Canva SVG is a flattened export, not separable artwork, but it contained
the pieces used here:

- `assets/general/board-background.jpg` — the old **1600 × 900 poster
  background**: the dirty ink yin-yang with the sharp Ran + owl cutout baked in
  at 380 px wide. The mobile-first hub no longer uses it; it remains the
  original board study's backdrop.
- `assets/general/closing_on_birds_robin.png` — the transparent European
  robin (359 × 356 RGBA), used on the board and the N03 study.
- `design/assets/img/ran-otus.png`, `design/assets/textures/ink-yinyang.jpg` —
  the cutout and ink source.
- `design/assets/textures/field-background.jpg` and `paper-dirty.jpg` — earlier
  alternatives, retained but no longer used.
- `design/assets/img/robin.png` and `robin-logo.png` — reference only; the
  first has the podcast microphone baked in.

The earlier `bird-circuit` motif was rejected and removed.

## Board (superseded 2026-12-10)

The original hub is a **16:9 poster**, not a scrolling document. It is kept
here as the design record; the mobile-first hub below replaces it.

1. `board-background.jpg` — the dirty ink field with the cutout.
2. The data on top: a tagline note and nine title-only cards placed around the
   portrait.

**Spatial grammar.** Nature is scattered on the left in a zigzag (Ringing,
Rescues, Podcast, Birds of Israel Index, Learning Aid); software is on the
right with varied x positions (Public GitHub, Standards, Talks); the single
neutral card (Collaborations) is flat, centred at the bottom under the
portrait, and deliberately the largest card on the board (`36cqh` wide).
Hanging cards rotate up to roughly ±6° and pivot from their grommet; the rest
of the board does not move. Cards are title-only: kicker plus title.

**Anchors.** Tape was rejected because it read as a to-do sticker. Ten studies
are in `design/hooks.html`; the selected pair is **N03 robin perch** for nature
and **C05 lanyard** for software. On the board the lanyard V is compact and
points down (apex at the badge clip); the perch is a small branch with the
robin above the card. The robin is 56 × 72 px on the board (`object-fit:
contain`, bottom-aligned), rotated and mirrored per card.

**Family marks.** Software notes are portrait cards with narrow lanyards and a
mark above the text: GitHub logo for Public GitHub, the combined badge for
Standards, the conference-badge name tag for Talks. Nature notes stay landscape
with the robin/perch and carry a mark beside the text: bird ring (Ringing),
podcast logo (Podcast), released bird (Rescues), open book (Birds of Israel
Index), bird-name cards (Learning Aid). The neutral card carries only the
grommet.

**Scaling.** The board scales with viewport height. When the width fits, the
whole poster is visible; otherwise it pans **horizontally**, never vertically.
Desktop wheel maps to horizontal pan; touch uses native swipe.

**Chrome.** The topbar is fixed: name (back to the hub), email, phone and a
single Contact link. The tagline note is mono uppercase, left of centre above
the yin-yang curve, with a full gold border and 2% top spacing matching the
bottom row's 2% bottom spacing.

**Files.** `design/index.html` (chooser), `design/direction-a.html` (board),
`design/hooks.html` (anchor studies), `design/assets/`.

## Hub — mobile-first (built 2026-12-10)

The 16:9 board above is superseded. The hub is study **B** from
`design/hub-options/`, built in `templates/index.html`, `assets/css/board.css`
and `assets/js/board.js`:

1. Portrait first, then the **Work with me** invitation — the headline and the
   Collaborations button. The answer to “what do you want from me?” comes
   before the project lists; the scope paragraph lives at the top of the
   Collaborations page.
2. A visible **Tech/Nature** switch at every width shows one family at a time,
   centred under the hero. The two interests are always named on screen, so
   nothing depends on guessing which part of the photo is clickable. The switch
   is a tablist with arrow-key support; without JavaScript both families are
   shown.
3. The **conference badge** (Tech) and **robin on a perch** (Nature) are the
   family marks. No arrows on the portrait, the family heads or the work card.
4. Portrait: `assets/ringing/otus_scops_1.jpeg` (R2), unadorned. No vintage
   Macintosh and no device illustration or overlay — the photograph stays
   simple. Tech and Nature are carried by the family marks, not by props in the
   image.
5. The page sits on the dirty ink yin-yang texture
   (`assets/general/dirty-background.jpg`, no cutout) under a sand veil, so the
   field is visible without fighting the text.
6. Each family's switch label, heading and summary live in
   `content/families/<family>.md`; project rows and marks come from the cards
   in order. The old board placement fields are no longer used for layout.

## Card pages

Shared rules:

- One cream sheet on the sand field; fixed topbar and footer, with the sheet
  scrolling between them.
- Header: mono kicker, Quintessential title (formal serif on software pages),
  serif summary, and the page artifact at the top right. The sheet's top edge
  carries the family colour; a status badge is a small dashed stamp.
- Prose is serif at a readable measure. Datasets use ledger rows; videos and
  photos use framed prints. The shared contact notebook is used by Contact and
  Collaborations.
- Per-page CSS is auto-discovered from `assets/css/pages/<slug>.css`; a page
  without one gets only `theme.css` + `site.css`.

### Podcast

`assets/css/pages/podcast.css`. Dirty field and cream sheet. The circular logo
floats small at the header's top right. Episodes are cream cards with a
nature-green top edge; title and date share the first line, description follows
beside a right-hand rail with the robin/mic logo and Spotify, Apple Podcasts and
Pocket Casts links. Cards alternate a slight tilt and straighten on hover or
focus. Promo videos are straight and sit at the bottom.

### Public GitHub

`assets/css/pages/engineering.css`. Dirty field, cream sheet, software-blue
edge and formal serif. The header carries the GitHub logo and the real profile
QR. Repositories are straight cream cards: name left, last-push date centred,
description below, and a right rail with the small CMake build tag above the
GitHub mark. Long descriptions start clamped with `More…` and expand to the
full height; only one is open at a time. Hover pulls the card out slightly with
a blue glow; there is no rotation.

### Standards — WG21 and TC 331

Split on 2026-12-10 into two pages sharing `assets/css/pages/standards.css`
(via the card `style` field) and the `card-page--standards` class (via
`page_class`):

- **`/wg21/` — C++ standards.** Software-blue sheet edge, kicker `ISO · WG21`,
  official C++ logo as the header artifact, then the split note-intro and the
  paper cards with the C++ logo in each rail. Papers stay in the
  `cpp-standards` collection.
- **`/tc331/` — Biodiversity standards.** Olive sheet edge and `TC 331` kicker,
  robin as the header artifact, the split note-intro and prose with the ISO/TC
  331 link. It stays in the Tech panel — the standards work is the junction —
  while its accents are nature olive.

No ISO logo. `/standards/` and `/cpp-standards/` redirect to `/wg21/`. The old
shared summary is gone; each page has its own lede and meta description.

### Talks

`assets/css/pages/talks.css`. Cream sheet, software-blue edge, formal serif.
The header carries the full conference badge. Each talk is a straight video
box with the badge name-tag stamp, date, title and description in the copy
column and a 16:9 video on the right; the icon row holds the YouTube and slides
marks. The video is a click-to-play thumbnail; on `file://` it opens the watch
page because YouTube needs an HTTP referrer.

### Ringing

`assets/css/pages/ringing.css`. Dirty field and cream sheet; the narrow, tall
open silver leg ring is the header artifact. Species are two decks per row,
one grid column each. A deck has a static cream base carrying the name, photo
count, visit date and one shared note; the photos sit above it as a closed hand
of cards. Hover or focus fans the deck open **to one side**, away from the page
centre; pressing a fanned card presents it, and pressing the presented card
advances and wraps. A trailing odd deck centres. The page robin is deferred
until every nature page gets one.

### Rescues

`assets/css/pages/rescues.css`. One full-width row per rescue, divided into
**stills | text | video**. The rescue icon sits in the header and beside each
row title. The text column carries the title, species and Markdown story; the
stills are a pile of cream-bordered prints (presented print full size, others
peeking behind) and the video fills the right column. Five stills plus a
separate poster; the poster falls back to the first still. On mobile the
columns stack.

### Book — Birds of Israel Index

`assets/css/pages/book.css` plus the vendored pdflip 0.1.0. Cream sheet with the
open-book mark. A two-column intro carries the hand-lettered **565 species in
84 families** and the download button on the left, three short paragraphs under
a `Third edition · 2026` kicker on the right, with restrained bold, italic
names and one ochre highlight. The `.note-intro` classes live in `site.css`.
The viewer flips the actual R2 PDF right-to-left with `direction: "rtl"`,
`flipStyle: "cover"` and `pageMode: "auto"`; Next is left, Previous right, with
a Go-to input and a printed-page counter (printed page = PDF page − 6). No page
images or render step.

### Prose pages — split note intro

Public GitHub, Standards, Talks, Ringing, Rescues and Podcast use the same
generic `.note-intro`: a large hand-lettered pull quote on the left, a mono
kicker and one to three short paragraphs on the right. Bold carries facts and
contrasts, italics carry names, and at most one ochre `<mark>` per page carries
the phrase to remember.

### Learning Aid

`assets/css/pages/learn.css`. Cream sheet on the dirty field; the bird-name
mark is the header artifact. The copy explains the app, the Hebrew prompts with
English as an aid, and the learning chain: read the name and its parts, match
the parts to their meanings, recognize the name among relatives, construct it
with hints, then type it unaided. It also states no timer, saved progress,
sessions built from a search, and desktop-browser use. A perforated **Guest
pass** ticket carries the shared `guest` / `guest` credentials and the warning
that progress is visible to other guests. The primary button opens
<https://regevran.github.io/birds/> in a new tab; a closing section offers a
private account and links to Contact.

### Contact

`assets/css/pages/contact.css`, with the notebook component in `site.css`.
Two clipped notes under a static power line with the robin on the wire. The
left note holds email, phone, Copy, and the postal address under a dashed
“Postal address” rule; the right note holds the `mailto:` form. Notes straighten
on hover or focus; the wire stays still. The draft survives the tab session;
Clear confirms first. The sheet fits one screen at standard heights; on mobile
the wire shortens, the direct note becomes a strip, the address folds to one
comma-separated line, and the notes stack. The pager has a single back link to
Collaborations. `hub: false`.

### Collaborations

`assets/css/pages/collaborations.css`. The neutral card at the bottom centre,
the largest on the board. The page is an offer of cooperation with four plain
sections: “I am interested in”, “I bring”, “Background” and “Contact”. “I bring”
closes on “I leave the team more capable than I found it.” Under that list sits
a rolled cream letter with a small wax-seal mark, “From colleagues — Letters of
recommendation”, naming Roy Ohad and Yaron Dayan. On pointer devices it unrolls
on hover or keyboard focus (click pins it open); touch, narrow screens and
reduced motion show it open and static. Inside are both recommendations in
serif with hand-set signatures and mono role lines, Roy Ohad first. Background
carries the CV download; the page ends with the shared contact notebook. The
location is public in the contact note (Kibbutz Beit-Alfa, 1080200, Israel),
not in the lede.

### Holding layout

The shared title-and-photo layout (`holding: true` + `holding.css`) remains
available but no card uses it. The CC BY-SA weaver photograph is retained but
unreferenced.
