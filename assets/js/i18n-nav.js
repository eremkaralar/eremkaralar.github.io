// Language support for the navbar.
// The navbar is rendered by the theme gem in English. On /de/, /fr/ and /tr/ pages this script
// points the menu links at the translated pages and translates their labels. On every page it makes
// the language menu (EN / DE / FR / TR) keep the current subpage (e.g. /experiences/ -> /de/experiences/).
(function () {
  var LANGS = ["en", "de", "fr", "tr"];
  var LABELS = {
    de: {
      "/": "über mich",
      "/experiences/": "Erfahrung",
      "/publications/": "Publikationen",
      "/projects/": "Projekte",
      "/repositories/": "Repositories",
    },
    fr: { "/": "à propos", "/experiences/": "expériences", "/publications/": "publications", "/projects/": "projets", "/repositories/": "dépôts" },
    tr: { "/": "hakkımda", "/experiences/": "deneyimler", "/publications/": "yayınlar", "/projects/": "projeler", "/repositories/": "repolar" },
  };
  var TRANSLATED = ["/", "/experiences/", "/publications/", "/projects/", "/repositories/", "/updates/"];

  function run() {
    var nav = document.getElementById("navbar");
    if (!nav) return;
    var path = window.location.pathname;
    var lang = "en";
    var sub = path;
    LANGS.forEach(function (l) {
      if (l !== "en" && (path === "/" + l + "/" || path.indexOf("/" + l + "/") === 0)) {
        lang = l;
        sub = path.slice(l.length + 1) || "/";
      }
    });
    // Subpages without a translation fall back to the language's home page.
    var isTranslated = TRANSLATED.indexOf(sub) !== -1 || sub.indexOf("/projects/") === 0;

    // Language menu: the navbar dropdown whose entries point at "/", "/de/", "/fr/" and "/tr/".
    var langLink = nav.querySelector('.dropdown-menu a.dropdown-item[href="/de/"]');
    if (langLink) {
      var dropdown = langLink.closest(".nav-item.dropdown");
      dropdown.classList.add("lang-menu");
      var toggle = dropdown.querySelector(".dropdown-toggle");
      var srOnly = toggle.querySelector(".sr-only");
      toggle.textContent = lang.toUpperCase();
      if (srOnly) toggle.appendChild(srOnly);
      toggle.setAttribute("title", "Language");
      toggle.setAttribute("aria-label", "Language: " + lang.toUpperCase());
      dropdown.classList.remove("active");
      var target = isTranslated ? sub : "/";
      dropdown.querySelectorAll("a.dropdown-item").forEach(function (item) {
        var href = item.getAttribute("href");
        var l = href === "/" ? "en" : href.replace(/\//g, "");
        if (LANGS.indexOf(l) === -1) return;
        item.setAttribute("href", l === "en" ? target : "/" + l + target);
        item.setAttribute("lang", l);
        item.setAttribute("hreflang", l);
        item.classList.toggle("active", l === lang);
      });
    }

    if (lang === "en") return;

    // Menu links and labels on translated pages.
    var labels = LABELS[lang];
    nav.querySelectorAll(".nav-item:not(.dropdown) > a.nav-link").forEach(function (link) {
      var href = link.getAttribute("href");
      if (!labels[href]) return;
      var current = link.querySelector(".sr-only");
      link.textContent = labels[href];
      if (current) link.appendChild(current);
      link.setAttribute("href", "/" + lang + href);
      var item = link.closest(".nav-item");
      item.classList.add("nav-main");
      var active = href === "/" ? sub === "/" : sub.indexOf(href) === 0;
      item.classList.toggle("active", active);
    });
    var brand = nav.querySelector("a.navbar-brand");
    if (brand) brand.setAttribute("href", "/" + lang + "/");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
