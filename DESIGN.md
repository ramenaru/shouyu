---
name: Shouyu
description: A warm, editorial Hugo theme for personal writing. Printed-paper ground, one reading column, periwinkle section bands, light and dark.
colors:
  paper: "#f7f3e8"
  paper-2: "#efe9da"
  ink: "#171c24"
  ink-2: "#3b434f"
  muted: "#5d6472"
  periwinkle: "#33558e"
  bowl-red: "#a83f2b"
  band: "#2f5089"
  band-ink: "#f7f3e8"
  code: "#eae4d5"
  selection: "#c6d4ef"
  hairline: "rgba(23, 28, 36, 0.15)"
  hairline-strong: "rgba(23, 28, 36, 0.42)"
typography:
  display:
    fontFamily: "Oswald, Arial Narrow, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5.2vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "0.005em"
  headline:
    fontFamily: "Oswald, Arial Narrow, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.03em"
  title:
    fontFamily: "Oswald, Arial Narrow, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.18
    letterSpacing: "0.005em"
  body:
    fontFamily: "Noto Sans, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "17.5px"
    fontWeight: 400
    lineHeight: 1.78
  label:
    fontFamily: "Noto Sans Mono, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.02em"
  nav:
    fontFamily: "Oswald, Arial Narrow, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.06em"
rounded:
  none: "0px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "18px"
  lg: "26px"
  xl: "40px"
  xxl: "52px"
components:
  band:
    backgroundColor: "{colors.band}"
    textColor: "{colors.band-ink}"
    rounded: "{rounded.none}"
    padding: "9px 16px"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.nav}"
    padding: "0 0 4px"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "3px 10px"
  tag-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  prose-blockquote:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "16px 20px"
---

# Design System: Shouyu

## Overview

**Creative North Star: "The Printed Reading Room"**

Shouyu is a blog theme that behaves like a well-set printed page: warm paper under charcoal ink, one calm column of text, and a single structural color that opens each section. It grew from the ramenaru.com portfolio, which is the same printed world seen through a personal front page. Here the world is quieter. The frame carries the identity and the middle of the page does not perform.

The system exists to get a reader into one piece and out the other side. It refuses the blog category's defaults on purpose: no card grid, no post thumbnails, no cover images, no boxed excerpts, no magazine cover, no search box, no newsletter strip, no comments furniture. A visitor should never have to open a row to find out what it is; the archive is a dated list they can scan, and the reading column stays a reading column.

**Key Characteristics:**
- Warm cream paper and charcoal ink in light, deep blue-black paper in dark.
- One full-width periwinkle band per section, label left, a short Japanese subhead right.
- Uppercase condensed display for the frame; a workhorse sans for prose; mono for dates, tags, and small print.
- Square corners, hairline rules, no shadows anywhere.
- Dated archive rows with the date in a fixed left column.

## Colors

A restful printed palette: two neutrals carry the page, one periwinkle carries structure, one bowl red carries signal.

