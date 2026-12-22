#!/usr/bin/env node
/*
  Builds the static pages for search engines and sharing:
    /                 English home        /route/<id>/        English route pages
    /pt/ /es/ /fr/    home in each language  /<lang>/route/<id>/  route pages in each language
  plus sitemap.xml. Every page has its own title, description, canonical address,
  language alternates (hreflang), social preview tags and structured data (JSON-LD),
  and the route text written in the HTML. The interactive site (js/main.js) runs on top.

  Run after changing index.html, routes, places or translations:
      node tools/build-pages.js
*/
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.join(__dirname, "..");
const SITE = "https://portugaltravelroutes.com";
const LANGS = ["en", "pt", "es", "fr"];
const LOCALE = { en: "en_GB", pt: "pt_PT", es: "es_ES", fr: "fr_FR" };
const HOME_DESC = {
  en: "Authentic road trips, scenic drives and hidden gems, created by Portuguese locals for travellers who want to discover the real Portugal.",
  pt: "Road trips autênticas, estradas panorâmicas e recantos escondidos, criados por portugueses para quem quer descobrir o verdadeiro Portugal.",
  es: "Road trips auténticos, carreteras panorámicas y rincones escondidos, creados por portugueses para viajeros que quieren descubrir el Portugal auténtico.",
  fr: "Des road trips authentiques, des routes panoramiques et des trésors cachés, imaginés par des Portugais pour les voyageurs qui veulent découvrir le vrai Portugal."
};
const OG_ALT = {
  en: "Portugal Travel Routes: road trips designed by locals, with photos of the Benagil cave, Porto and Marvão",
  pt: "Portugal Travel Routes: road trips criadas por portugueses, com fotografias da gruta de Benagil, do Porto e de Marvão",
  es: "Portugal Travel Routes: road trips creados por portugueses, con fotos de la cueva de Benagil, Oporto y Marvão",
  fr: "Portugal Travel Routes : des road trips imaginés par des Portugais, avec des photos de la grotte de Benagil, de Porto et de Marvão"
};

/* ---------- Load the site data exactly as the browser does ---------- */
const html0 = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const ctx = { console };
ctx.window = ctx;
vm.createContext(ctx);
const scripts = [...html0.matchAll(/<script src="(js\/[^"]+)"><\/script>/g)].map((m) => m[1]).filter((f) => f !== "js/main.js");
for (const f of scripts) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
const { ROUTES, I18N, PHOTOS, SITE_CONFIG } = ctx;
ROUTES.forEach((r) => { // the return leg is shown as the last stop, as in main.js
  if (r.returnTo && !r.stops.some((s) => s.isReturn)) r.stops.push(Object.assign({}, r.returnTo, { isReturn: true, dayFrom: r.returnTo.day, dayTo: r.returnTo.dayTo || r.returnTo.day }));
});

