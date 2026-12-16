/* ============================================================
   MAIN — renders every section from js/data.js and wires up
   interactions (nav, scroll reveals, active links).
   Shared helpers ($, esc, icons, imgSlot, initReveal) live in
   js/common.js — load it first.
   ============================================================ */

(function () {
  "use strict";

  /* top-level const in data.js lives in the global lexical scope:
     accessible as bare `PORTFOLIO`, not as window.PORTFOLIO */
  const D = typeof PORTFOLIO !== "undefined" ? PORTFOLIO : null;
  if (!D) {
    console.error("PORTFOLIO data not found — check that js/data.js loads before this file.");
    return;
  }

  const slugOf = (p) => p.slug || kebab(p.title);
  const projectHref = (p) => "project.html?slug=" + encodeURIComponent(slugOf(p));

  /* ---------- render: nav ---------- */
  function renderNav() {
    $("#navLinks").innerHTML = D.nav
      .map((n) => '<a class="nav-link" href="#' + esc(n.id) + '">' + esc(n.label) + "</a>")
      .join("");
    $("#navLogo").textContent = D.name;
  }

  /* ---------- render: hero ---------- */
  function renderHero() {
    const h = D.hero;
    const titles = (D.titles || []).join(" · ");
    $("#hero").innerHTML =
      '<div class="container">' +
      '<div class="hero-grid">' +
      '<div class="hero-main reveal">' +
      '<p class="hero-kicker">' + esc(h.kicker) + "</p>" +
      '<h1 class="hero-name">' + esc(D.name) + "</h1>" +
      '<p class="hero-role">' + esc(titles) + "</p>" +
      '<p class="hero-tagline">' + esc(D.tagline) + "</p>" +
      '<div class="hero-cta">' +
      '<a class="btn" href="' + esc(h.ctaPrimary.href) + '">' + esc(h.ctaPrimary.label) +
      '<span class="btn-icon">' + I.arrow + "</span></a>" +
      '<a class="btn btn--text" href="' + esc(h.ctaSecondary.href) + '">' + esc(h.ctaSecondary.label) + "</a>" +
      "</div>" +
      '<p class="hero-status">' + esc(h.status) + "</p>" +
      "</div>" +
      '<figure class="hero-side reveal">' +
      imgSlot(D.images, "portrait", "Portrait of " + D.name, "portrait").outerHTML +
      "<figcaption>Goleta, California</figcaption>" +
      "</figure>" +
      "</div>" +
      '<dl class="hero-facts reveal">' +
      '<div><dt>Based in</dt><dd>' + esc(D.location) + "</dd></div>" +
      '<div><dt>Studying</dt><dd>B.S. Mechanical Engineering, UC Santa Barbara</dd></div>' +
      '<div><dt>Currently</dt><dd>Hawkes Lab and Gaucho Racing</dd></div>' +
      "</dl>" +
      "</div>";
  }

  /* ---------- render: about ---------- */
  function renderAbout() {
    const facts = [
      ["Based in", D.location],
      ["Education", "UCSB · B.S. Mechanical Engineering"],
      ["Focus", "Autonomous, soft, and physical robotics"],
    ];
    $("#aboutBody").innerHTML =
      '<div class="about-grid">' +
      '<div class="about-media reveal">' + imgSlot(D.images, "about", "Kaustubh at work").outerHTML + "</div>" +
      '<div class="about-text">' +
      '<p class="about-intro reveal">' + esc(D.about.intro) + "</p>" +
      D.about.paragraphs.map((p) => '<p class="reveal">' + esc(p) + "</p>").join("") +
      '<div class="about-facts reveal">' +
      facts
        .map(
          (f) =>
            '<div class="fact-row"><span class="fact-label">' + esc(f[0]) + "</span><span>" + esc(f[1]) + "</span></div>"
        )
        .join("") +
      "</div>" +
      "</div>" +
      "</div>";
  }

  /* ---------- render: skills ---------- */
  function renderSkills() {
    $("#skillsBody").innerHTML = D.skills
      .map(
        (g) =>
          '<div class="skill-row reveal">' +
          "<h3>" + esc(g.category) + "</h3>" +
          '<p class="skill-items">' + g.items.map(esc).join(" · ") + "</p>" +
          "</div>"
      )
      .join("");
  }

  /* ---------- render: experience ---------- */
  function renderExperience() {
    $("#experienceBody").innerHTML = D.experience
      .map(
        (e) =>
          '<article class="exp-item reveal">' +
          '<div class="exp-when">' +
          '<span class="exp-period">' + esc(e.period) + "</span>" +
          '<span class="exp-loc">' + esc(e.location) + "</span>" +
          "</div>" +
          '<div class="exp-body">' +
          '<h3 class="exp-role">' + esc(e.role) + "</h3>" +
          '<p class="exp-org">' + esc(e.org) + "</p>" +
          '<ul class="exp-bullets">' + e.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>" +
          (e.tag ? '<span class="exp-tag">' + esc(e.tag) + "</span>" : "") +
          "</div>" +
          "</article>"
      )
      .join("");
  }

  /* ---------- render: projects ---------- */
  function renderProjects() {
    $("#projectsBody").innerHTML = D.projects
      .map(
        (p, i) =>
          '<article class="project-row reveal' + (i % 2 === 1 ? " project-row--flip" : "") + '">' +
          '<a class="project-figure" href="' + esc(projectHref(p)) + '" aria-label="' + esc(p.title) + ' — case study">' +
          imgSlot(D.images, p.imageKey, p.title).outerHTML +
          "</a>" +
          '<div class="project-info">' +
          '<span class="project-num">' + String(i + 1).padStart(2, "0") + "</span>" +
          '<p class="project-sub">' + esc(p.subtitle) + "</p>" +
          '<h3 class="project-title"><a class="project-title-link" href="' + esc(projectHref(p)) + '">' + esc(p.title) + "</a></h3>" +
          '<p class="project-desc">' + esc(p.description) + "</p>" +
          '<ul class="project-bullets">' + p.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>" +
          '<div class="project-tags">' + p.tags.map((t) => '<span class="chip chip--sm">' + esc(t) + "</span>").join("") + "</div>" +
          '<a class="project-link" href="' + esc(projectHref(p)) + '">Read case study <span class="project-link-arrow">' + I.arrow + "</span></a>" +
          "</div>" +
          "</article>"
      )
      .join("");
  }

  /* ---------- render: education + awards ---------- */
  function renderEducation() {
    $("#educationBody").innerHTML =
      '<div class="edu-grid">' +
      D.education
        .map(
          (e) =>
            '<article class="edu-item reveal">' +
            '<div class="edu-head"><h3>' + esc(e.degree) + "</h3><span class=\"edu-period\">" + esc(e.period) + "</span></div>" +
            '<p class="edu-school">' + esc(e.school) + "<span> · " + esc(e.location) + "</span></p>" +
            '<ul class="edu-details">' + e.details.map((d) => "<li>" + esc(d) + "</li>").join("") + "</ul>" +
            "</article>"
        )
        .join("") +
      "</div>" +
      '<div class="awards-block reveal">' +
      '<h3 class="awards-title">Awards and other work</h3>' +
      '<ul class="awards-list">' +
      D.awards
        .map(
          (a) =>
            '<li class="award-item"><strong>' + esc(a.title) + "</strong><span>" + esc(a.description) + "</span></li>"
        )
        .join("") +
      "</ul>" +
      "</div>";
  }

  /* ---------- render: contact ---------- */
  function renderContact() {
    const rows = [
      { label: "Email", value: D.email, href: "mailto:" + D.email },
      { label: "UCSB email", value: D.emailSecondary, href: "mailto:" + D.emailSecondary },
      { label: "LinkedIn", value: D.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: D.linkedin, external: true },
      { label: "Phone", value: D.phone, href: D.phoneHref },
      { label: "Based in", value: D.location, href: null },
    ];
    const sub = $("#contactSub");
    if (sub) sub.textContent = D.contact.sub;
    $("#contactBody").innerHTML =
      '<div class="contact-links">' +
      rows
        .map(
          (r) =>
            '<div class="contact-row">' +
            '<span class="contact-label">' + esc(r.label) + "</span>" +
            (r.href
              ? '<a class="contact-value" href="' + esc(r.href) + '"' +
                (r.external ? ' target="_blank" rel="noopener"' : "") + ">" + esc(r.value) + "</a>"
              : '<span class="contact-value">' + esc(r.value) + "</span>") +
            "</div>"
        )
        .join("") +
      "</div>";
  }

  /* ---------- render: footer ---------- */
  function renderFooter() {
    $("#year").textContent = new Date().getFullYear();
    const icon = $("#toTopIcon");
    if (icon) icon.innerHTML = I.up;
  }

  /* ---------- active nav link on scroll ---------- */
  function initNavSpy() {
    const sections = ["hero"].concat(D.nav.map((n) => n.id));
    const map = {};
    sections.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) map[id] = sec;
    });
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          $$(".nav-link").forEach((a) => {
            a.classList.remove("active");
            a.removeAttribute("aria-current");
          });
          const id = en.target.id;
          const link = $('.nav-link[href="#' + id + '"]');
          if (link) {
            link.classList.add("active");
            link.setAttribute("aria-current", "true");
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    Object.values(map).forEach((sec) => io.observe(sec));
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
  renderHero();
  renderAbout();
  renderSkills();
  renderExperience();
  renderProjects();
  renderEducation();
  renderContact();
  renderFooter();

  prepareImages();
  initReveal();
  initNavSpy();
  initMobileNav();
  initToTop();
})();
