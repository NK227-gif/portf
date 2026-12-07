const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const deco = {
  circle: `<svg class="deco" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,
  triangle: `<svg class="deco" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6 44 42H4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>`,
  square: `<svg class="deco" viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="7" width="34" height="34" rx="3" fill="none" stroke="currentColor" stroke-width="3"/></svg>`,
  arrow: `<svg class="deco" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24h30M26 12l12 12-12 12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

const heading = (shape, label, title) =>
  `<div class="sec-head">${deco[shape]}<div><h2>${esc(title)}</h2></div></div>`;

const chips = (list, small = false) =>
  `<ul class="chips${small ? " small" : ""}">${list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

const timeline = (items) =>
  items
    .map(
      (e) => `<article class="entry">
  <div class="entry-head"><h3>${esc(e.title)} <span class="at">@ ${esc(e.org)}</span></h3><span class="period">${esc(e.period)}</span></div>
  <ul class="points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
  ${e.projects ? `<h4 class="entry-sub">Projects built in this role</h4>${projectGrid(e.projects, 0, Math.min(e.projects.length, 4))}` : ""}
</article>`
    )
    .join("");

const shot = (p) => {
  const imgs = p.images || (p.image ? [p.image] : []);
  return imgs.length
    ? `<button class="shot has-img" type="button" data-images='${esc(JSON.stringify(imgs))}' aria-label="View ${esc(p.title)} screenshots"><img src="${esc(imgs[0])}" alt="${esc(p.title)} screenshot" loading="lazy" />${imgs.length > 1 ? `<span class="count">1 / ${imgs.length}</span>` : ""}</button>`
    : "";
};

const projectCard = (p) => `<article class="project">
        ${shot(p)}
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          ${p.stats && p.stats.length ? `<ul class="stats">${p.stats.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          <p>${esc(p.description)}</p>
          ${chips(p.tech, true)}
        </div>
      </article>`;

const projectGrid = (list, perPage, cols) =>
  `<div class="grid${cols ? ` cols-${cols}` : ""}"${perPage ? ` data-per-page="${perPage}"` : ""}>${list.map(projectCard).join("")}</div>${perPage ? '<div class="pager"></div>' : ""}`;

export function render(s) {
  const tabs = Object.keys(s.skills);
  const year = new Date().getFullYear();
  const socials = s.socials.filter((x) => x.href && !/your-username/.test(x.href));
  const linkedin = socials.find((x) => /linkedin/i.test(x.label));

  return `
<canvas id="bg" aria-hidden="true"></canvas>
<div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
<div class="spot" id="spot" aria-hidden="true"></div>
<div class="progress" id="progress"></div>
<header class="nav"><div class="nav-in">
  <div class="brand"><a href="#top" class="logo">${esc(s.handle)}</a>${(s.headerParts || []).map((x) => `<span class="sep" aria-hidden="true">·</span><span class="brand-part">${esc(x)}</span>`).join("")}${linkedin ? `<span class="sep" aria-hidden="true">·</span><a href="${esc(linkedin.href)}" class="brand-link" target="_blank" rel="noopener">${esc(linkedin.label)}</a>` : ""}</div>
  <nav>
    <a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#projects">Self Projects</a><a href="#achievements">Achievements</a>
    <a href="#contact" class="nav-contact">Contact</a>
  </nav>
</div></header>

<main id="top">
  <section class="hero">
    <div class="hero-text">
      <p class="prompt"><span class="dollar">$</span> whoami <span class="arrow">→</span> <span id="typed" data-roles='${esc(JSON.stringify(s.roles))}'></span><span class="cursor"></span></p>
      <h1>${esc(s.tagline)}</h1>
      <p class="lead">${esc(s.intro)}</p>
      <div class="actions">
        <a class="btn primary" href="#experience">See My Work</a>
        ${s.resume && s.resume !== "#" ? `<a class="btn" href="${esc(s.resume)}">Resume</a>` : ""}
      </div>
    </div>
    <div class="hero-side">
    ${s.photo ? `<img class="avatar" src="${esc(s.photo)}" alt="Portrait of ${esc(s.name)}" width="320" height="320" />` : ""}
    <div class="code-card" aria-hidden="true">
      <div class="code-bar"><i></i><i></i><i></i><span>developer.ts</span></div>
<pre><code><span class="k">const</span> <span class="v">developer</span> = {
  <span class="p">name</span>: <span class="s">"${esc(s.name)}"</span>,
  <span class="p">role</span>: <span class="s">"${esc(s.role)}"</span>,
  <span class="p">company</span>: <span class="s">"${esc(s.company)}"</span>,
  <span class="p">stack</span>: [<span class="s">"Rails"</span>, <span class="s">"React"</span>,
    <span class="s">"TypeScript"</span>, <span class="s">"SQL"</span>],
  <span class="p">currently</span>: <span class="s">"${esc(s.currently)}"</span>,
};</code></pre>
    </div>
    </div>
  </section>

  <section id="skills">
    ${heading("circle", "skills", "Skills")}
    <div class="tabs" role="tablist">${tabs
      .map((t, i) => `<button class="tab${i === 0 ? " active" : ""}" role="tab" data-tab="${esc(t)}">${esc(t)}</button>`)
      .join("")}</div>
    ${tabs
      .map((t, i) => `<div class="tab-panel${i === 0 ? " active" : ""}" data-panel="${esc(t)}">${chips(s.skills[t])}</div>`)
      .join("")}
    <h3 class="sub">Work Stack</h3>
    ${chips(s.workStack)}
  </section>

  <section id="experience">
    ${heading("square", "experience", "Experience")}
    ${timeline(s.experience)}
  </section>

  <section id="projects">
    ${heading("triangle", "self projects", "Self Projects")}
    ${projectGrid(s.projects, 3, 2)}
  </section>

  <section id="achievements">
    ${heading("triangle", "achievements", "Achievements")}
    ${timeline(s.achievements)}
  </section>

  <section id="contact">
    ${heading("arrow", "contact", "Let's talk")}
    <p class="lead">Have a project or an opportunity in mind? Send a message.</p>
    <p class="mail"><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></p>
    <ul class="socials">${socials.map((x) => `<li><a href="${esc(x.href)}" target="_blank" rel="noopener">${esc(x.label)}</a></li>`).join("")}</ul>
    <form id="contact-form" data-email="${esc(s.email)}" data-endpoint="${esc(s.formEndpoint || "")}">
      <label>Name<input name="name" required /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Message<textarea name="message" rows="5" required></textarea></label>
      <input type="text" name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true" />
      <button class="btn primary" type="submit">Send Message</button>
      <p class="form-status" role="status" aria-live="polite"></p>
    </form>
  </section>
</main>

<div class="lightbox" id="lightbox" hidden><img alt="" /><button type="button" class="lb-close" aria-label="Close">×</button><button type="button" class="lb-nav lb-prev" aria-label="Previous">‹</button><button type="button" class="lb-nav lb-next" aria-label="Next">›</button><span class="lb-count"></span></div>

<footer><div class="foot-in"><span>© ${year} ${esc(s.name)}</span><span>${esc(s.role)} · ${esc(s.company)}</span></div></footer>`;
}
