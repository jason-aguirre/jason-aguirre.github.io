# Notes for AI assistants editing this site

This is Jason Aguirre's personal academic website. Jason is an aquatic ecologist and PhD student at the University of Pittsburgh.

## How the site works
- It's a static site: everything lives in `index.html` (HTML, CSS in the `<style>` block, a small script at the end). There's no build step and no framework. Keep it that way unless Jason asks otherwise.
- It's hosted on GitHub Pages from the `main` branch root. Pushing to `main` publishes the site within a minute or two.
- Photos live in `images/`. `README.md` lists which file goes where.

## Page structure
- The sections in order are: hero (`#top`), `#research`, `#about`, `#experience`, `#outreach`, `#portfolio` and `#contact`.
- The links in `.nav-links` must match the section ids. Update the nav whenever you add, remove or rename a section.
- New sections should copy an existing one: `section.section > .section-inner > h2.section-title + .section-body`.
- Repeating items:
  - Portfolio project: copy one `article.project` block.
  - Education entry: add an `li` to `.timeline`, newest first.
  - Outreach item: add an `li` to `.involvement`.
  - Skills: add an `li` to a list in `.skills`.

## Design rules
- Colors and fonts are CSS variables in `:root`, with dark-mode values in the `prefers-color-scheme: dark` block. Don't hard-code colors. Any new color needs both a light and a dark value.
- Fonts: Literata (serif) for headings and body text, and Atkinson Hyperlegible (sans) for the nav, buttons and small labels.
- The stream-network SVG in the hero is generated and decorative. Don't edit its paths.
- Keep the layout restrained: rules and whitespace, not cards or shadows.

## Images
- Each `<img>` sits inside an element with a `data-file` attribute, and most also have a `data-fallback` pointing to the old Wix copy. Keep `data-fallback` until Jason confirms the local file is in place and the Wix site is gone, then remove it.
- Always write alt text that describes the photo. Purely decorative images use `alt=""`.

## Writing
- First person, plain language, sentence case.
- Never invent facts such as publications, dates, roles, awards or links. If something is missing, ask Jason or leave an HTML comment marking the gap.

## Before finishing a change
- Keep the heading order: one `h1`, an `h2` per section, then `h3` and `h4` inside.
- Keep visible keyboard focus and the reduced-motion rules.
- Check the page at a phone width (about 390px) and a desktop width, in light and dark mode.
