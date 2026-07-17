/* =========================================================================
   PORTFOLIO SCRIPT (Vanilla JS, ES6 — không dùng jQuery)
   - Nạp dữ liệu từ FastAPI backend (/api/*), có fallback dữ liệu tĩnh
     để trang vẫn chạy đẹp ngay cả khi chưa bật backend.
   ========================================================================= */

const API_BASE = "http://127.0.0.1:8000/api";

/* ---------------------------------------------------------------------
   Fallback data (dùng khi API chưa chạy / lỗi mạng)
--------------------------------------------------------------------- */
const FALLBACK = {
  skills: [
    { name: "HTML", percent: 95, category: "Frontend" },
    { name: "CSS", percent: 90, category: "Frontend" },
    { name: "JavaScript", percent: 88, category: "Frontend" },
    { name: "Python", percent: 96, category: "Backend" },
    { name: "FastAPI", percent: 95, category: "Backend" },
    { name: "SQLAlchemy", percent: 94, category: "Backend" },
    { name: "MySQL", percent: 92, category: "Database" },
    { name: "Git", percent: 90, category: "Tool" },
    { name: "GitHub", percent: 90, category: "Tool" },
    { name: "REST API", percent: 95, category: "Backend" },
  ],
  projects: [
    { title: "Student Management System", description: "Hệ thống quản lý sinh viên: hồ sơ, điểm số, lớp học.", tech_stack: "FastAPI, MySQL, SQLAlchemy", github_url: "#", demo_url: "#" },
    { title: "Supply Chain Management API", description: "API quản lý chuỗi cung ứng: kho hàng, đơn hàng, nhà cung cấp.", tech_stack: "FastAPI, MySQL, Pydantic", github_url: "#", demo_url: "#" },
    { title: "Online Learning API", description: "Backend nền tảng học trực tuyến: khoá học, bài giảng, học viên.", tech_stack: "FastAPI, MySQL", github_url: "#", demo_url: "#" },
    { title: "Hospital Management System", description: "Quản lý bệnh nhân, lịch khám và hồ sơ y tế điện tử.", tech_stack: "FastAPI, MySQL, SQLAlchemy", github_url: "#", demo_url: "#" },
    { title: "Cinema Booking System", description: "Đặt vé xem phim trực tuyến, quản lý suất chiếu và ghế ngồi.", tech_stack: "FastAPI, MySQL", github_url: "#", demo_url: "#" },
    { title: "Library Management", description: "Quản lý mượn - trả sách, thành viên và kho sách thư viện.", tech_stack: "FastAPI, MySQL, SQLAlchemy", github_url: "#", demo_url: "#" },
    { title: "Inventory Management", description: "Theo dõi tồn kho, nhập - xuất hàng hoá theo thời gian thực.", tech_stack: "FastAPI, MySQL", github_url: "#", demo_url: "#" },
    { title: "Portfolio Website", description: "Website portfolio cá nhân full-stack với FastAPI và MySQL.", tech_stack: "HTML, CSS, JS, FastAPI, MySQL", github_url: "#", demo_url: "#" },
  ],
  experiences: [
    { year: "2025", title: "Sinh viên CNTT", description: "Bắt đầu học Công nghệ thông tin nền tảng." },
    { year: "2026", title: "Học Python", description: "Học lập trình Python từ cơ bản đến nâng cao." },
    { year: "2026", title: "Học FastAPI", description: "Xây dựng REST API với FastAPI và SQLAlchemy." },
  ],
  certificates: [
    { name: "Python", issuer: "Self-study" },
    { name: "MySQL", issuer: "Self-study" },
    { name: "FastAPI", issuer: "Self-study" },
    { name: "Git", issuer: "Self-study" },
    { name: "HTML CSS", issuer: "Self-study" },
    { name: "JavaScript", issuer: "Self-study" },
  ],
};