/* ---------- Helpers ---------- */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const L = (o, lang) => (o && typeof o === "object" ? o[lang] || o.en : o || "");
const T = (k, lang) => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
const base = (lang) => (lang === "en" ? "/" : `/${lang}/`);
const homeUrl = (lang) => SITE + base(lang);
const routeUrl = (lang, id) => `${SITE}${base(lang)}route/${id}/`;
const SECTIONS = { long: ["long", "secLong"], medium: ["medium", "secMedium"], getaway: ["getaways", "secGetaways"] };
const short = (s, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,;:.]$/, "") + "…");
const photoUrl = (id) => (PHOTOS[id] ? SITE + "/" + PHOTOS[id].src.replace(/^\//, "") : `${SITE}/images/og-image.jpg`);
const isHub = (r) => r.stops[0] && r.stops[0].kind === "base";
const json = (o) => JSON.stringify(o, null, 1).replace(/</g, "\\u003c");

function dayLabel(s, lang) {
  if (s.daysText) return L(s.daysText, lang);
  if (!s.dayFrom) return "";
  return s.dayFrom === s.dayTo || !s.dayTo ? `${T("day", lang)} ${s.dayFrom}` : `${T("daysShort", lang)} ${s.dayFrom}–${s.dayTo}`;
}

/* ---------- Head (SEO block) ---------- */
function headBlock({ lang, title, desc, url, alternates, image, imageAlt, ogType, ld }) {
  const alt = alternates.map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join("\n");
  const img = image.endsWith("/og-image.jpg")
    ? `<meta property="og:image" content="${image}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">`
    : `<meta property="og:image" content="${image}">`;
  return `<!--SEO-START-->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${alt}
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="Portugal Travel Routes">
<meta property="og:locale" content="${LOCALE[lang]}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
${img}
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${image}">
<script type="application/ld+json">
${json(ld)}
</script>
<!--SEO-END-->`;
}

const ORG = {
  "@type": "Organization", "@id": `${SITE}/#organization`, name: "Portugal Travel Routes", url: `${SITE}/`,
  logo: `${SITE}/brand/logo-512.png`,
  sameAs: Object.values(SITE_CONFIG.social || {}).filter(Boolean),
  ...(SITE_CONFIG.contactEmail ? { email: SITE_CONFIG.contactEmail } : {})
};

/* ---------- Page bodies written in the HTML ---------- */
function homeBody(lang) {
  const sections = Object.entries(SECTIONS).map(([type, [anchor, key]]) => {
    const list = ROUTES.filter((r) => r.type === type).slice().sort((a, b) => (type === "long" ? a.days - b.days : 0));
    return `<section class="section" id="${anchor}"><div class="wrap"><h2>${esc(T(key, lang))}</h2><p>${esc(T(key + "Text", lang))}</p>
<ul>${list.map((r) => `<li><a href="${base(lang)}route/${r.id}/">${esc(L(r.title, lang))}</a> · ${r.days} ${esc(T("days", lang))}. ${esc(L(r.tagline, lang))}</li>`).join("\n")}</ul></div></section>`;
  }).join("\n");
  return `<section class="intro"><div class="wrap"><p class="eyebrow">${esc(T("introEyebrow", lang))}</p><h1>${esc(T("introTitle", lang))}</h1>
<p>${esc(T("introP1", lang))}</p><p>${esc(T("introP2", lang))}</p><p>${esc(T("introP3", lang))}</p><p>${esc(T("introEnd", lang))}</p></div></section>
${sections}`;
}

function routeBody(r, lang) {
  const [anchor, key] = SECTIONS[r.type];
  const stops = r.stops.map((s) => {
    const when = dayLabel(s, lang);
    return `<li><h2>${esc(L(s.name, lang))}</h2>${when ? `<p>${esc(when)}</p>` : ""}<p>${esc(L(s.overview || s.text, lang))}</p></li>`;
  }).join("\n");
  const advice = (r.advice || []).length
    ? `<h2>${esc(T("adviceTitle", lang))}</h2><ul>${r.advice.map((a) => `<li>${esc(L(a, lang))}</li>`).join("\n")}</ul>` : "";
  return `<section class="route-hero"><div class="wrap">
<p class="crumbs"><a href="${base(lang)}#${anchor}">${esc(T(key, lang))}</a> / ${esc(L(r.title, lang))}</p>
<h1>${esc(L(r.title, lang))}</h1>
<p>${esc(L(r.tagline, lang))}</p>
${r.logistics ? `<p>${esc(L(r.logistics, lang))}</p>` : ""}
<p class="lead">${esc(L(r.summary, lang))}</p>
<p>${r.days} ${esc(T("days", lang))}${r.nights ? ` · ${r.nights} ${esc(T(r.nights === 1 ? "night" : "nights", lang))}` : ""}</p>
<ol>${stops}</ol>
${advice}
</div></section>`;
}

/* ---------- Structured data ---------- */
function homeLd(lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [ORG, {
      "@type": "WebSite", "@id": `${SITE}/#website`, name: "Portugal Travel Routes", url: homeUrl(lang),
      inLanguage: lang, description: HOME_DESC[lang], publisher: { "@id": `${SITE}/#organization` }
    }]
  };
}
function routeLd(r, lang) {
  const [anchor, key] = SECTIONS[r.type];
  const places = (isHub(r) ? r.stops : r.stops.filter((s) => !s.isReturn || s.nights)).filter((s, i, a) => a.findIndex((x) => x.place === s.place) === i);
  return {
    "@context": "https://schema.org",
    "@graph": [{
      "@type": "TouristTrip", "@id": routeUrl(lang, r.id) + "#trip",
      name: L(r.title, lang), description: L(r.summary, lang), url: routeUrl(lang, r.id), inLanguage: lang,
      image: photoUrl(r.photo),
      provider: { "@id": `${SITE}/#organization` },
      itinerary: {
        "@type": "ItemList", numberOfItems: places.length,
        itemListElement: places.map((s, i) => ({
          "@type": "ListItem", position: i + 1,
          item: {
            "@type": "TouristDestination", name: L(s.name, lang), description: short(L(s.overview || s.text, lang), 300),
            ...(s.lat ? { geo: { "@type": "GeoCoordinates", latitude: s.lat, longitude: s.lng } } : {}),
            containedInPlace: { "@type": "Country", name: "Portugal" }
          }
        }))
      }
    }, {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Portugal Travel Routes", item: homeUrl(lang) },
        { "@type": "ListItem", position: 2, name: T(key, lang), item: `${homeUrl(lang)}#${anchor}` },
        { "@type": "ListItem", position: 3, name: L(r.title, lang), item: routeUrl(lang, r.id) }
      ]
    }, ORG]
  };
}

