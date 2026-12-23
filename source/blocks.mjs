/**
 * ELI5: The Lego bricks every SIRE page is built from.
 * What: Pure HTML-string helpers: escaping, photos, buttons, hero, tags, gear, diagrams and the page shell.
 * Owns: Markup shared by all pages. Holds no SIRE wording; every word arrives from content.yml.
 * Depends on: nothing; used by pages.mjs and build.mjs.
 */

export const PAGES = {
  home: "index.html",
  technology: "technology/index.html",
  partner: "partner/index.html",
  join: "join/index.html",
  about: "about/index.html",
  contact: "contact/index.html",
};
const NAV_ORDER = ["technology", "partner", "join", "about"];
const PHOTO_SIZES = {
  plant: [2400, 1600],
  valves: [2132, 1333],
  gears: [2400, 1350],
  "organ-mountains": [2400, 1600],
  "lab-bench": [1800, 1200],
  "server-rack": [1600, 1200],
  water: [1251, 938],
  "stainless-vessel": [1600, 1200],
  "copper-fittings": [1600, 1200],
};

export const esc = (value) =>
  String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

/** A photo with a small copy for phones. `sizes` says how wide it shows on screen. */
export function img(ctx, name, alt, sizes, first = false) {
  const [width, height] = PHOTO_SIZES[name];
  const base = `${ctx.root}images/${name}`;
  const loading = first ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<img src="${base}.webp" srcset="${base}-sm.webp ${Math.round(width / 2)}w, ${base}.webp ${width}w" sizes="${sizes}" width="${width}" height="${height}" alt="${esc(alt)}" ${loading}>`;
}

// Logo tiles: each logo is a white or light version, shown on a dark tile. Size attributes stop the page jumping.
export const logos = (ctx, items, className = "") =>
  `<ul class="logos${className ? ` ${className}` : ""}">${items
    .map((item) => `<li><img src="${ctx.root}${item.logo}" width="${item.width}" height="${item.height}" alt="${esc(item.name)}" loading="lazy" decoding="async"></li>`)
    .join("")}</ul>`;
export const button = (href, label, kind = "solid") => `<a class="btn btn--${kind}" href="${href}">${esc(label)}</a>`;
export const textLink = (href, label) => `<a class="text-link" href="${href}">${esc(label)}<span aria-hidden="true">→</span></a>`;
export const externalLink = (href, label) => `<a class="text-link" href="${esc(href)}" rel="noopener">${esc(label)}<span aria-hidden="true">→</span></a>`;
export const paragraph = (text, className = "") => `<p${className ? ` class="${className}"` : ""}>${esc(text)}</p>`;
export const head = (block) =>
  `<div class="head" data-reveal><h2>${esc(block.title)}</h2>${block.lead ? paragraph(block.lead, "lead") : ""}</div>`;

export const tags = (ctx, keys) =>
  `<ul class="tags">${keys.map((key) => `<li class="tag tag--${key}">${esc(ctx.c.stages[key])}</li>`).join("")}</ul>`;

/** Full-width photo with the page's opening words on top. */
export const hero = (ctx, block, { tall = false, actions = "", credit = "" } = {}) => `
  <section class="hero${tall ? " hero--tall" : ""}">
    <div class="hero-photo">${img(ctx, block.image, block.imageAlt, "100vw", true)}</div>
    <div class="wrap hero-words">
      <h1>${esc(block.title)}</h1>
      <p class="hero-body">${esc(block.body)}</p>
      ${actions ? `<div class="actions">${actions}</div>` : ""}
      ${credit ? `<p class="credit">${esc(credit)}</p>` : ""}
    </div>
  </section>`;

/** The gear from SIRE's logo, drawn as an outline: `teeth` teeth around a ring. */
export function gear(teeth = 14) {
  const point = (radius, angle) => `${(100 + radius * Math.cos(angle)).toFixed(2)} ${(100 + radius * Math.sin(angle)).toFixed(2)}`;
  const step = (Math.PI * 2) / teeth;
  let path = "";
  for (let i = 0; i < teeth; i += 1) {
    const a = i * step;
    path += `${i === 0 ? "M" : "L"}${point(84, a)}L${point(98, a + step * 0.12)}L${point(98, a + step * 0.38)}L${point(84, a + step * 0.5)}A84 84 0 0 1 ${point(84, a + step)}`;
  }
  return `<svg class="gear" viewBox="0 0 200 200" aria-hidden="true"><path d="${path}Z"/><circle cx="100" cy="100" r="58"/><circle class="gear-hub" cx="100" cy="100" r="7"/></svg>`;
}

export const closing = (ctx, block) => `
  <section class="closing">
    ${gear()}
    <div class="wrap">
      <div data-reveal>
        <h2>${esc(block.title)}</h2>
        ${paragraph(block.body, "lead")}
        <div class="actions">${button(ctx.link("contact"), ctx.c.site.cta)}</div>
      </div>
    </div>
  </section>`;

/** Simplified cross-sections: 0 bare part, 1 etched texture, 2 texture holding a liquid with flow above. */
export function diagram(step) {
  const pits = Array.from({ length: 13 }, (_, i) => `M${22 + i * 20} 92v22h12v-22`).join("");
  const metal = `<path class="d-metal" d="M12 92h276v56H12z"/>`;
  const texture = step > 0 ? `<path class="d-pit" d="${pits}"/>` : "";
  const liquid = step > 1 ? `<path class="d-liquid" d="${pits}"/><path class="d-flow" d="M48 58h188m-16-12l18 12-18 12"/>` : "";
  return `<svg class="diagram" viewBox="0 36 300 120" aria-hidden="true">${metal}${texture}${liquid}</svg>`;
}

export function shell(ctx, page, body) {
  const { c, root, link } = ctx;
  const meta = c[page].meta;
  const canonical = `${ctx.origin}/${PAGES[page].replace(/index\.html$/, "")}`;
  const current = (key) => (key === page ? ' aria-current="page"' : "");
  const navLinks = NAV_ORDER.map((key) => `<a href="${link(key)}"${current(key)}>${esc(c.nav[key])}</a>`).join("");
  const footerLinks = [...NAV_ORDER, "contact"].map((key) => `<a href="${link(key)}">${esc(c.nav[key])}</a>`).join("");
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: c.site.name, legalName: c.site.legalName, email: c.site.email, address: { "@type": "PostalAddress", addressLocality: "Las Cruces", addressRegion: "NM", addressCountry: "US" } };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(meta.title)}</title>
  <meta name="description" content="${esc(meta.description)}">
  <meta name="theme-color" content="#061a36">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:title" content="${esc(meta.title)}">
  <meta property="og:description" content="${esc(meta.description)}">
  <link rel="icon" href="${root}${c.site.favicon}" type="image/png">
  <link rel="preload" href="${root}fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${root}sire.css?v=4">
  <link rel="stylesheet" href="${root}pages.css?v=8">
  <script>document.documentElement.classList.add("js");</script>
  <script type="application/ld+json">${JSON.stringify(ld).replaceAll("<", "\\u003c")}</script>
</head>
<body>
  <a class="skip" href="#main">${esc(c.site.skip)}</a>
  <header class="site-header">
    <div class="wrap header-row">
      <a class="logo" href="${link("home")}"><img src="${root}${c.site.logo}" width="277" height="240" alt="${esc(c.site.logoAlt)}"></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="${esc(c.site.menu)}"><span></span></button>
      <nav class="nav" id="site-nav" aria-label="Main">${navLinks}${button(link("contact"), c.site.cta)}</nav>
    </div>
  </header>
  <main id="main">${body}
  </main>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-grid">
        <div class="footer-brand">
          <p class="footer-name">${esc(c.site.tagline)}</p>
          <p>${esc(c.site.license)}</p>
        </div>
        <div class="footer-col"><h2>${esc(c.site.footerExplore)}</h2>${footerLinks}</div>
        <div class="footer-col"><h2>${esc(c.site.footerContact)}</h2><a href="mailto:${esc(c.site.email)}">${esc(c.site.email)}</a><p>${esc(c.site.location)}</p></div>
      </div>
      <div class="footer-base"><p>© ${new Date().getFullYear()} ${esc(c.site.legalName)}</p><p>${esc(c.site.photoNote)}</p></div>
      <a class="footer-partner" href="${c.site.partnerUrl}" target="_blank" rel="noopener noreferrer"><img src="${root}${c.site.partnerLogo}" width="640" height="229" alt="${esc(c.site.partnerLogoAlt)}" loading="lazy" decoding="async"></a>
    </div>
  </footer>
  <script src="${root}site.js?v=2" defer></script>
</body>
</html>
`;
}