const TECH_STACK_ICONS = [
  { name: "HTML5", icon: "fa-brands fa-html5" },
  { name: "CSS3", icon: "fa-brands fa-css3-alt" },
  { name: "JavaScript", icon: "fa-brands fa-js" },
  { name: "Bootstrap", icon: "fa-brands fa-bootstrap" },
  { name: "Python", icon: "fa-brands fa-python" },
  { name: "FastAPI", icon: "fa-solid fa-bolt" },
  { name: "SQLAlchemy", icon: "fa-solid fa-layer-group" },
  { name: "MySQL", icon: "fa-solid fa-database" },
  { name: "Git", icon: "fa-brands fa-git-alt" },
  { name: "GitHub", icon: "fa-brands fa-github" },
  { name: "Docker", icon: "fa-brands fa-docker" },
  { name: "Linux", icon: "fa-brands fa-linux" },
  { name: "VS Code", icon: "fa-solid fa-code" },
  { name: "Postman", icon: "fa-solid fa-paper-plane" },
  { name: "Swagger", icon: "fa-solid fa-book" },
  { name: "REST API", icon: "fa-solid fa-diagram-project" },
  { name: "JSON", icon: "fa-solid fa-brackets-curly" },
];

async function fetchJSON(url, fallback) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!res.ok) throw new Error("Bad response");
    return await res.json();
  } catch (err) {
    return fallback;
  }
}

/* ---------------------------------------------------------------------
   1. Loading screen
--------------------------------------------------------------------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("loading-screen");
  setTimeout(() => loader.classList.add("hidden"), 900);
});

/* ---------------------------------------------------------------------
   2. Scroll progress bar + header scrolled state + back-to-top + active nav
--------------------------------------------------------------------- */
const progressBar = document.getElementById("scroll-progress");
const header = document.getElementById("header");
const backToTop = document.getElementById("back-to-top");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + "%";

  header.classList.toggle("scrolled", scrollTop > 30);
  backToTop.classList.toggle("visible", scrollTop > 500);

  let current = "home";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 140;
    if (scrollTop >= top) current = sec.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === current);
  });
}
document.addEventListener("scroll", onScroll, { passive: true });
onScroll();

backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------------------------------------------------------------------
   3. Cursor glow (desktop only)
--------------------------------------------------------------------- */
const cursorGlow = document.getElementById("cursor-glow");
if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  });
}

/* ---------------------------------------------------------------------
   4. Theme toggle (Dark / Light) — persists in memory for this session
--------------------------------------------------------------------- */
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const body = document.body;

function applyTheme(theme) {
  body.dataset.theme = theme;
  themeIcon.className = theme === "dark" ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
}
let currentTheme = "dark";
themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  applyTheme(currentTheme);
});

/* ---------------------------------------------------------------------
   5. Hamburger mobile menu
--------------------------------------------------------------------- */
const hamburger = document.getElementById("hamburger");
const mainNav = document.getElementById("main-nav");
hamburger.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});
navLinks.forEach((link) =>
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    hamburger.classList.remove("open");
  })
);

/* ---------------------------------------------------------------------
   6. Typed.js — hero role typing effect
--------------------------------------------------------------------- */
if (window.Typed) {
  new Typed("#typed-role", {
    strings: ["Python Backend Developer", "FastAPI Developer", "MySQL Developer", "Full Stack Developer"],
    typeSpeed: 55,
    backSpeed: 30,
    backDelay: 1400,
    loop: true,
    smartBackspace: true,
  });
}

/* ---------------------------------------------------------------------
   7. Terminal window — typed command lines (signature hero element)
--------------------------------------------------------------------- */
const terminalLines = [
  "INFO:     Uvicorn running on http://127.0.0.1:8000",
  "INFO:     Application startup complete.",
  "GET /api/projects        200 OK",
  "POST /api/contact        201 Created",
];
function typeTerminal() {
  const el = document.querySelector(".term-line-1");
  if (!el) return;
  let lineIndex = 0;
  let charIndex = 0;

  function typeChar() {
    if (lineIndex >= terminalLines.length) {
      setTimeout(() => {
        el.innerHTML = "";
        lineIndex = 0;
        charIndex = 0;
        typeChar();
      }, 1800);
      return;
    }
    const line = terminalLines[lineIndex];
    if (charIndex <= line.length) {
      const prefix = terminalLines.slice(0, lineIndex).map(l => `<br><span class="prompt">$</span> ${l}`).join("");
      el.innerHTML = prefix + `<br><span class="prompt">$</span> ` + line.slice(0, charIndex) + `<span class="typed-cursor">|</span>`;
      charIndex++;
      setTimeout(typeChar, 28);
    } else {
      lineIndex++;
      charIndex = 0;
      setTimeout(typeChar, 260);
    }
  }
  typeChar();
}
typeTerminal();

