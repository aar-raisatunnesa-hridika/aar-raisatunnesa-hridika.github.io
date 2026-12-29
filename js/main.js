(function () {
  const data = portfolioData;
  let activeCategory = "all";
  let searchQuery = "";

  const $ = (sel) => document.querySelector(sel);

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    const container = $("#toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<i class="fa-solid fa-check" style="color: var(--accent-teal);"></i><span>${esc(msg)}</span>`;
    container.appendChild(el);
    setTimeout(() => el.remove(), 2800);
  }

  function renderHeroAndStats() {
    $("#nav-name").textContent = data.personal.name;
    $("#hero-name").textContent = data.personal.name;
    $("#photo-caption").textContent = data.personal.caption;
    $("#hero-academic").textContent = data.personal.academicLine;
    $("#hero-role").textContent = data.personal.roleLine;
    $("#hero-tagline").textContent = data.personal.bio;
    $("#hero-avatar").src = data.personal.avatar;
    $("#current-year").textContent = new Date().getFullYear();

    const cvBtn = $("#btn-download-cv");
    if (data.personal.cvUrl) cvBtn.href = data.personal.cvUrl;

    $("#hero-goals").innerHTML = data.personal.goals
      .map((g) => `<li><span class="arrow">&gt;</span><span>${esc(g)}</span></li>`)
      .join("");

    $("#hero-tech-stack").innerHTML = data.personal.techStack
      .map((t) => `<span class="tech-pill${t.muted ? " muted" : ""}">${esc(t.name)}</span>`)
      .join("");

    $("#stats-container").innerHTML = data.stats
      .map(
        (s) => `
        <div class="stat-box reveal">
          <div class="stat-num">${esc(s.value)}</div>
          <div class="stat-title">${esc(s.label)}</div>
        </div>`
      )
      .join("");
  }

  function renderEducation() {
    $("#education-timeline").innerHTML = data.education
      .map(
        (e) => `
        <div class="timeline-card reveal${e.placeholder ? " placeholder-card" : ""}">
          <div class="timeline-meta">${esc(e.period)}</div>
          <div class="timeline-title">${esc(e.degree)}</div>
          <div class="timeline-inst">${esc(e.institution)}</div>
          <p class="timeline-desc">${esc(e.details)}</p>
        </div>`
      )
      .join("");
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    const q = searchQuery.trim().toLowerCase();

    const filtered = data.projects.filter((p) => {
      const catOk = activeCategory === "all" || p.category === activeCategory;
      const textOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && textOk;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="project-card" style="grid-column:1/-1;text-align:center;cursor:default;">No projects matched your search.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card${p.placeholder ? " placeholder-card" : ""}" data-id="${esc(p.id)}" tabindex="0">
          <div class="project-card-top">
            <div class="project-icon-box"><i class="${esc(p.icon)}"></i></div>
            <span class="project-badge">${esc(p.badge)}</span>
          </div>
          <div>
            <h3 class="project-title">${esc(p.title)}</h3>
            <div class="project-subtitle">${esc(p.subtitle)}</div>
          </div>
          <p class="project-summary">${esc(p.summary)}</p>
          <div class="project-tags">
            ${p.tags.map((t) => `<span class="tech-pill${p.placeholder ? " muted" : ""}">${esc(t)}</span>`).join("")}
          </div>
          <div class="project-card-footer">
            <span>VIEW DETAILS</span>
            <i class="fa-solid fa-arrow-right"></i>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => {
        const proj = data.projects.find((x) => x.id === card.dataset.id);
        if (proj) openModal(proj);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function renderPublications() {
    $("#publications-container").innerHTML = data.publications
      .map(
        (pub, idx) => `
        <article class="publication-card reveal">
          <div class="pub-venue">${esc(pub.venue)}</div>
          <h3 class="pub-title">${esc(pub.title)}</h3>
          <div class="pub-authors">${esc(pub.authors)}</div>
          <p class="pub-abstract">${esc(pub.abstract)}</p>
          <div class="pub-actions">
            ${
              pub.link
                ? `<a href="${esc(pub.link)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-auto"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${esc(pub.linkLabel || "VIEW PAPER")}</a>`
                : ""
            }
            <button type="button" class="btn btn-dark-outline btn-auto copy-bib" data-idx="${idx}"><i class="fa-regular fa-copy"></i> COPY BIBTEX</button>
          </div>
        </article>`
      )
      .join("");

    document.querySelectorAll(".copy-bib").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pub = data.publications[Number(btn.dataset.idx)];
        try {
          await navigator.clipboard.writeText(pub.bibtex);
          showToast("BibTeX citation copied to clipboard!");
        } catch {
          showToast("Could not copy automatically.");
        }
      });
    });
  }

  function renderVolunteeringAndAwards() {
    $("#volunteering-container").innerHTML = data.volunteering
      .map(
        (v) => `
        <article class="volunteer-card reveal${v.placeholder ? " placeholder-card" : ""}">
          <div class="card-meta">${esc(v.meta)}</div>
          <h3>${esc(v.title)}</h3>
          <div class="card-org">${esc(v.org)}</div>
          <p>${esc(v.description)}</p>
        </article>`
      )
      .join("");

    $("#awards-container").innerHTML = data.awards
      .map(
        (a) => `
        <article class="award-card reveal${a.placeholder ? " placeholder-card" : ""}">
          <div class="card-meta">${esc(a.meta)}</div>
          <h3>${esc(a.title)}</h3>
          <div class="card-org">${esc(a.org)}</div>
          <p>${esc(a.description)}</p>
        </article>`
      )
      .join("");
  }

  function renderContactAndFooter() {
    $("#contact-info-list").innerHTML = data.contact
      .map((c) => {
        const inner = `
          <div class="contact-icon"><i class="${esc(c.icon)}"></i></div>
          <div>
            <div class="contact-item-label">${esc(c.label)}</div>
            <div class="contact-item-value">${esc(c.value)}</div>
          </div>`;
        if (c.url) {
          return `<a class="contact-item-card" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
        }
        return `<div class="contact-item-card${c.placeholder ? " placeholder-card" : ""}">${inner}</div>`;
      })
      .join("");

    $("#footer-links").innerHTML = data.footerLinks
      .map(
        (l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer"><i class="${esc(l.icon)}"></i> ${esc(l.label)}</a>`
      )
      .join("");
  }

  function openModal(proj) {
    const actions = [];
    if (proj.github) {
      actions.push(`<a href="${esc(proj.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-auto"><i class="fa-brands fa-github"></i> GITHUB REPO</a>`);
    }
    if (proj.paper) {
      actions.push(`<a href="${esc(proj.paper)}" target="_blank" rel="noopener noreferrer" class="btn btn-dark-outline btn-auto"><i class="fa-solid fa-book-bookmark"></i> VIEW PAPER</a>`);
    }

    $("#modal-project-details").innerHTML = `
      <span class="project-badge">${esc(proj.badge)}</span>
      <h3>${esc(proj.title)}</h3>
      <div class="project-subtitle">${esc(proj.subtitle)}</div>
      <p>${esc(proj.fullDescription)}</p>
      <ul>${proj.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
      <div class="project-tags" style="margin-bottom:1.15rem;">
        ${proj.tags.map((t) => `<span class="tech-pill">${esc(t)}</span>`).join("")}
      </div>
      ${actions.length ? `<div style="display:flex;flex-wrap:wrap;gap:0.6rem;">${actions.join("")}</div>` : ""}
    `;
    const modal = $("#project-modal");
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = $("#project-modal");
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function bindEvents() {
    $("#project-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });

    document.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category;
        renderProjects();
      });
    });

    $("#modal-close-btn").addEventListener("click", closeModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Add your email in js/data.js or reach out on LinkedIn!");
      e.target.reset();
    });

    const btt = $("#back-to-top");
    window.addEventListener(
      "scroll",
      () => {
        btt.classList.toggle("show", window.scrollY > 400);
      },
      { passive: true }
    );
    btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    // Active nav highlight on scroll
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-tab-link, .quick-nav-pill");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const href = link.getAttribute("href");
              link.classList.toggle("active", href === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    // Scroll reveal
    const revealEls = document.querySelectorAll(".reveal");
    const revIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("visible");
            revIO.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => revIO.observe(el));
  }

  renderHeroAndStats();
  renderEducation();
  renderProjects();
  renderPublications();
  renderVolunteeringAndAwards();
  renderContactAndFooter();
  bindEvents();
})();
