/* ============================================================
   MAIN — renders every section from js/data.js and wires up
   interactions (nav, terminal typing, scroll reveals, image slots).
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

  /* ---------- render: nav ---------- */
  function renderNav() {
    const navLinks = $("#navLinks");
    navLinks.innerHTML = D.nav
      .map((n) => '<a class="nav-link" href="#' + esc(n.id) + '">' + esc(n.label) + "</a>")
      .join("");
    $("#navLogo").innerHTML = "<span>~/</span>" + esc(D.firstName ? D.firstName.toLowerCase() : "portfolio");
  }

  /* ---------- render: hero ---------- */
  function renderHero() {
    const h = D.hero;
    $("#hero").innerHTML =
      '<div class="hero-grid">' +
      '<div class="hero-main reveal">' +
      '<span class="eyebrow">' + esc(h.kicker) + "</span>" +
      "<h1 class=\"hero-name\">" + esc(D.name) + "</h1>" +
      (D.titles || [])
        .map(function (t, i) {
          return (
            '<p class="hero-title' + (i > 0 ? " hero-title--sub" : "") + '">' +
            esc(t) +
            "</p>"
          );
        })
        .join("") +
      '<p class="hero-tagline">' + esc(D.tagline) + "</p>" +
      '<div class="hero-cta">' +
      '<a class="btn btn--primary" href="' + esc(h.ctaPrimary.href) + '">' + esc(h.ctaPrimary.label) + "<span class=\"btn-icon\">" + I.arrow + "</span></a>" +
      '<a class="btn btn--ghost" href="' + esc(h.ctaSecondary.href) + '">' + esc(h.ctaSecondary.label) + "</a>" +
      "</div>" +
      '<p class="hero-status"><span class="status-dot"></span>' + esc(h.status) + "</p>" +
      "</div>" +
      '<div class="hero-side reveal">' +
      '<div class="portrait-frame">' + imgSlot(D.images, "portrait", "Portrait of " + D.name, "portrait").outerHTML + "</div>" +
      "</div>" +
      "</div>" +
      '<div class="terminal reveal">' +
      '<div class="terminal-bar">' +
      '<span class="t-dot t-dot--r"></span><span class="t-dot t-dot--y"></span><span class="t-dot t-dot--g"></span>' +
      '<span class="terminal-title">kaustubh@portfolio: ~</span>' +
      "</div>" +
      '<div class="terminal-body" id="terminalBody" aria-live="off"></div>' +
      "</div>";
  }

  /* ---------- render: about ---------- */
  function renderAbout() {
    $("#aboutBody").innerHTML =
      '<div class="about-grid">' +
      '<div class="about-media reveal">' + imgSlot(D.images, "about", "Kaustubh at work").outerHTML + "</div>" +
      '<div class="about-text">' +
      '<p class="about-intro reveal">' + esc(D.about.intro) + "</p>" +
      D.about.paragraphs.map((p) => '<p class="reveal">' + esc(p) + "</p>").join("") +
      '<div class="about-meta reveal">' +
      '<div class="meta-chip"><strong>Location</strong><span>' + esc(D.location) + "</span></div>" +
      '<div class="meta-chip"><strong>Education</strong><span>UCSB · B.S. Mechanical Engineering</span></div>' +
      '<div class="meta-chip"><strong>Focus</strong><span>Autonomous · Soft · Physical Robotics</span></div>' +
      "</div>" +
      "</div>" +
      "</div>";
  }

  /* ---------- render: skills ---------- */
  function renderSkills() {
    $("#skillsBody").innerHTML =
      '<div class="skills-grid">' +
      D.skills
        .map(
          (g) =>
            '<div class="skill-card reveal">' +
            '<div class="skill-head"><span class="skill-icon">' + (I[g.icon] || I.cad) + "</span><h3>" + esc(g.category) + "</h3></div>" +
            '<div class="chips">' + g.items.map((it) => '<span class="chip">' + esc(it) + "</span>").join("") + "</div>" +
            "</div>"
        )
        .join("") +
      "</div>";
  }

  /* ---------- render: experience ---------- */
  function renderExperience() {
    $("#experienceBody").innerHTML =
      '<div class="timeline">' +
      D.experience
        .map(
          (e) =>
            '<article class="tl-item reveal">' +
            '<div class="tl-head">' +
            "<div><h3 class=\"tl-role\">" + esc(e.role) + "</h3>" +
            '<p class="tl-org">' + esc(e.org) + '<span class="tl-loc"> · ' + esc(e.location) + "</span></p></div>" +
            '<span class="tl-period">' + esc(e.period) + "</span>" +
            "</div>" +
            '<ul class="tl-bullets">' + e.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>" +
            (e.tag ? '<span class="tl-tag">' + esc(e.tag) + "</span>" : "") +
            "</article>"
        )
        .join("") +
      "</div>";
  }

  /* ---------- render: projects ---------- */
  function renderProjects() {
    const slugOf = (p) => p.slug || kebab(p.title);
    $("#projectsBody").innerHTML =
      '<div class="projects-grid">' +
      D.projects
        .map(
          (p) =>
            '<article class="project-card reveal">' +
            '<a class="project-card-img-link" href="project.html?slug=' + esc(slugOf(p)) + '" aria-label="' + esc(p.title) + ' — case study">' +
            imgSlot(D.images, p.imageKey, p.title).outerHTML +
            "</a>" +
            '<div class="project-body">' +
            '<p class="project-sub">' + esc(p.subtitle) + "</p>" +
            '<h3 class="project-title"><a class="project-title-link" href="project.html?slug=' + esc(slugOf(p)) + '">' + esc(p.title) + "</a></h3>" +
            '<p class="project-desc">' + esc(p.description) + "</p>" +
            '<ul class="project-bullets">' + p.bullets.map((b) => "<li>" + esc(b) + "</li>").join("") + "</ul>" +
            '<div class="project-tags">' + p.tags.map((t) => '<span class="chip chip--sm">' + esc(t) + "</span>").join("") + "</div>" +
            '<a class="project-link" href="project.html?slug=' + esc(slugOf(p)) + '">View case study <span class="project-link-arrow">' + I.arrow + "</span></a>" +
            "</div>" +
            "</article>"
        )
        .join("") +
      "</div>";
  }

  /* ---------- render: education + awards ---------- */
  function renderEducation() {
    $("#educationBody").innerHTML =
      '<div class="edu-grid">' +
      D.education
        .map(
          (e) =>
            '<article class="edu-card reveal">' +
            '<div class="edu-head"><h3>' + esc(e.degree) + '</h3><span class="tl-period">' + esc(e.period) + "</span></div>" +
            '<p class="edu-school">' + esc(e.school) + "<span> · " + esc(e.location) + "</span></p>" +
            '<ul class="edu-details">' + e.details.map((d) => "<li>" + esc(d) + "</li>").join("") + "</ul>" +
            "</article>"
        )
        .join("") +
      "</div>" +
      '<div class="awards-block reveal">' +
      '<h3 class="awards-title"><span class="awards-icon">' + I.award + "</span>Awards &amp; Achievements</h3>" +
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
    const cards = [
      { icon: I.linkedin, label: "LinkedIn", value: D.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: D.linkedin, note: "Connect with me" },
      { icon: I.mail, label: "Email", value: D.email, href: "mailto:" + D.email, note: "Best for opportunities" },
      { icon: I.phone, label: "Phone", value: D.phone, href: D.phoneHref, note: "Call or text" },
      { icon: I.pin, label: "Location", value: D.location, href: null, note: "UCSB · open to relocation" },
    ];
    const sub = $("#contactSub");
    if (sub) sub.textContent = D.contact.sub;
    $("#contactBody").innerHTML =
      '<div class="contact-grid">' +
      cards
        .map(
          (c) =>
            (c.href
              ? '<a class="contact-card reveal" href="' + esc(c.href) + (c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : "") + '">'
              : '<div class="contact-card reveal">') +
            '<span class="contact-icon">' + c.icon + "</span>" +
            '<span class="contact-label">' + esc(c.label) + "</span>" +
            '<span class="contact-value">' + esc(c.value) + "</span>" +
            '<span class="contact-note">' + esc(c.note) + "</span>" +
            (c.href ? "</a>" : "</div>")
        )
        .join("") +
      "</div>" +
      '<p class="contact-alt reveal">Prefer email? <a href="mailto:' + esc(D.email) + '">' + esc(D.email) + "</a> · <a href=\"mailto:" + esc(D.emailSecondary) + '">' + esc(D.emailSecondary) + "</a></p>";
  }

  /* ---------- render: footer ---------- */
  function renderFooter() {
    $("#year").textContent = new Date().getFullYear();
    const icon = $("#toTopIcon");
    if (icon) icon.innerHTML = I.up;
  }

  /* ---------- terminal typing ---------- */
  function initTerminal() {
    const body = $("#terminalBody");
    if (!body || !D.terminalLines || !D.terminalLines.length) return;
    const lines = D.terminalLines;
    /* respect reduced-motion: show all lines instantly, no typing loop */
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      body.textContent = lines.join("\n");
      return;
    }
    let lineIdx = 0;
    let charIdx = 0;
    let timer = null;

    function start() {
      body.textContent = "";
      body.classList.remove("terminal-body--done");
      lineIdx = 0;
      charIdx = 0;
      typeLine();
    }

    function typeLine() {
      const line = lines[lineIdx];
      timer = setInterval(() => {
        charIdx++;
        body.textContent = lines.slice(0, lineIdx).join("\n") + (lineIdx ? "\n" : "") + line.slice(0, charIdx);
        if (charIdx >= line.length) {
          clearInterval(timer);
          lineIdx++;
          if (lineIdx < lines.length) {
            setTimeout(typeLine, 280);
          } else {
            body.classList.add("terminal-body--done");
            setTimeout(start, 4500);
          }
        }
      }, 22);
    }

    setTimeout(typeLine, 600);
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

  initTerminal();
  initReveal();
  initNavSpy();
  initMobileNav();
  initToTop();
})();