/* ---------------------------------------------------------------------
   8. Network canvas — animated node/particle background for hero
      (represents API request traffic — ties into backend-dev theme)
--------------------------------------------------------------------- */
(function networkCanvas() {
  const canvas = document.getElementById("network-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const heroSection = document.querySelector(".hero");
  let nodes = [];
  let w, h;

  function resize() {
    w = canvas.width = heroSection.offsetWidth;
    h = canvas.height = heroSection.offsetHeight;
    const count = Math.max(28, Math.floor((w * h) / 34000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(99,140,246,${0.12 * (1 - dist / 130)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(139,163,255,0.55)";
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
})();

/* ---------------------------------------------------------------------
   9. Tech Stack grid
--------------------------------------------------------------------- */
function renderTechStack() {
  const grid = document.getElementById("tech-grid");
  grid.innerHTML = TECH_STACK_ICONS.map(
    (t) => `<div class="tech-item"><i class="${t.icon}"></i><span>${t.name}</span></div>`
  ).join("");
}
renderTechStack();

/* ---------------------------------------------------------------------
   10. Skills — progress bars (loaded from API with fallback)
--------------------------------------------------------------------- */
async function renderSkills() {
  const data = await fetchJSON(`${API_BASE}/skills`, FALLBACK.skills);
  const list = data && data.length ? data : FALLBACK.skills;
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = list
    .map(
      (s) => `
    <div class="skill-item">
      <div class="skill-top"><span>${s.name}</span><span>${s.percent}%</span></div>
      <div class="skill-bar-track"><div class="skill-bar-fill" data-percent="${s.percent}"></div></div>
    </div>`
    )
    .join("");

  // Animate fill when scrolled into view
  const bars = grid.querySelectorAll(".skill-bar-fill");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.percent + "%";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  bars.forEach((b) => observer.observe(b));
}
renderSkills();

/* ---------------------------------------------------------------------
   11. Statistics counter animation
--------------------------------------------------------------------- */
function animateCounters() {
  const counters = document.querySelectorAll(".stat-number");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 1600;
        const start = performance.now();
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target).toLocaleString("en-US");
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = target.toLocaleString("en-US");
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => observer.observe(c));
}
animateCounters();

/* ---------------------------------------------------------------------
   12. Projects — fetch + render + filter (GET /api/projects)
--------------------------------------------------------------------- */
let allProjects = [];
const PROJECT_ICONS = ["bi-mortarboard", "bi-truck", "bi-book", "bi-hospital", "bi-film", "bi-journal-bookmark", "bi-boxes", "bi-window-stack"];

async function renderProjects() {
  const data = await fetchJSON(`${API_BASE}/projects`, FALLBACK.projects);
  allProjects = data && data.length ? data : FALLBACK.projects;
  paintProjects(allProjects);
}

function paintProjects(list) {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = list
    .map((p, i) => {
      const techs = (p.tech_stack || "").split(",").map((t) => t.trim()).filter(Boolean);
      return `
      <div class="project-card glass-card tilt-card" data-tilt data-tilt-max="5" data-tech="${techs.join(",")}">
        <div class="project-thumb"><i class="bi ${PROJECT_ICONS[i % PROJECT_ICONS.length]}"></i></div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="project-tech">${techs.map((t) => `<span>${t}</span>`).join("")}</div>
          <div class="project-links">
            <a href="${p.github_url || "#"}" target="_blank" rel="noopener"><i class="bi bi-github"></i> GitHub</a>
            <a href="${p.demo_url || "#"}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Demo</a>
          </div>
        </div>
      </div>`;
    })
    .join("");

  if (window.VanillaTilt) {
    VanillaTilt.init(grid.querySelectorAll(".tilt-card"), { max: 5, speed: 400, glare: false });
  }
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    if (filter === "all") {
      paintProjects(allProjects);
    } else {
      paintProjects(allProjects.filter((p) => (p.tech_stack || "").includes(filter)));
    }
  });
});

renderProjects();

/* ---------------------------------------------------------------------
   13. Experience timeline (GET /api/experiences)
--------------------------------------------------------------------- */
async function renderTimeline() {
  const data = await fetchJSON(`${API_BASE}/experiences`, FALLBACK.experiences);
  const list = data && data.length ? data : FALLBACK.experiences;
  const el = document.getElementById("timeline");
  el.innerHTML = list
    .map(
      (e) => `
    <div class="timeline-item">
      <span class="timeline-dot"></span>
      <span class="timeline-year">${e.year}</span>
      <h3>${e.title}</h3>
      <p>${e.description || ""}</p>
    </div>`
    )
    .join("");
}
renderTimeline();

/* ---------------------------------------------------------------------
   14. Certificates (GET /api/certificates)
--------------------------------------------------------------------- */
async function renderCertificates() {
  const data = await fetchJSON(`${API_BASE}/certificates`, FALLBACK.certificates);
  const list = data && data.length ? data : FALLBACK.certificates;
  const el = document.getElementById("certificates-grid");
  el.innerHTML = list
    .map(
      (c) => `
    <div class="cert-card glass-card">
      <div class="cert-icon"><i class="bi bi-patch-check-fill"></i></div>
      <div><h4>${c.name}</h4><span>${c.issuer || "Certificate"}</span></div>
    </div>`
    )
    .join("");
}
renderCertificates();

/* ---------------------------------------------------------------------
   15. Testimonial slider
--------------------------------------------------------------------- */
(function testimonialSlider() {
  const track = document.getElementById("testimonial-track");
  const dotsWrap = document.getElementById("testimonial-dots");
  if (!track) return;
  const slides = track.children;
  let index = 0;

  dotsWrap.innerHTML = Array.from(slides).map((_, i) => `<button aria-label="Slide ${i + 1}" class="${i === 0 ? "active" : ""}"></button>`).join("");
  const dots = dotsWrap.querySelectorAll("button");

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle("active", di === index));
  }
  dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));

  let autoplay = setInterval(() => goTo(index + 1), 5000);
  track.parentElement.addEventListener("mouseenter", () => clearInterval(autoplay));
  track.parentElement.addEventListener("mouseleave", () => (autoplay = setInterval(() => goTo(index + 1), 5000)));
})();

