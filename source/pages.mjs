/**
 * ELI5: Says what goes on each of SIRE's six pages, top to bottom.
 * What: One function per page, composing bricks from blocks.mjs with words from content.yml.
 * Owns: Section order (the story) for every page.
 * Depends on: blocks.mjs; used by build.mjs.
 */
import { button, closing, diagram, esc, externalLink, head, hero, img, logos, paragraph, tags, textLink } from "./blocks.mjs";

const HALF = "(min-width: 900px) 50vw, 100vw";

const rows = (list, className) =>
  `<ul class="${className}">${list
    .map((row) => `<li data-reveal><h3>${esc(row.title)}</h3>${paragraph(row.body)}</li>`)
    .join("")}</ul>`;
const checks = (list) => `<ul class="checks">${list.map((text) => `<li>${esc(text)}</li>`).join("")}</ul>`;

function home(ctx) {
  const { c, link } = ctx;
  const h = c.home;
  const actions = button(link("contact"), c.site.cta) + button(link("join"), c.site.adviseCta, "ghost");
  return `
  ${hero(ctx, h.hero, { tall: true, actions })}
  <section class="facts" aria-label="${esc(h.facts.label)}">
    <ul class="wrap">${h.facts.items.map((fact) => `<li data-reveal><strong>${esc(fact.value)}</strong><span>${esc(fact.note)}</span></li>`).join("")}</ul>
  </section>
  <section class="section">
    <div class="wrap split">
      <div data-reveal>
        <h2>${esc(h.explain.title)}</h2>
        ${paragraph(h.explain.body, "lead")}
        ${paragraph(h.explain.more)}
        ${textLink(link("technology"), h.explain.link)}
      </div>
      <figure class="plate" data-reveal>
        ${diagram(2)}
        <ul class="keys">${h.explain.keys.map((key, i) => `<li class="key key--${i}">${esc(key)}</li>`).join("")}</ul>
      </figure>
    </div>
  </section>
  <section class="section section--tint">
    <div class="wrap">
      ${head(h.uses)}
      <ul class="tiles">${h.uses.items
        .map((item) => `<li data-reveal><div class="tile-photo">${img(ctx, item.image, item.imageAlt, "(min-width: 900px) 58vw, 100vw")}</div><h3>${esc(item.title)}</h3>${paragraph(item.body)}${tags(ctx, item.stages)}</li>`)
        .join("")}</ul>
    </div>
  </section>
  <section class="band">
    <div class="band-photo">${img(ctx, h.maker.image, h.maker.imageAlt, "100vw")}</div>
    <div class="wrap">
      <div class="band-words" data-reveal>
        <h2>${esc(h.maker.title)}</h2>
        ${paragraph(h.maker.body, "lead")}
        ${textLink(link("partner"), h.maker.link)}
      </div>
    </div>
  </section>
  <section class="section">
    <div class="wrap split split--photo">
      <div class="split-photo" data-reveal>${img(ctx, h.advisers.image, h.advisers.imageAlt, HALF)}</div>
      <div data-reveal>
        <h2>${esc(h.advisers.title)}</h2>
        ${paragraph(h.advisers.body, "lead")}
        ${checks(h.advisers.items)}
        <div class="actions">${button(link("join"), c.site.adviseCta)}</div>
      </div>
    </div>
  </section>
  ${closing(ctx, h.closing)}`;
}

function technology(ctx) {
  const t = ctx.c.technology;
  return `
  ${hero(ctx, t.hero)}
  <section class="section">
    <div class="wrap statement" data-reveal>
      <h2>${esc(t.what.title)}</h2>
      <div>${paragraph(t.what.plain, "big")}${paragraph(t.what.technical)}</div>
    </div>
  </section>
  <section class="section section--navy">
    <div class="wrap">
      ${head(t.how)}
      <ol class="steps">${t.how.steps.map((step, i) => `<li data-reveal>${diagram(i)}<h3>${esc(step.title)}</h3>${paragraph(step.body)}</li>`).join("")}</ol>
      ${paragraph(t.how.note, "fine")}
    </div>
  </section>
  <section class="section">
    <div class="wrap">${head(t.powers)}${rows(t.powers.items, "rows")}</div>
  </section>
  <section class="section section--tint">
    <div class="wrap">
      ${head(t.knobs)}
      <ul class="knobs">${t.knobs.items.map((knob) => `<li data-reveal><h3>${esc(knob.title)}</h3>${paragraph(knob.question, "big")}${paragraph(knob.effect)}</li>`).join("")}</ul>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      ${head(t.results)}
      <ul class="rows rows--tagged">${t.results.items.map((row) => `<li data-reveal><h3>${esc(row.title)}</h3><div>${paragraph(row.body)}${tags(ctx, row.stages)}${row.source ? externalLink(row.source.url, row.source.label) : ""}</div></li>`).join("")}</ul>
      ${paragraph(t.results.note, "fine")}
    </div>
  </section>
  <section class="section section--tint">
    <div class="wrap statement" data-reveal><h2>${esc(t.limits.title)}</h2><div>${checks(t.limits.items)}</div></div>
  </section>
  ${closing(ctx, t.closing)}`;
}

