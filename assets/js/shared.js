/* Hempon Downloads 2.0 — shared progressive enhancements (M1–M3). */
(function () {
  "use strict";
  var currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  var pageType = document.body ? (document.body.getAttribute("data-page") || "page") : "page";

  function capture(eventName, properties) {
    if (!window.posthog || typeof window.posthog.capture !== "function") return;
    try { window.posthog.capture(eventName, properties || {}); }
    catch (_error) { /* Analytics must never interrupt a user action. */ }
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Mark exact local routes and same-page catalogue/service destinations.
  document.querySelectorAll("header a[href], footer a[href]").forEach(function (link) {
    var rawHref = link.getAttribute("href");
    if (!rawHref || /^(mailto:|tel:|javascript:)/i.test(rawHref)) return;
    var url;
    try { url = new URL(rawHref, window.location.origin); } catch (_error) { return; }
    if (url.origin !== window.location.origin) return;
    var targetPath = url.pathname.replace(/\/+$/, "") || "/";
    var current = (targetPath === currentPath && !url.hash) ||
      (currentPath === "/" && url.hash === "#apps") ||
      (currentPath === "/website-creation" && url.hash === "#enquiry");
    if (current) { link.classList.add("is-current"); link.setAttribute("aria-current", "page"); }
  });

  // Safe external-link defaults for every new-tab destination.
  document.querySelectorAll('a[target="_blank"]').forEach(function (link) {
    var rel = (link.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
    ["noopener", "noreferrer"].forEach(function (token) { if (rel.indexOf(token) === -1) rel.push(token); });
    link.setAttribute("rel", rel.join(" "));
  });

  // Floating glass navigation: sticky scroll state and accessible mobile disclosure.
  var siteHeader = document.querySelector("[data-site-header]");
  if (siteHeader) {
    var menuToggle = siteHeader.querySelector(".hg-menu-toggle");
    var mobilePanel = siteHeader.querySelector("#hg-mobile-navigation");
    function setMenuOpen(open, restoreFocus) {
      if (!menuToggle || !mobilePanel) return;
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      mobilePanel.hidden = !open;
      if (!open && restoreFocus) menuToggle.focus();
    }
    if (menuToggle && mobilePanel) {
      menuToggle.addEventListener("click", function () {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true", false);
      });
      mobilePanel.addEventListener("click", function (event) {
        if (event.target.closest && event.target.closest("a[href]")) setMenuOpen(false, false);
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") setMenuOpen(false, true);
      });
      document.addEventListener("click", function (event) {
        if (menuToggle.getAttribute("aria-expanded") === "true" && !siteHeader.contains(event.target)) setMenuOpen(false, false);
      });
      window.addEventListener("resize", function () {
        if (window.matchMedia && window.matchMedia("(min-width: 861px)").matches) setMenuOpen(false, false);
      }, { passive: true });
    }
    var scrollTicking = false;
    function updateHeaderScrollState() {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 24);
      scrollTicking = false;
    }
    updateHeaderScrollState();
    window.addEventListener("scroll", function () {
      if (scrollTicking) return;
      scrollTicking = true;
      window.requestAnimationFrame(updateHeaderScrollState);
    }, { passive: true });
  }

  // Accessible catalogue search and platform filters (progressive enhancement).
  var catalogue = document.querySelector("[data-catalogue]");
  if (catalogue) {
    var controls = catalogue.querySelector(".catalogue-tools");
    var cards = Array.prototype.slice.call(catalogue.querySelectorAll(".app-card"));
    var search = catalogue.querySelector("[data-catalogue-search]");
    var filters = Array.prototype.slice.call(catalogue.querySelectorAll("[data-filter]"));
    var empty = catalogue.querySelector("[data-catalogue-empty]");
    var resultCount = catalogue.querySelector("[data-catalogue-count]");
    var activeFilter = "all";
    function updateCatalogue() {
      var query = (search && search.value || "").trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var platform = (card.getAttribute("data-platform") || "").split(/\s+/);
        var show = (activeFilter === "all" || platform.indexOf(activeFilter) !== -1) &&
          (!query || card.textContent.toLowerCase().indexOf(query) !== -1);
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (empty) empty.classList.toggle("is-visible", visible === 0);
      if (resultCount) resultCount.textContent = visible === 0 ? "No matching products or services." : "Showing " + visible + " of " + cards.length + " products and services.";
      return visible;
    }
    filters.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-filter") || "all";
        filters.forEach(function (item) { item.setAttribute("aria-pressed", item === button ? "true" : "false"); });
        capture("downloads_catalogue_filter_selected", { filter: activeFilter, visible_products: updateCatalogue(), page_path: window.location.pathname });
      });
    });
    if (search) {
      search.addEventListener("input", updateCatalogue);
      search.addEventListener("change", function () {
        var length = (search.value || "").trim().length;
        if (length) capture("downloads_catalogue_search_used", { query_length: length, visible_products: updateCatalogue(), page_path: window.location.pathname });
      });
      search.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && (search.value || "").trim()) capture("downloads_catalogue_search_submitted", { query_length: search.value.trim().length, visible_products: updateCatalogue(), page_path: window.location.pathname });
      });
    }
    if (controls) controls.hidden = false;
    updateCatalogue();
  }

  // Funnel events are intent-level; a click is never reported as a completed download/install.
  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    var href = link.href || "";
    var card = link.closest("[data-app]");
    var app = link.getAttribute("data-posthog-app") || (card && card.getAttribute("data-app")) || document.title;
    var placement = link.closest("[data-site-header]") ? "navigation" : (link.closest("footer") ? "footer" : (link.classList.contains("button") ? "primary_content" : "content"));
    if (link.hasAttribute("data-nav-link")) capture("downloads_navigation_clicked", { label: link.getAttribute("data-nav-link"), destination: href, placement: placement, page_path: window.location.pathname });
    if (link.hasAttribute("data-app")) capture("downloads_product_discovered", { app: link.getAttribute("data-app"), destination: href, source_page: window.location.pathname });

    var action = link.getAttribute("data-analytics");
    if (action === "android_download" || /\.apk(?:$|[?#])/i.test(href)) {
      capture("downloads_access_clicked", { app: app, access_type: "android_download", destination: href, placement: placement, page_path: window.location.pathname });
    } else if (action === "web_app_open") {
      capture("downloads_access_clicked", { app: app, access_type: "web_app", destination: href, placement: placement, page_path: window.location.pathname });
    } else if (action === "support_contact") {
      var host = ""; try { host = new URL(href).hostname; } catch (_error) {}
      capture("downloads_support_contact_clicked", { app: app, destination_host: host, page_path: window.location.pathname });
    } else if (action === "portfolio_details") {
      capture("downloads_portfolio_details_opened", { app: app, destination: href, page_path: window.location.pathname });
    } else if (action === "service_enquiry_start") {
      capture("downloads_service_enquiry_started", { destination: href, placement: placement, page_path: window.location.pathname });
    }
    if (action === "release_notes_open") {
      capture("downloads_release_notes_opened", { app: app, destination: href, page_path: window.location.pathname });
    }
    if (link.matches(".install-steps a, [data-install-help]")) {
      capture("downloads_install_help_opened", { app: app, page_path: window.location.pathname });
    }
    if (link.matches(".related-links a")) {
      capture("downloads_related_product_opened", { destination: href, label: (link.textContent || "").trim(), source_page: window.location.pathname });
    }
    if (link.matches(".hg-nav-action, .hg-mobile-action, .button.primary")) {
      capture("downloads_primary_cta_clicked", { label: (link.textContent || "").trim(), app: app, destination: href, placement: placement, page_path: window.location.pathname });
    }
  }, true);

  // Measure enquiry intent without collecting names, emails, phone numbers, or form values.
  var enquiryForm = document.querySelector('[data-analytics-form="website_enquiry"]');
  if (enquiryForm) {
    var enquiryStarted = false;
    enquiryForm.addEventListener("focusin", function () {
      if (enquiryStarted) return;
      enquiryStarted = true;
      capture("downloads_website_enquiry_started", { page_path: window.location.pathname });
    });
    document.addEventListener("submit", function (event) {
      if (event.target === enquiryForm) capture("downloads_website_enquiry_prepared", { form: "website_enquiry", delivery_method: "whatsapp", page_path: window.location.pathname });
    }, true);
  }

  // Measure guidance only when it enters view.
  if ("IntersectionObserver" in window) {
    [
      { selector: ".install-steps", event: "downloads_installation_guide_viewed" },
      { selector: ".web-access-grid", event: "downloads_web_access_guidance_viewed" }
    ].forEach(function (item) {
      var element = document.querySelector(item.selector);
      if (!element) return;
      var sent = false;
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!sent && entry.isIntersecting) {
            sent = true;
            capture(item.event, { app: document.title, page_path: window.location.pathname });
            observer.disconnect();
          }
        });
      }, { threshold: 0.2 });
      observer.observe(element);
    });
  }

  // WhatsApp CTAs: apply a consistent conversion treatment without changing destinations.
  document.querySelectorAll('a[href*="wa.me/"], a[href*="whatsapp.com/"]').forEach(function (link) {
    link.classList.add("whatsapp-cta");
    if (!link.querySelector(".arrow-push-icon")) {
      var arrow = document.createElement("span");
      arrow.className = "arrow-push-icon";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "↗";
      link.appendChild(arrow);
    }
  });

  // Lightweight, once-only scroll and text reveals using IntersectionObserver.
  // Elements are only hidden after JS is running; without IO they remain visible.
  if ("IntersectionObserver" in window && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -48px 0px" });

    function prepareReveal(element, attribute, delay) {
      if (!element || element.hasAttribute(attribute)) return;
      element.setAttribute(attribute, "");
      if (delay) element.style.setProperty(attribute === "data-text-reveal" ? "--text-delay" : "--reveal-delay", delay + "ms");
      revealObserver.observe(element);
    }

    // Hero copy enters in a short editorial sequence; primary actions are not delayed.
    document.querySelectorAll(".hero .eyebrow, .hero h1, .hero .hero-copy, .hero .trust").forEach(function (element, index) {
      prepareReveal(element, "data-text-reveal", Math.min(index * 90, 270));
    });

    // Section headings and explanatory copy reveal before their supporting content.
    document.querySelectorAll("main section, main .section, main .section-panel, main .access-card").forEach(function (section) {
      var heading = section.querySelector(".section-heading, h2, .kicker");
      var copy = section.querySelector(".section-description, .muted, .section-intro");
      if (heading) prepareReveal(heading, "data-text-reveal", 0);
      if (copy && copy !== heading) prepareReveal(copy, "data-text-reveal", 90);
    });

    // Cards and panels receive a restrained stagger for a composed scroll rhythm.
    document.querySelectorAll("main .app-card, main .panel, main .web-access-card, main .access-card, main .feature-card").forEach(function (element, index) {
      prepareReveal(element, "data-scroll-reveal", (index % 4) * 85);
    });
  }

  // PWA events are emitted only by browsers that expose actual install lifecycle events.
  window.addEventListener("beforeinstallprompt", function () { capture("downloads_pwa_install_available", { page_type: pageType, page_path: window.location.pathname }); });
  window.addEventListener("appinstalled", function () { capture("downloads_pwa_installed", { page_type: pageType, page_path: window.location.pathname }); });
  capture("downloads_funnel_page_viewed", { page_type: pageType, page_path: window.location.pathname, page_title: document.title, site_version: "3.0" });
})();
