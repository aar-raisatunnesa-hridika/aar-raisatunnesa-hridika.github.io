(function () {
  const data = portfolioData;
  let activeCategory = "all";
  let searchQuery = "";

  const $ = (sel) => document.querySelector(sel);

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderHeaderAndHero() {
    $("#nav-brand").innerHTML = `${escapeHtml(data.personal.brand)}<span>.</span>`;
    $("#hero-status").innerHTML = `<span class="pulse-dot"></span><span>${escapeHtml(data.personal.status)}</span>`;
    $("#hero-name").textContent = data.personal.name;
    $("#hero-role").textContent = data.personal.role;
    $("#hero-bio").textContent = data.personal.bio;
    $("#contact-note").textContent = data.personal.contactNote;
    $("#year").textContent = new Date().getFullYear();

    const cvBtn = $("#cv-btn");
    if (data.personal.cvUrl) {
      cvBtn.href = data.personal.cvUrl;
      cvBtn.addEventListener("click", (e) => {
        if (cvBtn.getAttribute("href").endsWith("Hridika_CV.pdf")) {
          // Allow download if file exists; otherwise user can add it to assets/docs/
        }
      });
    } else {
      cvBtn.style.display = "none";
    }

    const avatarImg = $("#hero-avatar");
    const avatarRing = avatarImg.closest(".avatar-ring");
    avatarImg.src = data.personal.avatar;
    avatarImg.addEventListener("error", () => {
      avatarRing.classList.add("no-image");
    });

    $("#hero-stats").innerHTML = data.personal.stats
      .map(
        (s) => `
        <div class="stat-box">
          <strong>${escapeHtml(s.value)}</strong>
          <span>${escapeHtml(s.label)}</span>
        </div>`
      )
      .join("");

    const socialsHtml = data.socials
      .map((item) => {
        if (item.url) {
          return `<a class="social-chip" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)} &nearr;</a>`;
        }
        return `<span class="social-chip placeholder" title="Add URL in js/data.js">${escapeHtml(item.label)}</span>`;
      })
      .join("");

    $("#hero-socials").innerHTML = socialsHtml;
    $("#contact-links").innerHTML = socialsHtml;
  }

  function renderAboutAndEducation() {
    $("#about-summary").innerHTML = data.personal.aboutParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    $("#education-list").innerHTML = data.education
      .map(
        (edu) => `
        <div class="edu-item">
          <h4>${escapeHtml(edu.degree)}</h4>
          <div class="edu-meta">${escapeHtml(edu.institution)} · ${escapeHtml(edu.period)}</div>
          <p>${escapeHtml(edu.details)}</p>
        </div>`
      )
      .join("");
  }

  function renderSkills() {
    $("#skills-grid").innerHTML = data.skillCategories
      .map(
        (cat) => `
        <div class="glass card skill-card">
          <h3>${escapeHtml(cat.title)}</h3>
          <div class="tag-row">
            ${cat.items
              .map(
                (item) =>
                  `<span class="tag${item.muted ? " muted" : ""}">${escapeHtml(item.name)}</span>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function renderFilters() {
    const container = $("#project-filters");
    container.innerHTML = data.categories
      .map(
        (c) =>
          `<button class="pill${c.id === activeCategory ? " active" : ""}" data-cat="${escapeHtml(c.id)}" role="tab" aria-selected="${c.id === activeCategory}">${escapeHtml(c.label)}</button>`
      )
      .join("");

    container.querySelectorAll(".pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    const q = searchQuery.trim().toLowerCase();

    const filtered = data.projects.filter((p) => {
      const catMatch = activeCategory === "all" || p.category === activeCategory;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="glass card empty-state">No projects matched your search. Try another keyword or filter.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (p) => `
        <article class="glass card project-card${p.placeholder ? " placeholder-card" : ""}" data-id="${escapeHtml(p.id)}" tabindex="0">
          <div class="project-top">
            <div>
              <h3>${escapeHtml(p.title)}</h3>
              <div class="project-subtitle">${escapeHtml(p.subtitle)}</div>
            </div>
            <span class="project-badge">${escapeHtml(p.badge)}</span>
          </div>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="tag${p.placeholder ? " muted" : ""}">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="project-footer">
            <span>View details</span>
            <span>&rarr;</span>
          </div>
        </article>`
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => {
        const project = data.projects.find((p) => p.id === card.dataset.id);
        if (project) openModal(project);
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
    $("#publications-list").innerHTML = data.publications
      .map(
        (pub, idx) => `
        <article class="glass card pub-card">
          <div class="pub-venue">${escapeHtml(pub.venue)}</div>
          <h3>${escapeHtml(pub.title)}</h3>
          <div class="pub-authors">${escapeHtml(pub.authors)}</div>
          <p class="pub-abstract">${escapeHtml(pub.abstract)}</p>
          <div class="pub-actions">
            ${
              pub.link
                ? `<a href="${escapeHtml(pub.link)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${escapeHtml(pub.linkLabel || "View Paper")} &nearr;</a>`
                : ""
            }
            <button type="button" class="btn btn-secondary btn-sm copy-bibtex" data-idx="${idx}">Copy BibTeX</button>
          </div>
        </article>`
      )
      .join("");

    document.querySelectorAll(".copy-bibtex").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pub = data.publications[Number(btn.dataset.idx)];
        try {
          await navigator.clipboard.writeText(pub.bibtex);
          showToast("BibTeX citation copied!");
        } catch {
          showToast("Could not copy automatically.");
        }
      });
    });
  }

  function renderHighlights() {
    $("#highlights-grid").innerHTML = data.highlights
      .map(
        (h) => `
        <article class="glass card highlight-card${h.placeholder ? " placeholder-card" : ""}">
          <div class="highlight-type">${escapeHtml(h.type)}</div>
          <h3>${escapeHtml(h.title)}</h3>
          <p>${escapeHtml(h.description)}</p>
        </article>`
      )
      .join("");
  }

  function openModal(project) {
    const modal = $("#project-modal");
    const links = [];
    if (project.github) {
      links.push(`<a href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">GitHub Repo &nearr;</a>`);
    }
    if (project.paper) {
      links.push(`<a href="${escapeHtml(project.paper)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">View Paper &nearr;</a>`);
    }

    $("#modal-body").innerHTML = `
      <span class="project-badge">${escapeHtml(project.badge)}</span>
      <h3 id="modal-title" style="margin-top:0.65rem;">${escapeHtml(project.title)}</h3>
      <div class="modal-sub">${escapeHtml(project.subtitle)}</div>
      <p>${escapeHtml(project.fullDescription)}</p>
      <ul>
        ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>
      <div class="tag-row">
        ${project.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>
      ${links.length ? `<div class="modal-links">${links.join("")}</div>` : ""}
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = $("#project-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function bindEvents() {
    $("#project-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderProjects();
    });

    $("#modal-close").addEventListener("click", closeModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target.id === "project-modal") closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    const toggle = $("#nav-toggle");
    const links = $("#nav-links");
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  renderHeaderAndHero();
  renderAboutAndEducation();
  renderSkills();
  renderFilters();
  renderProjects();
  renderPublications();
  renderHighlights();
  bindEvents();
})();