function partner(ctx) {
  const p = ctx.c.partner;
  return `
  ${hero(ctx, p.hero)}
  <section class="section">
    <div class="wrap">${head(p.types)}${rows(p.types.items, "quad")}</div>
  </section>
  <section class="section section--navy">
    <div class="wrap">
      ${head(p.path)}
      <ol class="path">${p.path.items.map((item) => `<li data-reveal><h3>${esc(item.title)}</h3>${paragraph(item.body)}</li>`).join("")}</ol>
    </div>
  </section>
  <section class="section">
    <div class="wrap split split--photo">
      <div data-reveal>
        <h2>${esc(p.send.title)}</h2>
        ${paragraph(p.send.lead, "lead")}
        ${checks(p.send.items)}
      </div>
      <div class="split-photo" data-reveal>${img(ctx, p.send.image, p.send.imageAlt, HALF)}</div>
    </div>
  </section>
  ${closing(ctx, p.closing)}`;
}

function join(ctx) {
  const { c, link } = ctx;
  const j = c.join;
  const contactAs = (topic, label) => button(`${link("contact")}#${topic}`, label);
  return `
  ${hero(ctx, j.hero)}
  <section class="section">
    <div class="wrap">
      ${head(j.adviser)}
      ${rows(j.adviser.items, "quad")}
      <div class="actions">${contactAs("adviser", c.site.cta)}</div>
    </div>
  </section>
  <section class="section section--tint">
    <div class="wrap split split--photo">
      <div class="split-photo" data-reveal>${img(ctx, j.team.image, j.team.imageAlt, HALF)}</div>
      <div data-reveal>
        <h2>${esc(j.team.title)}</h2>
        ${paragraph(j.team.body, "lead")}
        ${checks(j.team.items)}
        ${paragraph(j.note)}
        <div class="actions">${contactAs("team", c.site.cta)}</div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      ${head(j.roles)}
      ${rows(j.roles.items, "quad")}
    </div>
  </section>`;
}

function about(ctx) {
  const a = ctx.c.about;
  return `
  ${hero(ctx, a.hero, { credit: a.hero.credit })}
  <section class="section">
    <div class="wrap split split--top">
      <div data-reveal><h2>${esc(a.who.title)}</h2>${paragraph(a.who.body, "lead")}${paragraph(a.who.name)}</div>
      <div data-reveal><h2>${esc(a.mission.title)}</h2>${paragraph(a.mission.body, "lead")}</div>
    </div>
  </section>
  <section class="section section--navy">
    <div class="wrap"><p class="vision" data-reveal>${esc(a.mission.vision)}</p></div>
  </section>
  <section class="section">
    <div class="wrap">${head(a.approach)}${rows(a.approach.items, "rows")}</div>
  </section>
  <section class="section section--tint">
    <div class="wrap">
      ${head(a.inventors)}
      <ul class="people">${a.inventors.items.map((person) => `<li data-reveal><h3>${esc(person.name)}</h3>${paragraph(person.role)}</li>`).join("")}</ul>
      <div class="support" data-reveal>${paragraph(a.inventors.supportLabel)}${logos(ctx, a.inventors.support)}<p class="support-more">${esc(a.inventors.supportMore)}</p></div>
    </div>
  </section>
  <section class="section">
    <div class="wrap">
      <div class="head" data-reveal><h2>${esc(a.team.title)}</h2></div>
      <ul class="people people--team">${a.team.items.map((person) => `<li data-reveal${person.open ? ' class="is-open"' : ""}><h3>${esc(person.name)}</h3>${paragraph(person.role)}</li>`).join("")}</ul>
      <div class="actions">${textLink(ctx.link("join"), a.team.link)}</div>
    </div>
  </section>
  <section class="section section--aggie">
    <div class="wrap statement" data-reveal>
      <h2>${esc(a.nmsu.title)}</h2>
      <div>${logos(ctx, [a.nmsu.logo], "logos--one logos--bare")}${a.nmsu.body.map((text) => paragraph(text)).join("")}<div class="actions">${a.nmsu.links
        .map((l) => externalLink(l.url, l.label))
        .join("")}</div></div>
    </div>
  </section>
  ${closing(ctx, a.closing)}`;
}

function contact(ctx) {
  const { c } = ctx;
  const k = c.contact;
  const mail = (subject) => `mailto:${c.site.email}?subject=${encodeURIComponent(subject)}`;
  return `
  <section class="section contact">
    <div class="wrap split split--top">
      <div>
        <h1>${esc(k.title)}</h1>
        ${paragraph(k.body, "lead")}
        ${paragraph(k.prompt)}
        <div class="direct">
          ${paragraph(k.directLabel)}
          <a href="mailto:${esc(c.site.email)}">${esc(c.site.email)}</a>
          ${paragraph(c.site.location)}
        </div>
      </div>
      <ul class="choices">${k.choices
        .map((choice) => `<li id="${choice.id}"><a href="${esc(mail(choice.subject))}"><span><strong>${esc(choice.title)}</strong>${esc(choice.body)}</span><span class="arrow" aria-hidden="true">→</span></a></li>`)
        .join("")}</ul>
    </div>
  </section>`;
}

export const RENDERERS = { home, technology, partner, join, about, contact };
