/* ============================================================
   PORTFOLIO SCRIPT  –  Dynamic & Enhanced Edition
   ============================================================ */

const data = window.portfolioData;

// ── DOM references ──────────────────────────────────────────
const sel = {
  year:          document.querySelector("#current-year"),
  stats:         document.querySelector("#hero-stats"),
  achievements:  document.querySelector("#achievement-strip"),
  repoStrip:     document.querySelector("#repo-strip"),
  githubStatus:  document.querySelector("#github-status"),
  refreshGithub: document.querySelector("#refresh-github"),
  filters:       document.querySelector("#project-filters"),
  projectGrid:   document.querySelector("#project-grid"),
  featureMetrics:document.querySelector("#feature-metrics"),
  skillsGrid:    document.querySelector("#skills-grid"),
  timeline:      document.querySelector("#timeline-list"),
  contactLinks:  document.querySelector("#contact-links"),
  contactForm:   document.querySelector("#contact-form"),
  dialog:        document.querySelector("#project-dialog"),
  dialogContent: document.querySelector("#dialog-content"),
  dialogClose:   document.querySelector("#dialog-close"),
  progressBar:   document.querySelector("#progress-bar"),
  backTop:       document.querySelector("#back-top"),
  header:        document.querySelector("#site-header"),
  cursorGlow:    document.querySelector("#cursor-glow"),
  canvas:        document.querySelector("#canvas-bg"),
  navLinks:      document.querySelectorAll(".site-nav a"),
};

// ── Helpers ──────────────────────────────────────────────────
const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const fmtDate = (d) => {
  if (!d) return "";
  const dt = new Date(d);
  return Number.isNaN(dt.getTime()) ? d : dt.toLocaleDateString("en", { month: "short", year: "numeric" });
};

const linkMarkup = (l) =>
  `<a href="${esc(l.url)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`;

// ── Particle canvas ──────────────────────────────────────────
function initParticles() {
  const canvas = sel.canvas;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, particles;

  const COLORS = ["79,217,211", "139,92,246", "255,107,84", "245,200,66"];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = Math.floor((W * H) / 18000);
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.5 + 0.1,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener("resize", () => { resize(); createParticles(); });
}

// ── Cursor glow ───────────────────────────────────────────────
function initCursorGlow() {
  const glow = sel.cursorGlow;
  if (!glow || window.matchMedia("(pointer:coarse)").matches) {
    if (glow) glow.style.display = "none";
    return;
  }
  document.addEventListener("mousemove", (e) => {
    glow.style.left = e.clientX + "px";
    glow.style.top  = e.clientY + "px";
  });
}

// ── Scroll progress bar ───────────────────────────────────────
function initScrollProgress() {
  const bar = sel.progressBar;
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + "%";
  }, { passive: true });
}

// ── Back-to-top & Header shrink ───────────────────────────────
function initScrollExtras() {
  const btn = sel.backTop;
  const hdr = sel.header;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (btn) btn.classList.toggle("visible", y > 400);
    if (hdr) hdr.classList.toggle("scrolled", y > 60);
  }, { passive: true });
  if (btn) {
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

// ── Active nav highlight ───────────────────────────────────────
function initActiveNav() {
  const sections = [
    { id: "top",     el: document.querySelector("#top")     },
    { id: "work",    el: document.querySelector("#work")    },
    { id: "project", el: document.querySelector("#project") },
    { id: "skills",  el: document.querySelector("#skills")  },
    { id: "contact", el: document.querySelector("#contact") },
  ].filter(s => s.el);

  window.addEventListener("scroll", () => {
    const y = window.scrollY + 120;
    let current = sections[0].id;
    for (const s of sections) {
      if (s.el.offsetTop <= y) current = s.id;
    }
    sel.navLinks.forEach(a => {
      const href = a.getAttribute("href")?.replace("#","");
      a.classList.toggle("active", href === current);
    });
  }, { passive: true });
}

// ── Scroll-reveal with IntersectionObserver ───────────────────
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, idx) => {
      if (e.isIntersecting) {
        // stagger children if it's a grid/list
        const delay = e.target.dataset.delay || 0;
        setTimeout(() => e.target.classList.add("revealed"), Number(delay));
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(
    ".reveal, .project-card, .skill-column, .timeline-item"
  ).forEach((el, i) => {
    el.dataset.delay = (i % 4) * 80;
    io.observe(el);
  });
}

// ── Animated number counter ───────────────────────────────────
function animateCounter(el, target, duration = 1400) {
  // If target is a string (e.g. "First Class"), skip number animation
  const num = parseFloat(target.replace(/[^\d.]/g, ""));
  if (Number.isNaN(num)) return;
  const suffix = target.replace(/[\d.]/g, "");
  const prefix = target.match(/^[^\d]*/)?.[0] || "";
  let start = null;
  const step = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = prefix + (Number.isInteger(num) ? Math.round(eased * num) : (eased * num).toFixed(1)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ── Typing effect in hero ─────────────────────────────────────
function initTyping() {
  const roles = [
    "Software Developer",
    "Java Engineer",
    "Full-Stack Builder",
    "Mobile App Creator",
    "AI Solutions Dev",
  ];
  const tagline = sel.stats?.closest(".hero")?.querySelector(".eyebrow");
  // We'll add a typing role tag after the hero title
  const container = document.createElement("p");
  container.style.cssText = "margin:0.65rem 0 0; font-size:1.05rem; font-weight:700; color:var(--teal);";
  const textNode = document.createTextNode("");
  const cursor = document.createElement("span");
  cursor.className = "typing-cursor";
  container.appendChild(textNode);
  container.appendChild(cursor);

  const h1 = document.querySelector("#hero-title");
  if (h1) h1.after(container);

  let roleIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = roles[roleIdx];
    if (!deleting) {
      textNode.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, 2000);
        return;
      }
    } else {
      textNode.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 45 : 95);
  }
  tick();
}

