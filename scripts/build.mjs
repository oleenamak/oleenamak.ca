import { createHash } from 'node:crypto';
import { readdir, readFile, mkdir, rm, copyFile, writeFile, cp } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const root = process.cwd();
const output = path.join(root, '_site');
const allowedIcons = new Set(['work', 'side-bets', 'training', 'writing', 'founder']);
// How a section shows in the sidebar: "folder" opens to list its entries, "link" goes to the
// section's own page, "soon" is shown greyed out with no page yet, "hidden" stays out of it.
const sidebarModes = new Set(['folder', 'link', 'soon', 'hidden']);
const site = 'https://oleenamak.ca';

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

async function readMarkdown(file) {
  const source = await readFile(file, 'utf8');
  const parsed = matter(source);
  return { data: parsed.data, body: parsed.content.trim() };
}

async function markdownFiles(directory) {
  return (await readdir(directory, { withFileTypes: true }))
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => path.join(directory, entry.name));
}

function sortedByOrder(items) {
  return items.sort((a, b) => Number(a.data.order ?? 0) - Number(b.data.order ?? 0));
}

function slugify(text) {
  return String(text).toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
}

function plainText(html) {
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
}

// A "### Heading" in an entry starts a collapsible section that runs until the next
// heading of that level, a horizontal rule, or the end of the entry.
function collapsibleSections(html) {
  const parts = html.split(/(<h3>[\s\S]*?<\/h3>)/);
  let out = parts[0];
  for (let i = 1; i < parts.length; i += 2) {
    const title = parts[i].replace(/^<h3>|<\/h3>$/g, '');
    const rest = parts[i + 1] ?? '';
    const cut = rest.search(/<hr\s*\/?>|<h2[\s>]/);
    const body = cut === -1 ? rest : rest.slice(0, cut);
    const after = cut === -1 ? '' : rest.slice(cut);
    out += `<details class="toggle"><summary>${title}</summary><div class="toggle-body">${body.trim()}</div></details>${after}`;
  }
  return out;
}

// Pages live in folders now, so files written as "assets/x.jpg" are served from the site root.
function rootPaths(html) {
  return html.replace(/(src|href)="(?!https?:|\/|#|mailto:|data:)([^"]+)"/g, '$1="/$2"');
}

// Clickable images: wrap markdown images so they open full size in the lightbox.
function lightboxImages(html) {
  return html.replace(/(<a [^>]*>)?<img([^>]*)src="([^"]*)"([^>]*)>(<\/a>)?/g, (m, open, pre, src, post, close) => {
    if (open) return m;
    return `<a href="${src}" data-full="${src}" target="_blank" rel="noopener"><img${pre}src="${src}"${post}></a>`;
  });
}

// "## Heading" gets an id so the contents list beside the entry can link to it.
function headingIds(html) {
  const used = new Set();
  const headings = [];
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    let id = slugify(inner);
    while (used.has(id)) id += '-2';
    used.add(id);
    headings.push({ id, text: plainText(inner) });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, headings };
}

// "category: Memo" in an entry's top block labels it on the Writing page and the entry itself.
function categoryLabel(entry) {
  return entry.data.category ? String(entry.data.category).trim() : '';
}

// The line under each title on a section page: "dek:" if the entry sets one, else its opening words.
function dek(entry) {
  if (entry.data.dek) return String(entry.data.dek);
  const first = (entry.html.match(/<(p|blockquote)>([\s\S]*?)<\/\1>/) || [])[2] || '';
  const text = plainText(first);
  return text.length > 200 ? `${text.slice(0, 197).replace(/\s+\S*$/, '')}…` : text;
}

function entryUrl(section, entry) { return `/${section.slug}/${entry.slug}/`; }
function sectionUrl(section) { return `/${section.slug}/`; }

// ---- Load content ----
const home = await readMarkdown(path.join(root, 'content/home.md'));
const profile = await readMarkdown(path.join(root, 'content/profile.md'));
const icons = await readFile(path.join(root, 'src/icons.svg'), 'utf8');
const teamDirectory = path.join(root, 'content/team');
const sections = [];

