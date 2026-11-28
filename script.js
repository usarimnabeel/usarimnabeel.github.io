/* ============================================================
   EDIT THIS BLOCK ONLY — everything on the site is built from it
   ============================================================ */
const SITE = {
  name: "Your Name",
  initials: ">_",                       // logo in the nav, e.g. "YN"
  status: "Open to internships & collaborations",
  roles: ["Computer Science student", "builder of useful things", "curious problem solver", "lifelong learner"],
  tagline: "I turn ideas into working projects: clean code, thoughtful design, and a lot of curiosity.",
  email: "you@example.com",
  resume: "",                           // e.g. "resume.pdf" (put the file in the repo). Leave "" to hide the button
  year: new Date().getFullYear(),

  terminal: [
    ["name", "Your Name"],
    ["studying", "BS Computer Science, Your University"],
    ["based_in", "Islamabad, Pakistan"],
    ["focus", "Web · Embedded · AI"],
    ["currently", "Building my next project"],
    ["fun_fact", "Runs on tea and curiosity"]
  ],

  about: [
    "I'm a <strong>student developer</strong> who loves building things that work in the real world, from websites to small hardware projects. Replace this paragraph with a short, honest story of what got you into tech.",
    "Right now I'm focused on <strong>learning in public</strong>, shipping projects, and getting better every week. Mention competitions, societies, or research interests here."
  ],
  stats: [
    { value: "10+", label: "Projects built" },
    { value: "3", label: "Languages used" },
    { value: "2", label: "Competitions" },
    { value: "∞", label: "Curiosity" }
  ],

  skills: [
    { title: "Languages", items: ["Python", "JavaScript", "C / C++", "SQL"] },
    { title: "Web", items: ["HTML5", "CSS3", "React", "Node.js", "Git"] },
    { title: "Embedded & IoT", items: ["Arduino", "ESP32", "Sensors", "MQTT"] },
    { title: "Tools & Soft skills", items: ["Linux", "Figma", "Teamwork", "Public speaking"] }
  ],

  // tags drive the filter buttons automatically
  projects: [
    {
      title: "Project One",
      desc: "One or two sentences: what it does, who it helps, and what you learned building it.",
      tags: ["Web"], stack: "JavaScript · CSS",
      repo: "https://github.com/yourusername/project-one", demo: ""
    },
    {
      title: "Project Two",
      desc: "Lead with the outcome (a result, a number, a prize). Recruiters skim, so make it count.",
      tags: ["Embedded", "IoT"], stack: "C++ · ESP32",
      repo: "https://github.com/yourusername/project-two", demo: ""
    },
    {
      title: "Project Three",
      desc: "Something you're proud of, even if it's small. Finished and explained beats huge and unfinished.",
      tags: ["Python", "AI"], stack: "Python",
      repo: "https://github.com/yourusername/project-three", demo: "https://example.com"
    }
  ],

  journey: [
    { when: "2025 — Present", title: "BS Computer Science", place: "Your University", text: "Relevant coursework, GPA if strong, societies you lead or join." },
    { when: "2025", title: "Competition / Hackathon", place: "Event name", text: "What you built and how you placed." },
    { when: "2023 — 2025", title: "College / A-Levels / FSc", place: "Your College", text: "A highlight that shows your direction." }
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/yourusername" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yourusername" }
    // { label: "X", url: "https://x.com/you" },
  ]
};

/* ============================================================
   Everything below builds the page. You shouldn't need to edit it.
   ============================================================ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- render content ---------- */
