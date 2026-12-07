// Skill tabs
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.querySelectorAll(".tab-panel").forEach((p) =>
      p.classList.toggle("active", p.dataset.panel === tab.dataset.tab)
    );
  });
});

// Project pagination (each grid with data-per-page gets its own pager)
document.querySelectorAll(".grid[data-per-page]").forEach((grid) => {
  const pager = grid.nextElementSibling;
  if (!pager || !pager.classList.contains("pager")) return;
  const per = Number(grid.dataset.perPage) || 3;
  const cards = [...grid.children];
  const pages = Math.ceil(cards.length / per);
  if (pages < 2) return;
  const show = (n) => {
    cards.forEach((c, i) => (c.hidden = Math.floor(i / per) !== n));
    [...pager.children].forEach((b, i) => b.classList.toggle("active", i === n));
  };
  for (let i = 0; i < pages; i++) {
    const b = document.createElement("button");
    b.textContent = i + 1;
    b.addEventListener("click", () => show(i));
    pager.appendChild(b);
  }
  show(0);
});

// Contact form: posts JSON to the contact server; falls back to the visitor's email app if no API is configured
const form = document.getElementById("contact-form");
if (form) {
  const status = form.querySelector(".form-status");
  const btn = form.querySelector("button[type=submit]");
  const say = (msg, ok) => { status.textContent = msg; status.dataset.state = ok ? "ok" : "error"; };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      const body = `${d.message}\n\n${d.name} (${d.email})`;
      location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent("Portfolio message from " + d.name)}&body=${encodeURIComponent(body)}`;
      return;
    }
    btn.disabled = true; say("Sending…", true);
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Request failed");
      form.reset(); say("Thanks! Your message was sent. I'll get back to you soon.", true);
    } catch (err) {
      say(`${err.message || "Could not send."} You can also email me at ${form.dataset.email}.`, false);
    } finally { btn.disabled = false; }
  });
}

// ===================== creative layer =====================
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

// --- typing roles in the hero ---
const typed = document.getElementById("typed");
if (typed) {
  const roles = JSON.parse(typed.dataset.roles || "[]");
  if (reduce || !roles.length) {
    typed.textContent = roles[0] || "";
  } else {
    let r = 0, i = 0, del = false;
    const tick = () => {
      const word = roles[r];
      typed.textContent = word.slice(0, i);
      if (!del && i === word.length) { del = true; return setTimeout(tick, 1400); }
      if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
      i += del ? -1 : 1;
      setTimeout(tick, del ? 35 : 75);
    };
    tick();
  }
}

// --- scroll reveal ---
const targets = document.querySelectorAll(".sec-head, .entry, .project, .about > *, .quote blockquote, .tabs, .chips, .sub, #contact > *, .pager");
targets.forEach((el, n) => { el.classList.add("reveal"); el.style.setProperty("--d", (n % 3) * 0.08 + "s"); });
if ("IntersectionObserver" in window && !reduce) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
  targets.forEach((el) => io.observe(el));
} else targets.forEach((el) => el.classList.add("in"));

// --- scroll progress bar ---
const bar = document.getElementById("progress");
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
};
addEventListener("scroll", onScroll, { passive: true }); onScroll();

// --- mouse: spotlight, card glow, code-card tilt ---
const spot = document.getElementById("spot");
const mouse = { x: -9999, y: -9999 };
const projectCards = [...document.querySelectorAll(".project")];
const codeCard = document.querySelector(".code-card");
let moveQueued = false;
// mousemove can fire hundreds of times a second; do the layout reads/writes once per frame
const applyMove = () => {
  moveQueued = false;
  if (spot) spot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
  const rects = projectCards.map((c) => c.getBoundingClientRect());
  projectCards.forEach((c, i) => {
    c.style.setProperty("--mx", mouse.x - rects[i].left + "px");
    c.style.setProperty("--my", mouse.y - rects[i].top + "px");
  });
  if (codeCard && !reduce) {
    const b = codeCard.getBoundingClientRect();
    const dx = (mouse.x - (b.left + b.width / 2)) / innerWidth;
    const dy = (mouse.y - (b.top + b.height / 2)) / innerHeight;
    codeCard.style.transform = `perspective(900px) rotateY(${dx * 14}deg) rotateX(${-dy * 14}deg)`;
  }
};
addEventListener("mousemove", (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  if (!moveQueued) { moveQueued = true; requestAnimationFrame(applyMove); }
});
addEventListener("mouseleave", () => { mouse.x = mouse.y = -9999; });

// --- animated background: drifting code glyphs linked by lines ---
const cv = document.getElementById("bg");
if (cv) {
  const ctx = cv.getContext("2d");
  const glyphs = ["{ }", "</>", "( )", "=>", "01", "SQL", "[ ]", ";", "#", "&&", "::", "fn", "git", "api", "0x"];
  let w, h, dpr, nodes = [];
  const build = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(90, Math.floor((w * h) / 17000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      g: Math.random() < 0.38 ? glyphs[(Math.random() * glyphs.length) | 0] : null,
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.font = "13px ui-monospace, Menlo, Consolas, monospace";
    for (const a of nodes) {
      a.x += a.vx; a.y += a.vy;
      if (a.x < -20) a.x = w + 20; else if (a.x > w + 20) a.x = -20;
      if (a.y < -20) a.y = h + 20; else if (a.y > h + 20) a.y = -20;
      const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (md < 170) { a.x += (mouse.x - a.x) * 0.004; a.y += (mouse.y - a.y) * 0.004; }
      if (a.g) { ctx.fillStyle = "rgba(94,234,212,.42)"; ctx.fillText(a.g, a.x, a.y); }
      else { ctx.fillStyle = "rgba(167,139,250,.55)"; ctx.beginPath(); ctx.arc(a.x, a.y, 1.8, 0, 6.283); ctx.fill(); }
      if (md < 190) {
        ctx.strokeStyle = `rgba(94,234,212,${(1 - md / 190) * 0.55})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 130) { ctx.strokeStyle = `rgba(120,160,200,${(1 - d / 130) * 0.30})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  build(); draw();
  addEventListener("resize", () => { build(); if (reduce) draw(); });
}

// --- screenshot lightbox (supports several images per project) ---
const lb = document.getElementById("lightbox");
if (lb) {
  const big = lb.querySelector("img");
  const count = lb.querySelector(".lb-count");
  let list = [], idx = 0;
  const show = () => {
    big.src = list[idx];
    count.textContent = list.length > 1 ? `${idx + 1} / ${list.length}` : "";
    lb.classList.toggle("single", list.length < 2);
  };
  const step = (d) => { idx = (idx + d + list.length) % list.length; show(); };
  const close = () => { lb.hidden = true; big.removeAttribute("src"); };
  document.querySelectorAll(".shot.has-img").forEach((b) =>
    b.addEventListener("click", () => {
      list = JSON.parse(b.dataset.images || "[]");
      if (!list.length) return;
      idx = 0; show(); lb.hidden = false;
    })
  );
  lb.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); step(-1); });
  lb.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); step(1); });
  lb.addEventListener("click", close);
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && list.length > 1) step(-1);
    else if (e.key === "ArrowRight" && list.length > 1) step(1);
  });
}