/* ---------------------------------------------------------------------
   16. Contact form — validation + POST /api/contact
--------------------------------------------------------------------- */
(function contactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit");

  function setError(field, message) {
    const errEl = form.querySelector(`.form-error[data-for="${field}"]`);
    const inputEl = form.querySelector(`#${field}`);
    if (errEl) errEl.textContent = message || "";
    if (inputEl) inputEl.classList.toggle("invalid", Boolean(message));
  }

  function validate(data) {
    let valid = true;
    if (!data.name || data.name.trim().length < 2) { setError("cf-name", "Vui lòng nhập tên hợp lệ."); valid = false; } else setError("cf-name", "");
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(data.email || "")) { setError("cf-email", "Email không hợp lệ."); valid = false; } else setError("cf-email", "");
    if (!data.message || data.message.trim().length < 5) { setError("cf-message", "Nội dung quá ngắn."); valid = false; } else setError("cf-message", "");
    return valid;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    if (!validate(payload)) {
      statusEl.textContent = "Vui lòng kiểm tra lại thông tin.";
      statusEl.className = "form-status error";
      return;
    }

    submitBtn.disabled = true;
    statusEl.textContent = "Đang gửi...";
    statusEl.className = "form-status";

    try {
      const res = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(6000),
      });
      if (!res.ok) throw new Error("Request failed");
      statusEl.textContent = "Gửi thành công! Cảm ơn bạn đã liên hệ, mình sẽ phản hồi sớm nhất.";
      statusEl.className = "form-status success";
      form.reset();
    } catch (err) {
      statusEl.textContent = "Không thể kết nối tới server. Vui lòng thử lại sau hoặc liên hệ trực tiếp qua email.";
      statusEl.className = "form-status error";
    } finally {
      submitBtn.disabled = false;
    }
  });
})();

/* ---------------------------------------------------------------------
   17. Footer year
--------------------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------------------------------------------------------------------
   18. Init AOS, ScrollReveal, VanillaTilt (static tilt cards on load)
--------------------------------------------------------------------- */
if (window.AOS) AOS.init({ duration: 800, once: true, offset: 60, easing: "ease-out-cubic" });

if (window.VanillaTilt) {
  VanillaTilt.init(document.querySelectorAll(".tilt-card"), { max: 6, speed: 400, glare: false });
}

if (window.ScrollReveal) {
  ScrollReveal().reveal(".stat-item", { distance: "24px", duration: 700, interval: 90, origin: "bottom" });
}
