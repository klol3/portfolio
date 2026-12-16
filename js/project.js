/* ============================================================
   PROJECT — renders a single project case-study page
   (project.html?slug=<slug>). Content comes from js/data.js.
   Five sections, in order: Problem & Requirements,
   Design & Iteration, Analysis & Prototyping,
   Testing & Results, What I'd Improve Next.
   Shared helpers live in js/common.js — load it first.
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
    $("#navLinks").innerHTML = D.nav
      .map(
        (n) =>
          '<a class="nav-link' + (n.id === "projects" ? " active" : "") + '" href="index.html#' + esc(n.id) + '">' +
          esc(n.label) + "</a>"
      )
      .join("");
    $("#navLogo").textContent = D.name;
    $("#navLogo").setAttribute("href", "index.html");
  }

  /* ---------- blocks ---------- */
  function constraintsHTML(constraints) {
    if (!constraints || !constraints.length) return "";
    return (
      '<ul class="constraint-list">' +
      constraints
        .map(
          (c) =>
            '<li class="constraint-item"><span class="constraint-label">' + esc(c.label) + "</span><p>" + esc(c.text) + "</p></li>"
        )
        .join("") +
      "</ul>"
    );
  }

  function buildsHTML(builds) {
    if (!builds || !builds.length) return "";
    return (
      '<dl class="build-list">' +
      builds
        .map(
          (b) =>
            '<div class="build-row"><dt>' +
            esc(b.ratio) +
            "</dt><dd><h3>" +
            esc(b.title) +
            '</h3><p class="build-use">' +
            esc(b.use) +
            "</p><p>" +
            esc(b.text) +
            "</p></dd></div>"
        )
        .join("") +
      "</dl>"
    );
  }

  function tablesHTML(tables) {
    if (!tables || !tables.length) return "";
    return tables
      .map(function (t) {
        const align = t.align || [];
        const strong = t.strongRows || [];
        const head =
          "<thead><tr>" +
          (t.columns || [])
            .map(function (c, i) {
              const right = (align[i] || (i ? "right" : "left")) === "right";
              return '<th scope="col"' + (right ? ' class="is-num"' : "") + ">" + esc(c) + "</th>";
            })
            .join("") +
          "</tr></thead>";
        const body =
          "<tbody>" +
          (t.rows || [])
            .map(function (row, ri) {
              const cls = [];
              if (strong.indexOf(ri) >= 0) cls.push("is-strong");
              if (strong.length && ri === strong[0]) cls.push("is-group-start");
              return (
                '<tr' +
                (cls.length ? ' class="' + cls.join(" ") + '"' : "") +
                ">" +
                row
                  .map(function (cell, ci) {
                    const isObj = cell && typeof cell === "object";
                    const text = isObj ? cell.text : cell;
                    const right = (align[ci] || (ci ? "right" : "left")) === "right";
                    const tone = isObj && cell.tone ? " is-" + cell.tone : "";
                    if (ci === 0) return '<th scope="row">' + esc(text) + "</th>";
                    return '<td class="' + (right ? "is-num" : "is-text") + tone + '">' + esc(text) + "</td>";
                  })
                  .join("") +
                "</tr>"
              );
            })
            .join("") +
          "</tbody>";
        return (
          '<figure class="p-table-block">' +
          (t.title ? '<p class="p-table-title">' + esc(t.title) + "</p>" : "") +
          '<div class="p-table-wrap"><table class="p-table">' +
          head +
          body +
          "</table></div>" +
          (t.caption ? "<figcaption>" + esc(t.caption) + "</figcaption>" : "") +
          "</figure>"
        );
      })
      .join("");
  }

  function figuresHTML(figures, title) {
    if (!figures || !figures.length) return "";
    return (
      '<div class="p-figures' + (figures.length === 1 ? " p-figures--single" : "") + '">' +
      figures
        .map(
          (f) =>
            '<figure class="p-figure">' +
            imgSlot(D.images, f.imageKey, title + " — " + (f.caption || "figure")).outerHTML +
            (f.caption ? "<figcaption>" + esc(f.caption) + "</figcaption>" : "") +
            "</figure>"
        )
        .join("") +
      "</div>"
    );
  }

  function decisionsHTML(decisions) {
    if (!decisions || !decisions.length) return "";
    return (
      '<ol class="decision-list">' +
      decisions
        .map(
          (d) =>
            '<li class="decision-item"><h3>' + esc(d.title) + "</h3><p>" + esc(d.text) + "</p>" +
            (d.rejected ? '<p class="decision-tradeoff"><strong>Rejected:</strong> ' + esc(d.rejected) + "</p>" : "") +
            (d.tradeoff ? '<p class="decision-tradeoff"><strong>Trade-off:</strong> ' + esc(d.tradeoff) + "</p>" : "") +
            "</li>"
        )
        .join("") +
      "</ol>"
    );
  }

  function resultsHTML(results) {
    if (!results || !results.length) return "";
    return (
      '<div class="result-grid">' +
      results
        .map(
          (r) =>
            '<div class="result"><span class="result-value">' + esc(r.value) + '</span><span class="result-label">' + esc(r.label) + "</span></div>"
        )
        .join("") +
      "</div>"
    );
  }

  /* ---------- render: page ---------- */
  function renderPage() {
    const root = $("#projectPage");
    if (!project) {
      document.title = "Project not found — " + D.name;
      root.innerHTML =
        '<div class="container p-notfound">' +
        '<p class="section-label"><span>404</span>Not found</p>' +
        '<h1 class="p-title">Project not found</h1>' +
        '<p>No project matches <code class="inline-code">' + esc(slug || "(no slug given)") + "</code>.</p>" +
        '<a class="btn" href="index.html#projects">Back to projects<span class="btn-icon">' + I.left + "</span></a>" +
        "</div>";
      return;
    }

    document.title = project.title + " — " + D.name;
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", project.subtitle + " — " + project.title + " case study by " + D.name);

    const d = project.detail || {};
    const meta = d.meta || [];
    const prev = D.projects[(idx - 1 + D.projects.length) % D.projects.length];
    const next = D.projects[(idx + 1) % D.projects.length];

    /* five numbered sections, in order, only when they have content */
    let n = 0;
    const blocks = [];
    const add = (title, body) => {
      blocks.push(
        '<section class="p-section reveal"><h2><span class="p-label">' +
          String(++n).padStart(2, "0") +
          "</span>" +
          title +
          '</h2><div class="p-section-body">' +
          body +
          "</div></section>"
      );
    };

    if (d.problem) {
      add(
        "Problem &amp; Requirements",
        (d.problem.text ? "<p>" + esc(d.problem.text) + "</p>" : "") + constraintsHTML(d.problem.constraints)
      );
    }
    if (d.design) {
      add(
        "Design &amp; Iteration",
        (d.design.text ? "<p>" + esc(d.design.text) + "</p>" : "") +
          buildsHTML(d.design.builds) +
          figuresHTML(d.design.figures, project.title) +
          decisionsHTML(d.design.decisions)
      );
    }
    if (d.analysis) {
      add(
        "Analysis &amp; Prototyping",
        (d.analysis.text ? "<p>" + esc(d.analysis.text) + "</p>" : "") +
          tablesHTML(d.analysis.tables) +
          figuresHTML(d.analysis.figures, project.title)
      );
    }
    if (d.testing) {
      add(
        "Testing &amp; Results",
        (d.testing.text ? "<p>" + esc(d.testing.text) + "</p>" : "") +
          tablesHTML(d.testing.tables) +
          figuresHTML(d.testing.figures, project.title) +
          resultsHTML(d.testing.results)
      );
    }
    if (d.improve) add("What I'd Improve Next", "<p>" + esc(d.improve) + "</p>");

    root.innerHTML =
      '<div class="container">' +
      '<a class="breadcrumb reveal" href="index.html#projects">' + I.left + "All projects</a>" +

      /* header */
      '<header class="p-head reveal">' +
      '<p class="p-sub">' + esc(project.subtitle) + "</p>" +
      '<h1 class="p-title">' + esc(project.title) + "</h1>" +
      '<div class="p-tags">' + project.tags.map((t) => '<span class="chip">' + esc(t) + "</span>").join("") + "</div>" +
      '<div class="p-meta">' +
      meta
        .map(
          (m) => '<div class="meta-chip"><strong>' + esc(m.label) + "</strong><span>" + esc(m.value) + "</span></div>"
        )
        .join("") +
      "</div>" +
      "</header>" +

      /* hero image */
      '<div class="p-hero-img reveal">' + imgSlot(D.images, project.imageKey, project.title).outerHTML + "</div>" +

      blocks.join("") +

      /* prev / next */
      '<nav class="p-nextnav reveal" aria-label="More projects">' +
      '<a class="p-next" href="project.html?slug=' + esc(prev.slug) + '">' +
      '<span class="p-next-label">Previous</span>' +
      '<span class="p-next-title">' + esc(prev.title) + "</span>" +
      "</a>" +
      '<a class="p-next p-next--right" href="project.html?slug=' + esc(next.slug) + '">' +
      '<span class="p-next-label">Next</span>' +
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
  prepareImages();
  initMobileNav();
  initReveal();
  initToTop();
})();
