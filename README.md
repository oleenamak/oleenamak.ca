# oleenamak.ca

This is a static personal website. Its text lives in Markdown files under `content/`; GitHub Actions builds the site and publishes it to GitHub Pages when changes are pushed to `main`.

## Update website copy

- `content/home.md` contains the page title, search description, and welcome text.
- `content/profile.md` contains your name and role (top of the sidebar), the tagline under them (`lede`), and the intro on the homepage.
- `content/team/<section>/_category.md` contains a section's title, description, icon, and how it shows in the sidebar with `sidebar:` — `folder` (opens to list its entries, like R&D Labs), `link` (goes to the section's page, like Writing), `soon` (greyed out with no page, like Newsletter) or `hidden` (left out, like Work, which is listed on the homepage instead).
- `content/team/<section>/<entry>.md` contains an entry's title, label, and body. Write the body in Markdown.

For example, edit `content/team/work/american-operator.md`, then commit and push to `main`. The deploy workflow turns the Markdown into the website automatically. Markdown supports paragraphs, headings, lists, links, and emphasis. Start a line with `### ` to make a collapsible section: everything under it, up to the next `### ` heading, opens and closes when the heading is clicked. To add an image, put the file in `assets/` and write `![Description](assets/file.jpg)`; wrap it as `[![Description](assets/file.jpg)](https://link)` to make it a link.

## Preview a change locally

Install the dependencies once with `npm install`, then run `npm run build`. Open `_site/index.html` in a browser to see the generated page.

Every section gets a page at `/<section>/` listing its entries, and every entry gets its own page at `/<section>/<entry>/`. The page layout is built in `scripts/build.mjs`, the cat icons are in `src/icons.svg`, and the look is in `site.css`. To preview with working links, serve the folder: `cd _site && python3 -m http.server`, then open http://localhost:8000.

## Add a locked prototype

A prototype made for one company lives in its own folder under `locked/`, for example `locked/minoan/`. Put the page in it as `index.html` (link back to the site with `../../`), plus any files it uses. Add an `_unlock.md` listing the passwords that open it:

```
---
keys:
  - minoan
---
```

Visitors type a password into "Unlock your prototype" under Prototypes and go straight to the page, which lives at `oleenamak.ca/<folder>/` (for example `oleenamak.ca/minoan/`). Capitals, spaces and punctuation don't matter. Extra passwords each get a short page that forwards to the folder. Nothing on the site links to these pages, but this repository is public, so anyone reading it on GitHub can see them.

An entry can add `category: Memo` (or `Article`, `Working thesis`, anything you like) to its top block. It shows under the date on the Writing page and at the top of the entry. Add `dek: One line about it` to set the line shown under the title on the Writing page; without it, the entry's opening words are used. Start a line with `> ` to set it as a quote, and `## ` headings make the table of contents beside a long entry.

To take an entry off the site without deleting it, add `draft: true` to its top block. Remove the line to publish it again.

## Project cards (R&D Labs)

`layout: grid` in a section's `_category.md` shows its entries as cards, like `/prototypes/`. Each card uses the entry's first image as its picture (or set `image: /assets/file.jpg` in the entry's top block), its `meta` as the one-line description, and an optional `kind: Tool` (or `Product`, anything) shown after the card's number, as in "01 — Tool".

## Project pages (R&D Labs)

Entries in a `layout: grid` section get a project page instead of an article page. It is built from the entry's own headings:

- Anything before the first `## ` (usually a screenshot or GIF) is the big picture at the top.
- `specs:` in the top block becomes the "at a glance" grid (label: value, in order).
- `## The problem` and `## What I built` sit side by side as two cards. Inside What I built, `#### How it works` gets its own block (put a diagram image there) and `#### Under the hood` becomes a labelled table from `- **Label** - text` lines.
- `## Key design decisions` becomes one card per `**Title** - text` paragraph.
- `## Results & validation` starts with stat cards from `highlights:` (label, value, compare, and `behind: true` to mark one in red), then the text and table as written.
- Any other `## ` section is shown as ordinary text.

## Outside links in the sidebar

Add `url: https://…` to a section's `_category.md` and its sidebar item opens that address in a new tab, with a small ↗. No page is made for it. Newsletter uses this for the Substack.

## Google Analytics

Put your GA4 measurement ID in the top block of `content/profile.md`, for example `analytics: G-ABC123XYZ`, and every page gets the Google tag. Remove the line to turn it off.