### Primary
- **Periwinkle** (#33558e): links, focus rings, list markers, tag separators, table heads, and the band's ground in dark. It is the one saturated color the page spends on structure.
- **Band Periwinkle** (#2f5089): the ground of every section band and the TOC header. Slightly deeper than the link periwinkle so cream text sits on it cleanly.

### Secondary
- **Bowl Red** (#a83f2b): used only to mark the active nav item, a hover state, or the 404 stamp. It is a signal, never a surface.

### Neutral
- **Paper** (#f7f3e8): the page ground in light.
- **Paper 2** (#efe9da): the top bar, the TOC body, blockquotes, and image plates.
- **Ink** (#171c24): headings, body emphasis, and the 2px structural rules.
- **Ink 2** (#3b434f): running prose and descriptions.
- **Muted** (#5d6472): dates, read time, tags, captions, and footer text.
- **Code** (#eae4d5): the code-block ground in light.
- **Selection** (#c6d4ef): text selection.
- **Hairline** (rgba(23,28,36,.15)) and **Hairline Strong** (rgba(23,28,36,.42)): row separators and control borders.

### Dark appearance
The dark theme is a swapped set of the same roles, not a second palette: paper #10151d, paper-2 #161d28, ink #ece7db, ink-2 #c2bcae, muted #98a1b0, periwinkle #8fb0e6, bowl red #e0715a, band #335382, band-ink #eaf1fb, code #0b1017, selection #2c3d5c. The band keeps its role and shifts a shade lighter so cream text still reads.

### Named Rules
**The One Band Rule.** Periwinkle structural color appears as a full-width band or a single control, never scattered as decorative accents across the page.

**The Bowl-Red Signal Rule.** Bowl red marks state (active, hover, error) and nothing else. It never fills a surface a reader has to read.

## Typography

**Display Font:** Oswald (with Arial Narrow, system-ui)
**Body Font:** Noto Sans (with system-ui, Segoe UI, Roboto)
**Mono Font:** Noto Sans Mono (with ui-monospace, SFMono-Regular, Menlo, Consolas)

**Character:** A condensed, slightly industrial display face against a neutral humanist sans and a quiet mono. The pairing reads like a printed index: loud labels, calm text, precise small print.

### Hierarchy
- **Display** (600, clamp(2.1rem, 5.2vw, 3.4rem), 1.02): the home headline and the 404 numerals. Uppercase, tight, never a paragraph.
- **Headline** (600, 1.5rem, 1): band labels and section openers, uppercase with 0.03em tracking.
- **Title** (500, 22px, 1.18): post titles in rows and the article title, Title Case. The running titles step down from uppercase so the reader's own words lead.
- **Body** (400, 17.5px, 1.78, max 68ch): running prose in Noto Sans, set for a 65 to 75 character measure.
- **Label** (400, 12.5px, 1.6, 0.02em): dates, read time, tags, captions, and the top-bar clock, in mono with tabular figures.
- **Nav** (500, 14px, 1, 0.06em): the four-item main navigation, uppercase.

### Named Rules
**The Uppercase Frame Rule.** Uppercase is the frame's voice: nav, band labels, tail labels, table heads, the 404, and the home headline. Post titles, article titles, and all running prose stay in sentence or title case.

**The Mono Small Print Rule.** Dates, read times, tags, captions, the clock, and the theme toggle are set in mono. Prose is never mono.

## Layout

A single 1060px page with 26px gutters (16px on phones), holding one reading column. Prose and article bodies cap at 68ch; homepage rows run the full page width with a fixed 150px mono date column and a fluid title column. At 820px the date column narrows to 130px; below 560px the row becomes a block and the date sits above the title, and the page gutters drop to 16px. The type stays readable down to a 360px viewport.

Spacing follows one rhythm: tight inside a row, generous between sections, and always more space above a heading than below it. Structural separations use a 2px ink rule above the nav, above the footer, and above the pager; list rows use a 1px hairline. The home shows the newest six posts, then an "all N posts" link; the archive paginates at Hugo's default ten per page with a newer / older pager and a page count.

### Named Rules
**The Fixed Date Column Rule.** In any archive or recent-posts list, the date holds a fixed mono column on the left on desktop and moves above the title on phones. It never floats to the right or disappears.

**The Reading-Measure Rule.** Prose never exceeds 68ch, whatever the viewport.

## Elevation & Depth

Flat by default and flat at rest. There are no shadows in this system. Depth is expressed with the ink rule (a 2px line that closes the masthead and opens the footer), the full-width periwinkle band, and the tonal step between paper and paper-2. Interactive state changes color and border, never elevation.

### Named Rules
**The Flat Page Rule.** No box-shadow anywhere. If an element needs to separate from the page, it gets a hairline, a tonal ground, or a band, not a shadow.

## Shapes

Square corners throughout: every box, panel, code block, and control has a 0 radius. The form language is the rule and the rectangle. Structural rules are 2px solid ink; dividers are 1px hairlines; the band is a plain rectangle with no rounding. Pills, chips with rounded ends, and card radii do not exist here.

### Named Rules
**The Square Corner Rule.** Radius is 0 on every surface. A rounded corner is a foreign object.

## Components

### Buttons
- **Shape:** square (0 radius), 1px hairline border.
- **Primary:** the theme toggle, transparent ground, ink-2 mono text, 3px by 10px padding. It is the only button in the theme.
- **Hover / Focus:** border shifts to periwinkle and text to ink; focus draws a 2px periwinkle outline with a 3px offset.

### Chips (tags)
- **Style:** tags are not pills. They are a mono slash-list: `tech / linux / deployment`, the separators in periwinkle, the words in muted.
- **State:** hover underlines in periwinkle. There is no selected state; a tag is a link, not a filter control.

### Band (signature container)
- **Corner Style:** square.
- **Background:** band periwinkle with cream text.
- **Border:** none; it is the separator.
- **Internal Padding:** 9px by 16px, label left, Japanese subhead right.

### Navigation
- **Style:** uppercase Oswald at 14px with 0.06em tracking, four items (Archive, Tags, About, the external main site), muted at rest.
- **Default / Hover / Active:** hover darkens text and draws a hairline underline; the active page gets a 2px bowl-red underline and ink text.
- **Mobile:** wraps to a second line; the type drops to 13px. There is no hamburger.

### Post row
- **Corner Style:** none; separated by a top hairline.
- **Background:** paper.
- **Border:** 1px hairline between rows.
- **Internal Padding:** 18px vertical, 150px date column plus fluid title column on desktop.

### Article and TOC
The article title uses the display face in Title Case, followed by a mono meta line (date / read time), an optional description, an optional band-led table of contents, then the prose column. Prose sets h2 and h3 in Oswald, links in periwinkle underlined at 1px with a 3px offset, blockquotes on paper-2 with a full 1px border, and inline code as a tinted bordered chip. Chroma token colors map onto muted, periwinkle, bowl red, and ink.

### Pagination and footer
The pager is a mono row between two 2px ink rules: newer on the left, page count centered, older on the right. The footer repeats the 2px rule and sets copyright, configured links, and RSS in mono.

## Do's and Don'ts

### Do:
- **Do** open every section with the periwinkle band: uppercase label left, a short Japanese subhead right.
- **Do** keep one reading column at a 68ch measure inside a 1060px page.
- **Do** set the frame in uppercase Oswald and running titles in Title Case.
- **Do** keep dates, tags, read time, and captions in Noto Sans Mono with tabular figures.
- **Do** keep the two 2px ink structural rules (above the nav, above the footer) and the 1px hairlines between rows.
- **Do** use bowl red only for active, hover, and error states.
- **Do** rewrite image captions and figure text in mono, and respect `prefers-reduced-motion`.

### Don't:
- **Don't** add card grids, post thumbnails, cover images, or boxed excerpts. The archive is a dated list.
- **Don't** use arrow glyphs (↗ → ← ↑) anywhere in visible copy or navigation.
- **Don't** use em or en dashes in visible copy; write the words out or recast the sentence.
- **Don't** add shadows, rounded corners, pills, or gradients; the system is flat and square.
- **Don't** set body copy in uppercase or in mono.
- **Don't** invent metrics, subscriber counts, comments, search, or a newsletter. The theme ships none, and the copy must not imply them.
- **Don't** turn the periwinkle into scattered accent chips; it belongs to full-width bands and single controls.