document.title = `${SITE.name} — Student Developer`;
$("#name").textContent = SITE.name;
$("#logoMark").textContent = SITE.initials;
$("#status").textContent = SITE.status;
$("#tagline").textContent = SITE.tagline;
$("#copy").textContent = `© ${SITE.year} ${SITE.name}`;
$("#aboutText").innerHTML = SITE.about.map(p => `<p>${p}</p>`).join("");
$("#stats").innerHTML = SITE.stats.map(s => `<li><b>${esc(s.value)}</b><span>${esc(s.label)}</span></li>`).join("");
$("#skillsGrid").innerHTML = SITE.skills.map(g =>
  `<div class="card reveal"><h3>${esc(g.title)}</h3><ul class="chips">${g.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("");
$("#timeline").innerHTML = SITE.journey.map(j =>
  `<li class="reveal"><span class="when">${esc(j.when)}</span><h3>${esc(j.title)}</h3><div class="place">${esc(j.place)}</div><p>${esc(j.text)}</p></li>`).join("");
$("#socials").innerHTML = SITE.socials.map(s =>
  `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} ↗</a></li>`).join("");

const mail = `mailto:${SITE.email}`;
$("#emailBtn").href = mail;
const resumeBtn = $("#resumeBtn");
if (SITE.resume) resumeBtn.href = SITE.resume; else resumeBtn.remove();

/* projects + filters */
const tags = ["All", ...new Set(SITE.projects.flatMap(p => p.tags))];
$("#filters").innerHTML = tags.map((t, i) => `<button class="${i ? "" : "on"}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
$("#projectGrid").innerHTML = SITE.projects.map(p => `
  <article class="card project reveal" data-tags="${esc(p.tags.join("|"))}">
    <div class="top"><span>${esc(p.stack)}</span><span>${esc(p.tags[0])}</span></div>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.desc)}</p>
    <div class="links">
      ${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Code ↗</a>` : ""}
      ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo ↗</a>` : ""}
    </div>
  </article>`).join("");

$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.classList.toggle("on", x === b));
  $$(".project").forEach(c => c.classList.toggle("hide", b.dataset.tag !== "All" && !c.dataset.tags.split("|").includes(b.dataset.tag)));
});

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
}

/* ---------- typed roles ---------- */
(function typed() {
  const el = $("#typed"); let r = 0, c = 0, del = false;
  if (reduceMotion) { el.textContent = SITE.roles[0]; return; }
  (function tick() {
    const word = SITE.roles[r];
    c += del ? -1 : 1;
    el.textContent = word.slice(0, c);
    let wait = del ? 35 : 75;
    if (!del && c === word.length) { del = true; wait = 1400; }
    else if (del && c === 0) { del = false; r = (r + 1) % SITE.roles.length; wait = 350; }
    setTimeout(tick, wait);
  })();
})();

/* ---------- terminal card ---------- */
(function terminal() {
  const pre = $("#termBody");
  const lines = [`<span class="t-prompt">$</span> cat about.json`, ...SITE.terminal.map(([k, v]) =>
    `  <span class="t-key">"${esc(k)}"</span>: <span class="t-val">"${esc(v)}"</span>`)];
  if (reduceMotion) { pre.innerHTML = lines.join("\n"); return; }
  let i = 0;
  (function next() {
    if (i >= lines.length) { pre.innerHTML += `\n<span class="t-prompt">$</span> <span class="caret">▍</span>`; return; }
    pre.innerHTML += (i ? "\n" : "") + lines[i++];
    setTimeout(next, 380);
  })();
})();

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${Math.min(i % 6, 5) * 70}ms`; io.observe(el); });

/* ---------- scroll progress + active nav ---------- */
const bar = $(".progress");
const links = $$(".nav nav a");
const sections = links.map(a => $(a.getAttribute("href")));
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100}%`;
  const y = scrollY + innerHeight * 0.35;
  sections.forEach((s, i) => links[i].classList.toggle("active", s && s.offsetTop <= y && s.offsetTop + s.offsetHeight > y));
}, { passive: true });

