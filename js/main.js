/**
 * main.js
 * Editorial Chrome & Obsidian Orange UI Interactions
 * Zero external runtime dependencies; strictly progressive & accessible.
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroParallax();
  initRevealAnimations();
  initSkillsSection();
  initProjectsAndModal();
  initContactForm();
  initFooterYear();
});

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* --------------------------------------------------------------------------
   1. Sticky Header, Scroll-Spy & Mobile Menu Drawer
   -------------------------------------------------------------------------- */
function initNavigation() {
  const nav = document.getElementById("site-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksWrap = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-links a[data-nav]");
  const sections = document.querySelectorAll("section[id]");

  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 36);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinksWrap?.classList.toggle("open");
    menuToggle.classList.toggle("open", Boolean(isOpen));
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // Smooth scrolling & mobile menu auto-close
  navLinksWrap?.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      navLinksWrap.classList.remove("open");
      menuToggle?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Close drawer on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinksWrap?.classList.contains("open")) {
      navLinksWrap.classList.remove("open");
      menuToggle?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    }
  });

  // Active section highlight
  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navItems.forEach((link) => {
            link.classList.toggle("active", link.dataset.nav === id);
          });
        });
      },
      { rootMargin: "-42% 0px -42% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

/* --------------------------------------------------------------------------
   2. Subtle Hero Chrome Sculpture Mouse Parallax
   -------------------------------------------------------------------------- */
function initHeroParallax() {
  const hero = document.getElementById("home");
  const layer = document.getElementById("hero-parallax");
  if (!hero || !layer || prefersReducedMotion()) return;

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const dx = (e.clientX - rect.left) / rect.width - 0.5;
    const dy = (e.clientY - rect.top) / rect.height - 0.5;
    layer.style.transform = `translate3d(${(-dx * 16).toFixed(1)}px, ${(-dy * 14).toFixed(1)}px, 0)`;
  });

  hero.addEventListener("mouseleave", () => {
    layer.style.transform = "translate3d(0, 0, 0)";
  });
}

/* --------------------------------------------------------------------------
   3. Editorial Scroll-Reveal Observer
   -------------------------------------------------------------------------- */
function initRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Interactive Skills Constellation & Full Matrix Toggle
   -------------------------------------------------------------------------- */
