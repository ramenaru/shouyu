# Shouyu

<p align="center">
  <a href="https://blog.ramenaru.com"><img src="https://raw.githubusercontent.com/ramenaru/shouyu/main/static/images/banner.png" alt="The Shouyu theme on a personal blog"></a>
</p>

A warm, editorial Hugo theme for personal writing. Cream paper, one column of
running text, printed-paper section bands, and light and dark appearance that
remembers the reader's choice.

[Built with Hugo extended](https://gohugo.io/installation/), styled through
Hugo's own asset pipeline. No npm, no committed CSS, no build step of its own.

## Install

As a git submodule (recommended):

```bash
cd <hugo-site>
git submodule add https://github.com/ramenaru/shouyu.git themes/shouyu
```

Or clone it straight into `themes/`:

```bash
cd <hugo-site>/themes
git clone https://github.com/ramenaru/shouyu.git
```

Requires the **extended** edition of Hugo (0.153.0 or newer). The stylesheet is
compiled by Hugo's Sass pipeline.

## Configure

Everything is set in `hugo.toml` through params and menus. See the
[exampleSite configuration](https://github.com/ramenaru/shouyu/blob/main/exampleSite/hugo.toml)
for a full working example.

```toml
title = "Your Blog"

[params]
  heroTitle = "Notes from a small terminal"   # the home headline
  heroDescription = "Short pieces on tech, books, and everything between."
  tagline = "writing, mostly"                 # small line beside the wordmark
  brandJp = "ショウユ"                          # optional Japanese line under the name
  clockLabel = "Indonesia"                    # optional label before the top-bar clock
  timezone = "Asia/Jakarta"                   # IANA zone the clock is pinned to
  logo = "images/logo.png"                    # optional; defaults to images/ramen.png
  # visitorCounter = "your-abacus-key"        # opt-in live visitor count (see below)
  # barNote = "hello"                         # text in the top bar when no counter

[menu]
  [[menu.main]]
    name = "Archive"
    url = "/posts"
    weight = 1
  [[menu.main]]
    name = "Tags"
    url = "/tags"
    weight = 2
  [[menu.main]]
    name = "About"
    url = "/about"
    weight = 3
  [[menu.main]]
    name = "ramenaru.com"
    url = "https://ramenaru.com"
    weight = 4
```

The main menu accepts internal paths and absolute URLs; external links open in
a new tab and internal links take the active underline automatically.

### Appearance

Light is the default. Readers toggle to dark with the button in the top bar,
and the choice is stored in `localStorage` and reused on the next visit.
Without a stored choice, the theme follows the operating system preference.
Append `?theme=dark` or `?theme=light` to any URL to force one, and
`data-theme="light|dark"` on the `<html>` element pins it.

### Visitor counter (optional)

Unset by default, so the theme makes no third-party request on its own. Set
`params.visitorCounter` to a project key on a public
[Abacus](https://abacus.jasoncameron.dev) counter and the top bar will show a
live count once per browser session. If the service is unreachable, the plain
greeting stays.

### Code highlighting

Fenced code is highlighted with Chroma and mapped onto the theme palette. The
example configuration leaves line numbers off but supports them:

```toml
[markup.highlight]
  noClasses = false
  lineNos = true
```

### Table of contents

Off by default. Add `toc: true` to a page's front matter to render a band-led
table of contents above the body. It is built from the page's headings and
skips empty ones.

## Content

```
content/
├── posts/            # a section; `_index.md` gives the archive its title
│   └── my-post.md
├── about.md          # a normal single page
└── _index.md         # optional home body copy, shown under Recent posts
```

Post front matter:

```yaml
---
title: "Deploying a static site"
date: 2024-05-20
description: "One line shown in the list and under the title."
tags: ["tech", "linux"]
toc: true
---
```

The list, home, and tag pages show each post's date, title, description, read
time, and tags. Single posts show date, read time, tags, previous and next
posts, and the table of contents when enabled.

## Tech notes

- **Type:** Oswald for display and labels, Noto Sans for body, Noto Sans Mono
  for dates, tags, and small print. Loaded from Google Fonts.
- **Colour:** warm cream paper, charcoal ink, a periwinkle band, and a bowl-red
  accent. Both appearances are defined as CSS custom properties on `:root` and
  `html[data-theme="dark"]`.
- **Layout:** one reading column at a 1060px page width, sized for a 65 to 75
  character measure. It stays readable to 360px.
- **CSS:** `assets/scss/main.scss`, compiled by Hugo with `css.Sass`, minified
  and fingerprinted. Nothing is committed as compiled CSS.
- **JavaScript:** one small `assets/js/site.js` for the clock and the
  appearance toggle. The site is fully readable with it disabled.

## Customise

Override anything without touching the theme:

```
hugo-site/
├── layouts/          # overrides, including layouts/partials/
├── assets/
│   └── scss/         # your own stylesheet
└── static/           # images, fonts, files
```

## Change notes

### v2.0 (December 2026)

This release rebuilds the theme around a warm printed page, replacing the
earlier dark terminal look.

- New palette: cream paper, charcoal ink, periwinkle section bands, and a bowl
  red accent.
- New type: Oswald for display and labels, Noto Sans for body, Noto Sans Mono
  for dates, tags, and small print.
- Rebuilt home, archive, post, tag, and 404 layouts around one reading column.
- Dated archive rows with a fixed date column, and previous and next links on
  posts.
- Light is now the default, with a dark toggle that remembers the choice.
- Optional visitor counter, off unless a key is set.
- Table of contents is opt in per page with `toc: true`.
- Refreshed example site, showcase screenshot, and documentation.

### v1.0

- First public release. A fast, minimal Hugo theme with dark mode.

## Credits

Built by [ramenaru](https://ramenaru.com). The bundled `static/images/banner.png`
is a screenshot of the theme in use on blog.ramenaru.com.

## License

MIT. See [LICENSE](LICENSE).