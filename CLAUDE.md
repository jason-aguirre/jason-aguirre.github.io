# Notes for AI assistants editing this site

This is Jason Aguirre's personal academic website. Jason is an aquatic ecologist and PhD student at the University of Pittsburgh.

## How the site works
- It's a static multipage site: plain HTML pages, one shared stylesheet (`assets/site.css`) and one shared script (`assets/site.js`). There's no build step and no framework. Keep it that way unless Jason asks otherwise.
- It's hosted on GitHub Pages from the `main` branch root. Pushing to `main` publishes the site within a minute or two.
- Pages: `index.html` (home), `current-projects.html`, `publications.html`, `teaching.html`, `about.html`, `near.html` (linked from About and Current Projects, not in the menu), `portfolio.html`, `contact.html` and `404.html`.
- The menu switches to a full-screen version below 980px wide. If you add menu links, check that the desktop menu still fits on one line.
- Photos live in `images/` and videos in `videos/`. `README.md` lists which file goes where.

## Shared parts are repeated on every page
- The `<head>`, the site header (`.site-header` with the menu) and the footer (`.site-footer`) appear in full on every page. When you change one, change it on **all** pages.
- To add a page: copy the closest existing page, change its `<title>`, description and content, add it to the menu and footer on every page, and set `aria-current="page"` on its own menu link.
- `404.html` uses paths that start with `/` (like `/assets/site.css`) because GitHub Pages serves it at any broken address. Keep those.

## Page building blocks
- **Header (`.hero`)**: a photo in `.hero-media`, a `.hero-shade` overlay and `.hero-content` with the `h1`. The home page adds `.hero-home` and an animated map (`.hero-net`) traced from Jason's study-area map: the Urban Stream Team's streams (classes `s1` to `s3` by stream order), USGS gage sites (`.gage`) and the Allegheny, Monongahela and Ohio (`.river-in`, `.river-out`). Don't edit its paths; its look and timing are in `site.css` under `.hero-net`, and its caption is `.hero-map-note` in `index.html`. `assets/stream-network.svg` is a still copy used as a background on dark bands.
- **Header without a photo**: give `.hero-media` a `data-optional` attribute and no `data-fallback`. Until the photo exists, the header shows the dark band with the river graphic. `.hero-short` makes a header shorter.
- **Background video**: inside `.hero-media`, add a `<video class="hero-video" muted loop playsinline preload="none" aria-hidden="true">` with `<source>` tags (local `.mov` files first, with no `type` so browsers test them), plus a `<button class="video-toggle" type="button" hidden>Pause video</button>` inside `.hero`. Copy the pattern from `near.html`. The photo in `.hero-media` stays as the still image.
- **Sections**: `section.section > .wrap`. Layout helpers: `.split` (text and photo side by side), `.split-flip`, `.columns`, `.band` (dark band with the river graphic), `.statement` (large text).
- **Repeating items**: portfolio project = copy one `article.project`; paper = copy one `article.pub` (newest first); talk or award = an `li` in `.dated`, newest first; education or research path = an `li` in `.timeline`, newest first; outreach, roles and organizations = an `li` in `.rows`; courses = an `li` in `.course-list`; skills = an `li` in `.skills` or `.ticks`; home page links = an `a.panel` in `.panels` (the grid is laid out for six).
- **Testimonials**: `#testimonials` on `teaching.html`. Current quotes are word for word from Jason's anonymous OMET teaching surveys; keep any new ones verbatim (trimming whole sentences is fine) and don't alter the survey summary numbers without the reports. Name a person only if Jason says he has permission.
- **YouTube videos**: `.video-embed` with `data-youtube="VIDEO_ID"` shows a still and loads YouTube's privacy-enhanced player only when someone presses play. Copy the pattern from `portfolio.html`.
- **Call to action**: every page except Contact and Home ends with the "Want to collaborate?" `.band`.

## Motion
- `data-split` on a heading makes its words rise in. `data-hero-fade` fades header text in. `data-reveal` fades content in on scroll, and `data-reveal="rise"` reveals a photo from the bottom up. `style="--d:1"` (2, 3…) staggers the timing.
- All motion switches off for visitors with reduced motion, and content stays visible if the script fails. Keep both behaviors.

## Design rules
- Colors and fonts are CSS variables in `:root`, with dark-mode values in the `prefers-color-scheme: dark` block. Don't hard-code colors. New colors need both a light and a dark value.
- Fonts: Literata (serif) for headings and body text, Atkinson Hyperlegible (sans) for the menu, buttons and small labels.
- Keep the restrained, editorial look: rules and whitespace, not shadows or rounded cards.

## Images and videos
- Each `<img>` sits inside an element with `data-file`. Most have `data-fallback` pointing to the old Wix copy (the Portfolio still falls back to YouTube's thumbnail). Photos marked `data-optional` disappear, and their section goes full width, until the file is added. Videos also list Wix copies as extra `<source>` tags. Keep these until Jason confirms his own files are uploaded and the Wix site is gone, then remove them.
- Always write alt text that describes the photo. Header and panel background photos are decorative and use `alt=""`.
- Keep videos short and small (under about 10 MB).

## Visitor stats
- GoatCounter is set by `GOATCOUNTER_CODE` at the top of `assets/site.js`. Empty means off.

## Facts to keep consistent
- The Urban Stream Team's six streams: Nine Mile Run, Lowries Run, Streets Run, Saw Mill Run, Girty's Run and Tom's Run.

## Writing
- First person, plain language, sentence case.
- Never invent facts such as publications, dates, roles, awards or links. If something is missing, ask Jason or leave an HTML comment marking the gap.

## Before finishing a change
- One `h1` per page, then `h2` and `h3` in order.
- Check pages at a phone width (about 390px) and a desktop width, in light and dark mode, with and without reduced motion.