function initSkillsSection() {
  if (typeof PORTFOLIO_DATA === "undefined") return;

  const canvas = document.getElementById("constellation-canvas");
  const wrap = document.getElementById("constellation-wrap");
  const matrix = document.getElementById("skills-matrix");
  const btnConstellation = document.getElementById("mode-constellation-btn");
  const btnMatrix = document.getElementById("mode-matrix-btn");

  const inspCat = document.getElementById("inspector-cat");
  const inspName = document.getElementById("inspector-name");
  const inspDetail = document.getElementById("inspector-detail");

  // Render Constellation Star Nodes
  if (canvas && Array.isArray(PORTFOLIO_DATA.constellationSkills)) {
    PORTFOLIO_DATA.constellationSkills.forEach((skill, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `star ${skill.size}${idx === 0 ? " active" : ""}`;
      btn.style.left = `${skill.x}%`;
      btn.style.top = `${skill.y}%`;
      btn.setAttribute("aria-label", `${skill.name} — ${skill.type}`);

      const dot = document.createElement("i");
      const label = document.createElement("b");
      label.textContent = skill.name;
      const sub = document.createElement("small");
      sub.textContent = skill.type;

      btn.append(dot, label, sub);

      const activateSkill = () => {
        canvas.querySelectorAll(".star").forEach((s) => s.classList.remove("active"));
        btn.classList.add("active");
        if (inspCat) inspCat.textContent = `${skill.type} · ${skill.level}`;
        if (inspName) inspName.textContent = skill.name;
        if (inspDetail) inspDetail.textContent = skill.detail;
      };

      btn.addEventListener("mouseenter", activateSkill);
      btn.addEventListener("focus", activateSkill);
      btn.addEventListener("click", activateSkill);

      canvas.appendChild(btn);
    });
  }

  // Render Full Matrix View
  if (matrix && Array.isArray(PORTFOLIO_DATA.skillsMatrix)) {
    matrix.innerHTML = PORTFOLIO_DATA.skillsMatrix
      .map(
        (group) => `
      <div class="matrix-card">
        <div class="matrix-card-cat">${escapeHtml(group.category)}</div>
        <div class="matrix-items">
          ${group.items
            .map(
              (item) => `
            <div class="matrix-item">
              <strong>${escapeHtml(item.name)}</strong>
              <span>${escapeHtml(item.level)}</span>
              <p>${escapeHtml(item.detail)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");
  }

  // Switch between Constellation & Full Matrix
  const setMode = (mode) => {
    const isMatrix = mode === "matrix";
    wrap?.classList.toggle("hidden", isMatrix);
    matrix?.classList.toggle("active", isMatrix);
    btnConstellation?.classList.toggle("active", !isMatrix);
    btnMatrix?.classList.toggle("active", isMatrix);
    btnConstellation?.setAttribute("aria-selected", !isMatrix ? "true" : "false");
    btnMatrix?.setAttribute("aria-selected", isMatrix ? "true" : "false");
  };

  btnConstellation?.addEventListener("click", () => setMode("constellation"));
  btnMatrix?.addEventListener("click", () => setMode("matrix"));
}

/* --------------------------------------------------------------------------
   5. Selected Work Editorial Showcase, Filter Tabs & Case Study <dialog>
   -------------------------------------------------------------------------- */
function initProjectsAndModal() {
  if (typeof PORTFOLIO_DATA === "undefined") return;

  const listEl = document.getElementById("project-list");
  const filterTabs = document.querySelectorAll(".filter-tab[data-filter]");
  const dialog = document.getElementById("case-study-dialog");
  const closeBtn = document.getElementById("case-study-close-btn");

  if (!listEl) return;

  // Render verified projects in f:\ui ux alternating editorial grid
  listEl.innerHTML = PORTFOLIO_DATA.projects
    .map((p) => {
      const statusClass =
        p.status === "INCOMPLETE"
          ? " incomplete"
          : p.number === "01"
          ? " featured"
          : "";
      return `
    <article class="project reveal is-visible" data-project-id="${escapeHtml(p.id)}" data-category="${escapeHtml(p.category)}">
      <div class="project-image ${escapeHtml(p.visualKind)}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="Open case study for ${escapeHtml(p.title)}">
        <span class="project-no">${escapeHtml(p.number)}</span>
        <div class="project-visual"></div>
        <span class="project-year-tag">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.year)}</span>
        <span class="status${statusClass}">${escapeHtml(p.status)}</span>
      </div>

      <div class="project-info">
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.shortSummary)}</p>
        <div class="project-tags-inline">
          ${p.technologies.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
        </div>
        <button type="button" class="open-case-study-btn" aria-haspopup="dialog">
          Explore case study <span class="arrow" aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  `;
    })
    .join("");

  // Attach modal triggers to each card image & CTA button
  listEl.querySelectorAll(".project").forEach((card) => {
    const projectId = card.getAttribute("data-project-id");
    const visual = card.querySelector(".project-image");
    const cta = card.querySelector(".open-case-study-btn");

    const triggerOpen = () => openCaseStudy(projectId);

    visual?.addEventListener("click", triggerOpen);
    visual?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen();
      }
    });
    cta?.addEventListener("click", triggerOpen);
  });

  // Category filter tabs
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const filter = tab.getAttribute("data-filter");
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      listEl.querySelectorAll(".project").forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  function openCaseStudy(id) {
    if (!dialog) return;
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === id);
    if (!project) return;

    const heroVisual = document.getElementById("dialog-hero-visual");
    const badgeText = document.getElementById("dialog-badge-text");
    const title = document.getElementById("dialog-title");
    const tags = document.getElementById("dialog-tags");
    const overview = document.getElementById("dialog-overview");
    const problem = document.getElementById("dialog-problem");
    const goal = document.getElementById("dialog-goal");
    const role = document.getElementById("dialog-role");
    const process = document.getElementById("dialog-process");
    const architecture = document.getElementById("dialog-architecture");
    const challenges = document.getElementById("dialog-challenges");
    const outcome = document.getElementById("dialog-outcome");
    const lessons = document.getElementById("dialog-lessons");
    const githubBtn = document.getElementById("dialog-github-btn");
    const demoBtn = document.getElementById("dialog-demo-btn");

    if (heroVisual) {
      heroVisual.className = `dialog-hero ${project.visualKind}`;
    }
    if (badgeText) {
      badgeText.textContent = `${project.badge} · ${project.status} · ${project.year}`;
    }
    if (title) title.textContent = project.title;
    if (overview) overview.textContent = project.caseStudy.overview;
    if (problem) problem.textContent = project.caseStudy.problem;
    if (goal) goal.textContent = project.caseStudy.goal;
    if (role) role.textContent = project.caseStudy.role;
    if (process) process.textContent = project.caseStudy.process;
    if (architecture) architecture.textContent = project.caseStudy.architecture;
    if (challenges) challenges.textContent = project.caseStudy.challenges;
    if (outcome) outcome.textContent = project.caseStudy.outcome;
    if (lessons) lessons.textContent = project.caseStudy.lessons;

    if (githubBtn) githubBtn.href = project.github;
    if (demoBtn) demoBtn.href = project.liveDemo;

    if (tags) {
      tags.innerHTML = project.technologies
        .map((t) => `<span>${escapeHtml(t)}</span>`)
        .join("");
    }

    dialog.showModal();
  }

  closeBtn?.addEventListener("click", () => dialog?.close());
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

/* --------------------------------------------------------------------------
   6. Editorial Contact Form Validation
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("form-status-message");
  if (!form || !statusBox) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const message = document.getElementById("contact-message")?.value.trim() || "";

    if (!name || !email || !message) {
      statusBox.className = "form-status error";
      statusBox.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      statusBox.className = "form-status error";
      statusBox.textContent = "Please enter a valid email address.";
      return;
    }

    statusBox.className = "form-status success";
    statusBox.textContent = `Message noted, ${name}. Feel free to reach out directly at durgeshsonar97@gmail.com as well.`;
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   7. Footer Year & Security Helper
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