/* ---------- cursor glow + card spotlight ---------- */
addEventListener("pointermove", e => {
  document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
  document.documentElement.style.setProperty("--my", `${e.clientY}px`);
  const card = e.target.closest && e.target.closest(".card");
  if (card) {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--cx", `${e.clientX - r.left}px`);
    card.style.setProperty("--cy", `${e.clientY - r.top}px`);
    if (card.classList.contains("project") && !reduceMotion) {
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-4px)`;
    }
  }
});
document.addEventListener("pointerout", e => {
  const card = e.target.closest && e.target.closest(".project");
  if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
});

/* ---------- theme ---------- */
const root = document.documentElement;
function setTheme(t) {
  root.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]').content = t === "dark" ? "#0b0d12" : "#f6f7fb";
  try { localStorage.setItem("theme", t); } catch (_) {}
}
try {
  const saved = localStorage.getItem("theme");
  if (saved) setTheme(saved);
  else if (matchMedia("(prefers-color-scheme: light)").matches) setTheme("light");
} catch (_) {}
const toggleTheme = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");
$("#themeToggle").addEventListener("click", toggleTheme);

/* ---------- email ---------- */
async function copyEmail() {
  try { await navigator.clipboard.writeText(SITE.email); toast("Email copied ✓"); }
  catch (_) { toast(SITE.email); }
}
$("#copyEmail").addEventListener("click", copyEmail);

/* ---------- command palette (Ctrl/Cmd + K) ---------- */
const palette = $("#palette"), input = $("#paletteInput"), list = $("#paletteList");
const go = id => () => { location.hash = id; };
const commands = [
  { label: "Go to About", hint: "g a", run: go("about") },
  { label: "Go to Skills", hint: "g s", run: go("skills") },
  { label: "Go to Projects", hint: "g p", run: go("projects") },
  { label: "Go to Journey", hint: "g j", run: go("journey") },
  { label: "Go to Contact", hint: "g c", run: go("contact") },
  { label: "Toggle light / dark theme", hint: "t", run: toggleTheme },
  { label: "Copy email address", hint: "e", run: copyEmail },
  ...SITE.socials.map(s => ({ label: `Open ${s.label}`, hint: "↗", run: () => open(s.url, "_blank", "noopener") }))
];
let shown = commands, sel = 0;
function drawPalette() {
  list.innerHTML = shown.map((c, i) => `<li role="option" class="${i === sel ? "sel" : ""}" data-i="${i}">${esc(c.label)}<small>${esc(c.hint)}</small></li>`).join("")
    || `<li>No matches</li>`;
}
function openPalette() { palette.hidden = false; input.value = ""; shown = commands; sel = 0; drawPalette(); input.focus(); }
function closePalette() { palette.hidden = true; }
function runSel() { const c = shown[sel]; if (c) { closePalette(); c.run(); } }
input.addEventListener("input", () => {
  const q = input.value.toLowerCase();
  shown = commands.filter(c => c.label.toLowerCase().includes(q)); sel = 0; drawPalette();
});
input.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { sel = Math.min(sel + 1, shown.length - 1); drawPalette(); e.preventDefault(); }
  else if (e.key === "ArrowUp") { sel = Math.max(sel - 1, 0); drawPalette(); e.preventDefault(); }
  else if (e.key === "Enter") runSel();
});
list.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) { sel = +li.dataset.i; runSel(); } });
palette.addEventListener("click", e => { if (e.target === palette) closePalette(); });
$("#openPalette").addEventListener("click", openPalette);
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); palette.hidden ? openPalette() : closePalette(); }
  else if (e.key === "Escape" && !palette.hidden) closePalette();
});

/* ---------- interactive network background ---------- */
(function network() {
  if (reduceMotion) return;
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let w, h, dpr, pts = [];
  const mouse = { x: -999, y: -999 };
  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
    cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    const n = Math.min(90, Math.floor((innerWidth * innerHeight) / 17000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.35 * dpr, vy: (Math.random() - 0.5) * 0.35 * dpr }));
  }
  addEventListener("resize", resize); resize();
  addEventListener("pointermove", e => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr; });
  function color() { return root.dataset.theme === "dark" ? "139,92,246" : "109,63,224"; }
  (function frame() {
    ctx.clearRect(0, 0, w, h);
    const rgb = color(), max = 150 * dpr;
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 120 * dpr) { p.x += dx / d * 0.8; p.y += dy / d * 0.8; }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      ctx.fillStyle = `rgba(${rgb},0.6)`;
      ctx.beginPath(); ctx.arc(a.x, a.y, 1.6 * dpr, 0, 6.283); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < max) {
          ctx.strokeStyle = `rgba(${rgb},${(1 - d / max) * 0.28})`;
          ctx.lineWidth = dpr * 0.8;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  })();
})();
