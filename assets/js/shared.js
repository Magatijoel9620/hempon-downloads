/* Hempon Downloads 2.0 — shared progressive enhancements (M1). */
(function () {
  "use strict";

  var currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  // Keep the copyright year current without requiring page-specific snippets.
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Mark links to the current page for assistive technology and shared styling.
  document.querySelectorAll("header a[href], footer a[href]").forEach(function (link) {
    var rawHref = link.getAttribute("href");
    if (!rawHref || rawHref.charAt(0) === "#" || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;

    var url;
    try {
      url = new URL(rawHref, window.location.origin);
    } catch (_error) {
      return;
    }

    if (url.origin === window.location.origin) {
      var targetPath = url.pathname.replace(/\/+$/, "") || "/";
      if (targetPath === currentPath && !url.hash) {
        link.classList.add("is-current");
        link.setAttribute("aria-current", "page");
      }
    }
  });

  // Enforce safe rel values for any external link opened in a new tab.
  document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
    var rel = (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
    ["noopener"].forEach(function (token) {
      if (rel.indexOf(token) === -1) rel.push(token);
    });
    link.setAttribute("rel", rel.join(" "));
  });
})();