for (const folder of (await readdir(teamDirectory, { withFileTypes: true })).filter((entry) => entry.isDirectory())) {
  const slug = folder.name;
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid section folder name: ${slug}`);
  const directory = path.join(teamDirectory, slug);
  const dataFile = path.join(directory, '_category.md');
  const section = await readMarkdown(dataFile);
  if (!allowedIcons.has(section.data.icon)) throw new Error(`Unknown icon in ${dataFile}`);
  const sidebar = section.data.sidebar ?? 'link';
  if (!sidebarModes.has(sidebar)) throw new Error(`Unknown sidebar value in ${dataFile}`);
  const entries = sortedByOrder(await Promise.all((await markdownFiles(directory))
    .filter((file) => path.basename(file) !== '_category.md')
    .map(async (file) => ({ file, slug: path.basename(file, '.md'), ...await readMarkdown(file) }))))
    // "draft: true" in an entry's top block keeps it off the site.
    .filter((entry) => entry.data.draft !== true);
  for (const entry of entries) {
    if (!/^[a-z0-9-]+$/.test(entry.slug)) throw new Error(`Invalid entry filename: ${entry.file}`);
    if (!entry.data.title || !entry.data.meta) throw new Error(`Entry needs title and meta: ${entry.file}`);
    entry.html = rootPaths(marked.parse(entry.body));
  }
  sections.push({ slug, data: section.data, sidebar, entries });
}
sortedByOrder(sections);
const bySlug = Object.fromEntries(sections.map((section) => [section.slug, section]));

const css = await readFile(path.join(root, 'site.css'));
const js = await readFile(path.join(root, 'site.js'));
const cssVersion = createHash('sha256').update(css).digest('hex').slice(0, 8);
const jsVersion = createHash('sha256').update(js).digest('hex').slice(0, 8);

// ---- Shared pieces ----
const bot = (icon) => `<svg class="bot" aria-hidden="true"><use href="#bot-${icon}"/></svg>`;
const chevron = '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1l4 4-4 4" fill="none" stroke="#666" stroke-width="1.5"/></svg>';

function sidebar(current) {
  const items = sections.filter((section) => section.sidebar !== 'hidden').map((section) => {
    const title = escapeHtml(section.data.title);
    const here = current.section === section.slug;
    // "url:" in _category.md points the item somewhere else, such as the Substack, and makes no page.
    if (section.data.url) {
      return `<a class="tree-item" href="${escapeHtml(section.data.url)}" target="_blank" rel="noopener"><span class="chev-space"></span>${bot(section.data.icon)}<span>${title}</span><small class="tree-out" aria-label="(opens in a new tab)">↗</small></a>`;
    }
    if (section.sidebar === 'soon') {
      return `<div class="tree-item tree-soon"><span class="chev-space"></span>${bot(section.data.icon)}<span>${title}</span><small>Soon</small></div>`;
    }
    if (section.sidebar === 'folder') {
      const children = section.entries.map((entry) => {
        const on = here && current.entry === entry.slug ? ' aria-current="page"' : '';
        return `<a class="tree-child" href="${entryUrl(section, entry)}"${on}>${escapeHtml(entry.data.title)}</a>`;
      }).join('');
      const onSection = here && !current.entry ? ' aria-current="page"' : '';
      // The chevron opens and closes the folder; the name goes to the section's own page.
      return `<details open><summary class="tree-item">${chevron}${bot(section.data.icon)}<a class="tree-link" href="${sectionUrl(section)}"${onSection}>${title}</a></summary><div class="tree-children">${children}</div></details>`;
    }
    const on = here ? ` aria-current="${current.entry ? 'true' : 'page'}"` : '';
    return `<a class="tree-item" href="${sectionUrl(section)}"${on}><span class="chev-space"></span>${bot(section.data.icon)}<span>${title}</span></a>`;
  }).join('\n      ');
  return `
  <nav class="side" aria-label="Site">
    <a class="brand" href="/"${current.home ? ' aria-current="page"' : ''}>${bot('founder')}<span class="brand-text"><span class="brand-name">${escapeHtml(profile.data.name)}</span><span class="brand-role">${escapeHtml(profile.data.role)}</span></span></a>
    <p class="tagline">${escapeHtml(profile.data.lede)}</p>
    <div class="tree">
      ${items}
    </div>
    <div class="contact">
      <a href="https://x.com/ohmaak_">X</a>
      <a href="https://www.linkedin.com/in/oleenamak/">LinkedIn</a>
      <a href="https://github.com/oleenamak">GitHub</a>
    </div>
  </nav>`;
}

// Google Analytics 4: set "analytics: G-XXXXXXXXXX" in content/profile.md. Left out, nothing is added.
function analyticsTag() {
  const id = String(profile.data.analytics ?? '').trim();
  if (!id) return '';
  if (!/^G-[A-Z0-9]+$/.test(id)) throw new Error(`analytics in profile.md should look like G-XXXXXXXXXX, got "${id}"`);
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>
`;
}

