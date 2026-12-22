/* Adds the translations in window.CONTENT (content-es*.js, content-fr*.js) to the places,
   routes and legal texts. Keys look like "places.lisboa.stay.0.t" or "routes.<id>.advice.2". */
(function () {
  const root = { places: window.PLACES || {}, legal: window.LEGAL || {}, routes: {} };
  (window.ROUTES || []).forEach((r) => (root.routes[r.id] = r));
  const missing = [];
  for (const [lang, texts] of Object.entries(window.CONTENT || {})) {
    if (lang.startsWith("_")) continue;
    for (const [key, value] of Object.entries(texts)) {
      let o = root;
      for (const part of key.split(".")) { o = o == null ? o : o[part]; }
      if (o && typeof o === "object") o[lang] = value;
      else missing.push(key);
    }
  }
  if (missing.length && window.console) console.warn("Translations without a matching text:", missing);
})();
