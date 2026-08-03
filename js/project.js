/* ============================================================
   PROJECT — renders a single project case-study page
   (project.html?slug=<slug>). Content comes from js/data.js.
   Shared helpers ($, esc, icons, imgSlot, initReveal) live in
   js/common.js — load it first.
   ============================================================ */

(function () {
  "use strict";

  const D = typeof PORTFOLIO !== "undefined" ? PORTFOLIO : null;
  if (!D) {
    console.error("PORTFOLIO data not found — check that js/data.js loads before this file.");
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const slug = (params.get("slug") || "").trim().toLowerCase();
  const idx = D.projects.findIndex((p) => (p.slug || "").toLowerCase() === slug);
  const project = idx >= 0 ? D.projects[idx] : null;

  /* ---------- render: nav (links point back to the home page) ---------- */
  function renderNav() {
    const navLinks = $("#navLinks");
    navLinks.innerHTML = D.nav
      .map(
        (n) =>
          '<a class="nav-link' + (n.id === "projects" ? " active" : "") + '" href="index.html#' + esc(n.id) + '">' +
          esc(n.label) + "</a>"
      )
      .join("");
    $("#navLogo").innerHTML = "<span>~/</span>" + esc(D.firstName ? D.firstName.toLowerCase() : "portfolio");
    $("#navLogo").setAttribute("href", "index.html");
  }

  /* ---------- render: page ---------- */
  function renderPage() {
    const root = $("#projectPage");
    if (!project) {
      document.title = "Project not found — " + D.name;
      root.innerHTML =
        '<div class="container p-notfound">' +
        '<span class="eyebrow">// 404</span>' +
        "<h1 class=\"p-title\">Project not found</h1>" +
        '<p>No project matches <code class="inline-code">' + esc(slug || "(no slug given)") + "</code>.</p>" +
        '<a class="btn btn--primary" href="index.html#projects">Back to projects<span class="btn-icon">' + I.left + "</span></a>" +
        "</div>";
      return;
    }

    document.title = project.title + " — " + D.name;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", project.subtitle + " — " + project.title + " case study by " + D.name);
    const d = project.detail || {};
    const steps = d.process || [];
    const meta = d.meta || [];
    const prev = D.projects[(idx - 1 + D.projects.length) % D.projects.length];
    const next = D.projects[(idx + 1) % D.projects.length];

    root.innerHTML =
      '<div class="container">' +
      '<a class="breadcrumb reveal" href="index.html#projects">' + I.left + "All Projects</a>" +

      /* header */
      '<header class="p-head reveal">' +
      '<p class="p-sub">' + esc(project.subtitle) + "</p>" +
      '<h1 class="p-title">' + esc(project.title) + "</h1>" +
      '<div class="p-tags">' + project.tags.map((t) => '<span class="chip">' + esc(t) + "</span>").join("") + "</div>" +
      '<div class="p-meta">' + meta.map((m) => '<div class="meta-chip"><strong>' + esc(m.label) + "</strong><span>" + esc(m.value) + "</span></div>").join("") + "</div>" +
      "</header>" +

      /* hero image */
      '<div class="p-hero-img reveal">' + imgSlot(D.images, project.imageKey, project.title).outerHTML + "</div>" +

      /* overview */
      (d.overview
        ? '<section class="p-section reveal"><h2>Overview</h2><p>' + esc(d.overview) + "</p></section>"
        : "") +

      /* process pipeline */
      (steps.length
        ? '<section class="p-section reveal"><h2>From Ideation to Product</h2>' +
          '<p class="p-section-sub">How this project came together — each step is ready for a photo.</p>' +
          '<div class="pipeline">' +
          steps
            .map(
              (s, i) =>
                '<figure class="pipeline-step reveal">' +
                '<div class="pipeline-img">' + imgSlot(D.images, s.imageKey, project.title + " — " + s.step).outerHTML + "</div>" +
                "<figcaption>" +
                '<span class="pipeline-num">' + String(i + 1).padStart(2, "0") + "</span>" +
                "<h3>" + esc(s.step) + "</h3>" +
                "<p>" + esc(s.text) + "</p>" +
                "</figcaption>" +
                "</figure>"
            )
            .join("") +
          "</div></section>"
        : "") +

      /* highlights */
      '<section class="p-section reveal"><h2>Key Highlights</h2>' +
      '<ul class="p-highlights">' + project.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul></section>" +

      /* prev / next */
      '<nav class="p-nextnav reveal" aria-label="More projects">' +
      '<a class="p-next" href="project.html?slug=' + esc(prev.slug) + '">' +
      '<span class="p-next-label">← Previous</span>' +
      '<span class="p-next-title">' + esc(prev.title) + "</span>" +
      "</a>" +
      '<a class="p-next p-next--right" href="project.html?slug=' + esc(next.slug) + '">' +
      '<span class="p-next-label">Next →</span>' +
      '<span class="p-next-title">' + esc(next.title) + "</span>" +
      "</a>" +
      "</nav>" +
      "</div>";
  }

  /* ---------- render: footer ---------- */
  function renderFooter() {
    $("#year").textContent = new Date().getFullYear();
    const icon = $("#toTopIcon");
    if (icon) icon.innerHTML = I.up;
  }

  /* ---------- mobile nav ---------- */
  function initMobileNav() {
    const toggle = $("#navToggle");
    const links = $$(".nav-link");
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", document.body.classList.contains("nav-open"));
    });
    links.forEach((a) =>
      a.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- back to top ---------- */
  function initToTop() {
    const btn = $("#toTop");
    const onScroll = () => btn.classList.toggle("show", window.scrollY > 640);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- boot ---------- */
  renderNav();
  renderPage();
  renderFooter();
  initMobileNav();
  initReveal();
  initToTop();
})();