function page({ title, description, urlPath, current, body, head = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}">
<link rel="canonical" href="${site}${urlPath}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/site.css?v=${cssVersion}">
${analyticsTag()}${head}</head>
<body>
<a class="skip" href="#content">Skip to content</a>
${icons}<div class="layout">
${sidebar(current)}
  <main class="main" id="content">
${body}
  </main>
</div>
<script src="/site.js?v=${jsVersion}"></script>
</body>
</html>
`;
}

async function writePage(urlPath, html) {
  const dir = path.join(output, urlPath);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), html);
}

// ---- Pages ----
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

// Home: the intro, the work history, and the latest writing.
const work = bySlug.work;
const workRows = work ? `
    <section id="work" aria-labelledby="work-label">
      <h2 class="label" id="work-label">${escapeHtml(work.data.title)}</h2>
      <ul class="rows">${work.entries.map((entry) => `
        <li class="row stack"><span class="row-title">${escapeHtml(entry.data.title)}</span><span class="row-meta">${escapeHtml(entry.data.meta)}</span></li>`).join('')}
      </ul>
    </section>` : '';
// Old links used #section/entry on the homepage; send them to the page that replaced them.
const oldLinks = {};
for (const section of sections) {
  if (section.sidebar === 'soon' || section.data.url) continue;
  oldLinks[section.slug] = section.slug === 'work' ? '/#work' : sectionUrl(section);
  for (const entry of section.entries) oldLinks[`${section.slug}/${entry.slug}`] = entryUrl(section, entry);
}
const redirectScript = `<script>(function(){var m=${JSON.stringify(oldLinks)};var h=decodeURIComponent(location.hash.slice(1));if(h&&h!=='work'&&m[h])location.replace(m[h]);})();</script>\n`;
await writeFile(path.join(output, 'index.html'), page({
  title: home.data.title,
  description: home.data.description,
  urlPath: '/',
  current: { home: true },
  head: redirectScript,
  body: `  <div class="page home-page">
    <section class="intro-copy" aria-label="About">
      <h1 class="visually-hidden">${escapeHtml(profile.data.name)}</h1>
      ${marked.parse(profile.body)}
    </section>${workRows}
  </div>`,
}));

// A page per section that has entries, listing them.
for (const section of sections) {
  if (section.sidebar === 'soon' || section.data.url || !section.entries.length) continue;
  // "layout: grid" in _category.md shows the entries as project cards with a picture each.
  if (section.data.layout === 'grid') {
    const cards = section.entries.map((entry, i) => {
      const picture = entry.data.image ? rootPaths(`src="${entry.data.image}"`).slice(5, -1) : (entry.html.match(/<img[^>]*src="([^"]+)"/) || [])[1];
      const number = String(i + 1).padStart(2, '0');
      const kind = entry.data.kind ? ` — ${escapeHtml(entry.data.kind)}` : '';
      return `
      <li><a class="card" href="${entryUrl(section, entry)}">
        <span class="card-picture">${picture ? `<img src="${escapeHtml(picture)}" alt="" loading="lazy">` : ''}</span>
        <span class="card-kind">${number}${kind}</span>
        <span class="card-title">${escapeHtml(entry.data.title)}</span>
        <span class="card-line">${escapeHtml(entry.data.meta)}</span>
      </a></li>`;
    }).join('');
    await writePage(sectionUrl(section), page({
      title: `${section.data.title} - ${profile.data.name}`,
      description: section.data.description || section.data.title,
      urlPath: sectionUrl(section),
      current: { section: section.slug },
      body: `  <div class="page" style="gap: 40px">
    <header class="index-head">
      <h1>${escapeHtml(section.data.title)}</h1>
      ${section.data.description ? `<p>${escapeHtml(section.data.description)}</p>` : ''}
    </header>
    <ul class="cards">${cards}
    </ul>
  </div>`,
    }));
    continue;
  }
  const items = section.entries.map((entry) => {
    const type = categoryLabel(entry);
    return `
      <li><a class="item" href="${entryUrl(section, entry)}">
        <span class="item-meta"><span>${escapeHtml(entry.data.meta)}</span>${type ? `<span class="tag">${escapeHtml(type)}</span>` : ''}</span>
        <span class="item-body"><span class="item-title">${escapeHtml(entry.data.title)}</span><span class="item-dek">${escapeHtml(dek(entry))}</span></span>
      </a></li>`;
  }).join('');
  await writePage(sectionUrl(section), page({
    title: `${section.data.title} - ${profile.data.name}`,
    description: section.data.description || section.data.title,
    urlPath: sectionUrl(section),
    current: { section: section.slug },
    body: `  <div class="page" style="gap: 40px">
    <header class="index-head">
      <h1>${escapeHtml(section.data.title)}</h1>
      ${section.data.description ? `<p>${escapeHtml(section.data.description)}</p>` : ''}
    </header>
    <ul class="index">${items}
    </ul>
  </div>`,
  }));
}

// A project page (sections with "layout: grid"): a spec sheet up top, then the write-up in
// blocks. It reads the entry's "## " sections by name:
//   The problem / What I built  -> two cards side by side ("#### How it works" and
//                                  "#### Under the hood" inside What I built get their own blocks)
//   Key design decisions        -> one card per "**Title** - text" paragraph
//   Results & validation        -> stat cards from "highlights:" in the top block, then the text
// Any other "## " section is shown as ordinary text, in the order written.
function md(text) { return lightboxImages(rootPaths(marked.parse(text.trim()))); }

function splitBy(body, marker) {
  const parts = body.split(new RegExp(`^${marker} `, 'm'));
  const intro = parts.shift();
  return { intro, parts: parts.map((part) => {
    const newline = part.indexOf('\n');
    return { title: (newline === -1 ? part : part.slice(0, newline)).trim(), text: newline === -1 ? '' : part.slice(newline + 1) };
  }) };
}

const named = (title, name) => title.toLowerCase().replace(/&amp;/g, '&').startsWith(name);

function boldItems(text) {
  // "**Title** - rest" paragraphs or list items -> [{ title, rest }]
  return [...text.matchAll(/^(?:[-*]\s+)?\*\*(.+?)\*\*\.?\s*[-–—:]?\s*(.+)$/gm)].map((m) => ({ title: m[1].trim(), rest: m[2].trim() }));
}

function projectBody(section, entry, index) {
  const { intro, parts } = splitBy(entry.body, '##');
  const find = (name) => parts.find((part) => named(part.title, name));
  const problem = find('the problem');
  const built = find('what i built');
  const decisions = find('key design decisions');
  const results = find('results');
  const builtParts = built ? splitBy(built.text, '####') : { intro: '', parts: [] };
  const howItWorks = builtParts.parts.find((part) => named(part.title, 'how it works'));
  const hood = builtParts.parts.find((part) => named(part.title, 'under the hood'));
  const blocks = [];
  const block = (title, inner, extra = '') => `
      <section class="proj-block${extra}">
        <h2>${escapeHtml(title)}</h2>
        ${inner}
      </section>`;

  const specs = Object.entries(entry.data.specs ?? {});
  if (specs.length) blocks.push(`
      <dl class="specs" aria-label="At a glance">${specs.map(([label, value]) => `
        <div><dt>${escapeHtml(label)}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}
      </dl>`);

  if (problem || built) blocks.push(`
      <div class="proj-pair">
        ${problem ? `<section class="proj-card"><h2>${escapeHtml(problem.title)}</h2>${md(problem.text)}</section>` : ''}
        ${built ? `<section class="proj-card proj-card-warm"><h2>${escapeHtml(built.title)}</h2>${md(builtParts.intro)}</section>` : ''}
      </div>`);

  if (howItWorks) blocks.push(block(howItWorks.title, `<div class="proj-text proj-figure">${md(howItWorks.text)}</div>`));

  if (decisions) {
    const items = boldItems(decisions.text);
    blocks.push(block(decisions.title, items.length
      ? `<div class="decisions">${items.map((item) => `
          <div class="decision"><h3>${marked.parseInline(item.title)}</h3><p>${marked.parseInline(item.rest)}</p></div>`).join('')}
        </div>`
      : `<div class="proj-text">${md(decisions.text)}</div>`));
  }

  if (hood) {
    const items = boldItems(hood.text);
    blocks.push(block(hood.title, items.length
      ? `<dl class="hood">${items.map((item) => `
          <dt>${marked.parseInline(item.title)}</dt><dd>${marked.parseInline(item.rest)}</dd>`).join('')}
        </dl>`
      : `<div class="proj-text">${md(hood.text)}</div>`));
  }

  for (const part of builtParts.parts.filter((p) => p !== howItWorks && p !== hood)) {
    blocks.push(block(part.title, `<div class="proj-text">${md(part.text)}</div>`));
  }

  for (const part of parts.filter((p) => ![problem, built, decisions, results].includes(p))) {
    blocks.push(block(part.title, `<div class="proj-text">${md(part.text)}</div>`));
  }

  if (results) {
    const stats = (entry.data.highlights ?? []).map((stat) => `
          <div class="stat"><span class="stat-label">${escapeHtml(stat.label)}</span><span class="stat-value">${escapeHtml(stat.value)}</span>${stat.compare ? `<span class="stat-compare${stat.behind ? ' behind' : ''}">${escapeHtml(stat.compare)}</span>` : ''}</div>`).join('');
    blocks.push(block(results.title, `${stats ? `<div class="stats">${stats}
        </div>` : ''}<div class="proj-text">${md(results.text)}</div>`));
  }

  const number = String(index + 1).padStart(2, '0');
  return `  <p class="crumbs"><a href="${sectionUrl(section)}">${escapeHtml(section.data.title)}</a> / ${escapeHtml(entry.data.title)}</p>
  <article class="project">
    <header class="proj-head">
      <span class="proj-kicker">${escapeHtml(section.data.title)} · ${number}${entry.data.kind ? ` · ${escapeHtml(entry.data.kind)}` : ''}</span>
      <h1>${escapeHtml(entry.data.title)}</h1>
      ${entry.data.meta ? `<p class="proj-dek">${escapeHtml(entry.data.meta)}</p>` : ''}
    </header>
    ${intro.trim() ? `<div class="proj-hero">${md(intro)}</div>` : ''}${blocks.join('')}
  </article>`;
}

// A page per entry: a wide reading column, with the entry's headings listed beside it.
for (const section of sections) {
  if (section.sidebar === 'soon' || section.data.url) continue;
  for (const [index, entry] of section.entries.entries()) {
    if (section.data.layout === 'grid' && entry.body !== 'Under construction.') {
      await writePage(entryUrl(section, entry), page({
        title: `${entry.data.title} - ${profile.data.name}`,
        description: entry.data.snippet || entry.data.meta || entry.data.title,
        urlPath: entryUrl(section, entry),
        current: { section: section.slug, entry: entry.slug },
        body: projectBody(section, entry, index),
      }));
      continue;
    }
    const body = entry.body === 'Under construction.'
      ? '<p class="soon">Under construction.</p>'
      : collapsibleSections(lightboxImages(entry.html));
    const { html, headings } = headingIds(body);
    const type = categoryLabel(entry);
    const backHref = section.slug === 'work' ? '/#work' : sectionUrl(section);
    const toc = headings.length >= 2 ? `
      <aside class="toc" aria-label="Table of contents">
        <span class="toc-label">TABLE OF CONTENTS</span>
        ${headings.map((h) => `<a href="#${h.id}">${escapeHtml(h.text)}</a>`).join('\n        ')}
      </aside>` : '';
    await writePage(entryUrl(section, entry), page({
      title: `${entry.data.title} - ${profile.data.name}`,
      description: entry.data.snippet || dek(entry) || entry.data.title,
      urlPath: entryUrl(section, entry),
      current: { section: section.slug, entry: entry.slug },
      body: `  <p class="crumbs"><a href="${backHref}">${escapeHtml(section.data.title)}</a>${type ? ` / ${escapeHtml(type)}` : ''} / ${escapeHtml(entry.data.title)}</p>
  <div class="entry-wrap">
    <article class="entry">
      <p class="entry-meta"><span>${escapeHtml(entry.data.meta)}</span>${type ? `<span class="tag">${escapeHtml(type)}</span>` : ''}</p>
      <h1>${escapeHtml(entry.data.title)}</h1>
      <div class="entry-content">${html}</div>
    </article>${toc}
  </div>`,
    }));
  }
}

for (const file of ['site.css', 'site.js', 'favicon.png', 'apple-touch-icon.png', '404.html', 'CNAME', '.nojekyll']) {
  await copyFile(path.join(root, file), path.join(output, file));
}
await cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
// Pages that are served but never linked from the site, such as the gated buyer funnel map.
await cp(path.join(root, 'unlisted'), output, { recursive: true });
// Locked prototypes: locked/<company>/ is published at /<company>/ and never linked from the site.
// Every other password in its _unlock.md gets a short page at /<password>/ that forwards there.
// site.js opens /<what the visitor typed>/ only if that page carries the marker below.
// Keep unlockKey in step with site.js.
const unlockKey = (value) => String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
const marker = '<meta name="locked-prototype" content="yes">';
const lockedDirectory = path.join(root, 'locked');
let lockedCount = 0;
for (const folder of (await readdir(lockedDirectory, { withFileTypes: true }).catch(() => [])).filter((entry) => entry.isDirectory())) {
  const slug = folder.name;
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`Invalid locked folder name: ${slug}`);
  const source = path.join(lockedDirectory, slug);
  const destination = path.join(output, slug);
  const { data } = await readMarkdown(path.join(source, '_unlock.md'));
  const keys = new Set([slug, ...(data.keys ?? [])].map(unlockKey).filter(Boolean));
  await cp(source, destination, { recursive: true, errorOnExist: true, force: false, filter: (file) => path.basename(file) !== '_unlock.md' });
  const lockedPage = path.join(destination, 'index.html');
  await writeFile(lockedPage, (await readFile(lockedPage, 'utf8')).replace('<head>', `<head>\n${marker}`));
  for (const key of keys) {
    if (key === slug) continue;
    const forward = path.join(output, key, 'index.html');
    if (await readFile(forward).then(() => true, () => false)) throw new Error(`Password "${key}" clashes with an existing page`);
    await mkdir(path.dirname(forward), { recursive: true });
    await writeFile(forward, `<!doctype html><meta charset="utf-8">${marker}<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=/${slug}/"><title>Opening your prototype</title><a href="/${slug}/">Open your prototype</a>`);
  }
  lockedCount += 1;
}
console.log(`Built ${lockedCount} locked prototype${lockedCount === 1 ? '' : 's'}.`);
console.log(`Built ${path.relative(root, output)} with ${sections.length} sections and ${sections.reduce((sum, section) => sum + section.entries.length, 0)} entries.`);
