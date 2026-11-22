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
  // Accessible catalogue search and platform filters (progressive enhancement).
  var catalogue = document.querySelector('[data-catalogue]');
  if (catalogue) {
    var controls = catalogue.querySelector('.catalogue-tools');
    var cards = Array.prototype.slice.call(catalogue.querySelectorAll('.app-card'));
    var search = catalogue.querySelector('[data-catalogue-search]');
    var filters = Array.prototype.slice.call(catalogue.querySelectorAll('[data-filter]'));
    var empty = catalogue.querySelector('[data-catalogue-empty]');
    var activeFilter = 'all';
    function updateCatalogue() {
      var query = (search && search.value || '').trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var platform = (card.getAttribute('data-platform') || '').split(/\s+/);
        var matchesPlatform = activeFilter === 'all' || platform.indexOf(activeFilter) !== -1;
        var matchesQuery = !query || card.textContent.toLowerCase().indexOf(query) !== -1;
        var show = matchesPlatform && matchesQuery;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (empty) empty.classList.toggle('is-visible', visible === 0);
    }
    filters.forEach(function (button) {
      button.addEventListener('click', function () {
        activeFilter = button.getAttribute('data-filter') || 'all';
        filters.forEach(function (item) {
          var selected = item === button;
          item.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        updateCatalogue();
      });
    });
    if (search) search.addEventListener('input', updateCatalogue);
    if (controls) controls.hidden = false;
    updateCatalogue();
  }

})();