// ── Render: hero stats ────────────────────────────────────────
function renderStats() {
  sel.stats.innerHTML = data.profile.stats
    .map(
      (item) => `
      <div>
        <strong data-count="${esc(item.value)}">${esc(item.value)}</strong>
        <span>${esc(item.label)}</span>
      </div>`
    )
    .join("");

  // Animate counters when visible
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll("[data-count]").forEach((el) => {
          animateCounter(el, el.dataset.count);
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  io.observe(sel.stats);
}

// ── Render: achievements ──────────────────────────────────────
function renderAchievements() {
  sel.achievements.innerHTML = data.profile.achievements
    .map((item) => `<span>${esc(item)}</span>`)
    .join("");
}

// ── Render: project filters ───────────────────────────────────
function renderFilters(active = "All") {
  sel.filters.innerHTML = data.filters
    .map(
      (f) =>
        `<button class="filter-button${f === active ? " active" : ""}" type="button" data-filter="${esc(f)}">${esc(f)}</button>`
    )
    .join("");
}

// ── Render: projects ──────────────────────────────────────────
function renderProjects(active = "All") {
  const projects = data.projects.filter(
    (p) => active === "All" || p.tags.includes(active) || p.category === active
  );

  sel.projectGrid.innerHTML = projects
    .map(
      (p, i) => `
      <article class="project-card${i === 0 ? " featured" : ""}">
        <div class="card-topline">
          <span class="language">${esc(p.category)}</span>
          <span>${esc(p.year)}</span>
        </div>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.summary)}</p>
        <div class="tag-list">
          ${p.tags.slice(0, 4).map((t) => `<span>${esc(t)}</span>`).join("")}
        </div>
        <button class="project-more" type="button" data-project="${esc(p.name)}">
          View details →
        </button>
      </article>`
    )
    .join("");

  // Re-trigger reveal on new cards
  requestAnimationFrame(() => initReveal());
}

// ── Render: feature metrics with counter ─────────────────────
function renderFeatureMetrics() {
  sel.featureMetrics.innerHTML = data.finalYearMetrics
    .map(
      (m) => `
      <div>
        <strong data-count="${esc(m.value)}">${esc(m.value)}</strong>
        <span>${esc(m.label)}</span>
      </div>`
    )
    .join("");

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll("[data-count]").forEach((el) => {
          animateCounter(el, el.dataset.count);
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  io.observe(sel.featureMetrics);
}

// ── Render: skills with progress bars ────────────────────────
const skillLevels = {
  "Java": 95, "JavaScript": 88, "TypeScript": 80, "C / C++": 72, "C#": 70,
  "PHP": 65, "Dart": 82, "HTML": 95, "CSS": 88, "React": 78, "Angular": 70,
  "Node.js": 80, "Spring Boot": 85, "REST APIs": 88, "Android Studio": 80,
  "Flutter": 83, "Firebase": 75, "Google Maps API": 78, "MySQL": 85,
  "MS SQL": 78, "MongoDB": 76,
};

function renderSkills() {
  sel.skillsGrid.innerHTML = data.skills
    .map(
      (skill) => `
      <section class="skill-column">
        <h3>${esc(skill.group)}</h3>
        <ul>
          ${skill.items
            .map((item) => {
              const lvl = skillLevels[item];
              const bar = lvl
                ? `<div class="skill-bar-container">
                     <div class="skill-bar-track">
                       <div class="skill-bar-fill" data-level="${lvl}" style="width:0"></div>
                     </div>
                   </div>`
                : "";
              return `<li>${esc(item)}${bar}</li>`;
            })
            .join("")}
        </ul>
      </section>`
    )
    .join("");

  // Animate skill bars on reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll(".skill-bar-fill").forEach((bar) => {
          setTimeout(() => { bar.style.width = bar.dataset.level + "%"; }, 200);
        });
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  io.observe(sel.skillsGrid);
}

// ── Render: timeline ──────────────────────────────────────────
function renderTimeline() {
  sel.timeline.innerHTML = data.education
    .map(
      (item) => `
      <article class="timeline-item">
        <span>${esc(item.year)}</span>
        <div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.body)}</p>
        </div>
      </article>`
    )
    .join("");
}

// ── Render: contact links ─────────────────────────────────────
function renderContactLinks() {
  const links = [
    { label: "GitHub",   url: data.profile.github },
    { label: "LinkedIn", url: data.profile.linkedin },
    { label: "Facebook", url: data.profile.facebook },
    { label: "TikTok",   url: data.profile.tiktok },
  ];
  sel.contactLinks.innerHTML = links.map(linkMarkup).join("");
}

// ── Render: repo strip ────────────────────────────────────────
function renderRepos(repos, isLive = false) {
  sel.repoStrip.innerHTML = repos
    .slice(0, 5)
    .map(
      (r) => `
      <a class="repo-pill" href="${esc(r.url || r.html_url)}" target="_blank" rel="noreferrer">
        <strong>${esc(r.name)}</strong>
        <span>${esc(r.language || "Project")} · ${esc(fmtDate(r.updated_at) || r.updated)}</span>
      </a>`
    )
    .join("");

  sel.githubStatus.innerHTML = isLive
    ? `<span class="status-dot"></span>Live GitHub data — ${esc(data.profile.github)}`
    : `<span class="status-dot" style="background:var(--amber)"></span>Showing saved highlights. Refresh for live data.`;
}

// ── GitHub fetch ──────────────────────────────────────────────
async function refreshGithub() {
  sel.githubStatus.innerHTML = `<span class="status-dot" style="background:var(--amber)"></span>Refreshing repositories...`;
  try {
    const res = await fetch("https://api.github.com/users/ruwasanka21/repos?per_page=100&sort=updated");
    if (!res.ok) throw new Error("GitHub request failed");
    const repos = await res.json();
    const clean = repos
      .filter((r) => !r.fork && !r.archived)
      .slice(0, 5)
      .map((r) => ({ name: r.name, language: r.language, html_url: r.html_url, updated_at: r.updated_at }));
    renderRepos(clean, true);
  } catch {
    renderRepos(data.githubFallback, false);
  }
}

// ── Project dialog ────────────────────────────────────────────
function openProject(name) {
  const p = data.projects.find((x) => x.name === name);
  if (!p) return;
  sel.dialogContent.innerHTML = `
    <p class="section-kicker">${esc(p.category)} / ${esc(p.year)}</p>
    <h2 style="margin:0.5rem 0 1rem;font-size:1.5rem;">${esc(p.name)}</h2>
    <p>${esc(p.details)}</p>
    <div class="tag-list dialog-tags">
      ${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}
    </div>
    <div class="feature-actions" style="margin-top:1.5rem;">
      ${p.links.map(linkMarkup).join("")}
    </div>`;
  if (typeof sel.dialog.showModal === "function") {
    sel.dialog.showModal();
  } else {
    sel.dialog.setAttribute("open", "");
  }
}

// ── Wire events ───────────────────────────────────────────────
function wireEvents() {
  // Filter clicks
  sel.filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    renderFilters(f);
    renderProjects(f);
  });

  // Project card → open dialog
  sel.projectGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project]");
    if (!btn) return;
    openProject(btn.dataset.project);
  });

  // Dialog close
  sel.dialogClose.addEventListener("click", () => sel.dialog.close());
  sel.dialog.addEventListener("click", (e) => {
    if (e.target === sel.dialog) sel.dialog.close();
  });

  // GitHub refresh
  sel.refreshGithub.addEventListener("click", refreshGithub);

  // Contact form
  sel.contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name    = document.querySelector("#contact-name").value.trim();
    const message = document.querySelector("#contact-message").value.trim();
    const subject = encodeURIComponent(`Portfolio inquiry${name ? ` from ${name}` : ""}`);
    const body    = encodeURIComponent(message);
    window.location.href = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;
  });

  // Card hover tilt micro-interaction
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = ((e.clientX - left) / width  - 0.5) * 8;
    const y = ((e.clientY - top)  / height - 0.5) * 8;
    card.style.transform = `translateY(-5px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  document.addEventListener("mouseleave", (e) => {
    const card = e.target.closest?.(".project-card");
    if (card) card.style.transform = "";
  }, true);
}

// ── Init ──────────────────────────────────────────────────────
function init() {
  sel.year.textContent = new Date().getFullYear();

  // Render everything
  renderStats();
  renderAchievements();
  renderFilters();
  renderProjects();
  renderFeatureMetrics();
  renderSkills();
  renderTimeline();
  renderContactLinks();
  renderRepos(data.githubFallback, false);

  // Wire interactions
  wireEvents();

  // Dynamic features
  initParticles();
  initCursorGlow();
  initScrollProgress();
  initScrollExtras();
  initActiveNav();
  initTyping();

  // Trigger reveals after a tick (DOM is ready)
  requestAnimationFrame(() => initReveal());

  // Fetch live GitHub data
  refreshGithub();
}

init();