/* ---------- Template ---------- */
// The head between <title> and the security policy becomes the SEO block (once), then is replaced on each build.
let template = html0;
if (!template.includes("<!--SEO-START-->")) {
  template = template.replace(/<title>[\s\S]*?(?=<meta name="theme-color")/, "<!--SEO-START--><!--SEO-END-->\n")
    .replace(/<meta property="og:[\s\S]*?(?=<meta http-equiv="Content-Security-Policy")/, "");
}
if (!template.includes('name="ptr-pages"')) template = template.replace('<meta name="theme-color"', '<meta name="ptr-pages" content="1">\n<meta name="theme-color"');

function page({ lang, view, head, body, root }) {
  let h = template
    .replace(/<!--SEO-START-->[\s\S]*?<!--SEO-END-->/, head)
    .replace(/<main id="app">[\s\S]*?<\/main>/, `<main id="app">\n${body}\n</main>`);
  if (root) return h.replace(/<html[^>]*>/, `<html lang="en" data-page-view="home">`);
  h = h.replace(/<html[^>]*>/, `<html lang="${lang}" data-page-lang="${lang}" data-page-view="${view}">`)
    .replace(/(href|src)="(css|js|images|favicon\.svg|brand)/g, '$1="/$2')
    // static texts in the chosen language (the interactive site fills them in too)
    .replace(/(data-i18n="(\w+)"[^>]*>)([^<]*)</g, (m, open, k, txt) => open + esc(typeof T(k, lang) === "string" ? T(k, lang) : txt) + "<");
  return h;
}

function write(rel, content) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

/* ---------- Build ---------- */
const sitemap = [];
const alternatesHome = [...LANGS.map((l) => [l, homeUrl(l)]), ["x-default", homeUrl("en")]];
for (const lang of LANGS) {
  const title = `Portugal Travel Routes · ${T("tagline1", lang)} ${T("tagline2", lang)}`;
  const head = headBlock({ lang, title, desc: HOME_DESC[lang], url: homeUrl(lang), alternates: alternatesHome,
    image: `${SITE}/images/og-image.jpg`, imageAlt: OG_ALT[lang], ogType: "website", ld: homeLd(lang) });
  const html = page({ lang, view: "home", head, body: homeBody(lang), root: lang === "en" });
  write(lang === "en" ? "index.html" : `${lang}/index.html`, html);
  sitemap.push({ loc: homeUrl(lang), alt: alternatesHome });
}
for (const r of ROUTES) {
  const alternates = [...LANGS.map((l) => [l, routeUrl(l, r.id)]), ["x-default", routeUrl("en", r.id)]];
  for (const lang of LANGS) {
    const title = `${L(r.title, lang)} · ${r.days} ${T("days", lang)} · Portugal Travel Routes`;
    const desc = short(`${L(r.tagline, lang)}. ${L(r.summary, lang)}`);
    const head = headBlock({ lang, title, desc, url: routeUrl(lang, r.id), alternates,
      image: photoUrl(r.photo), imageAlt: L(r.title, lang), ogType: "article", ld: routeLd(r, lang) });
    write(`${lang === "en" ? "" : lang + "/"}route/${r.id}/index.html`, page({ lang, view: `route-${r.id}`, head, body: routeBody(r, lang) }));
    sitemap.push({ loc: routeUrl(lang, r.id), alt: alternates });
  }
}
// Remove pages of routes that no longer exist
for (const lang of LANGS) {
  const dir = path.join(ROOT, lang === "en" ? "" : lang, "route");
  if (!fs.existsSync(dir)) continue;
  for (const id of fs.readdirSync(dir)) if (!ROUTES.some((r) => r.id === id)) fs.rmSync(path.join(dir, id), { recursive: true });
}

const today = new Date().toISOString().slice(0, 10);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemap.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
${u.alt.map(([l, h]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join("\n")}
  </url>`).join("\n")}
</urlset>
`);
console.log(`Built ${sitemap.length} pages (${LANGS.length} home pages and ${ROUTES.length} routes × ${LANGS.length} languages) and sitemap.xml`);
