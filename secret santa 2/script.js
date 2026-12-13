// Put your WhatsApp number here with country code, no + or spaces (e.g. "919876543210").
// Leave empty if you don't want a WhatsApp button.
const WHATSAPP_NUMBER = "";

const $ = (s) => document.querySelector(s);
const toast = (msg) => {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.id);
  toast.id = setTimeout(() => t.classList.remove("show"), 1800);
};

/* ---------- string lights ---------- */
const colors = ["#ff4d4d", "#ffd24d", "#4dff88", "#4da6ff", "#ff7ad9"];
const lights = $(".lights");
for (let i = 0; i < 18; i++) {
  const b = document.createElement("i");
  b.style.background = colors[i % colors.length];
  b.style.color = colors[i % colors.length];
  b.style.animationDelay = Math.random() * 1.5 + "s";
  b.style.marginTop = 4 + Math.random() * 8 + "px";
  lights.appendChild(b);
}

/* ---------- floating christmas trees ---------- */
function treeSVG() {
  const tiers = [[100,18,52,100],[100,58,38,150],[100,98,24,212]]; // apex x, apex y, left x, base y
  let s = '<svg viewBox="0 0 200 270"><rect x="90" y="205" width="20" height="34" fill="#6b4226"/>';
  tiers.forEach(([ax, ay, lx, by]) => {
    s += `<polygon points="${ax},${ay} ${lx},${by} ${200 - lx},${by}" fill="#1f6b43" stroke="#134d2f" stroke-width="2"/>`;
  });
  s += '<polygon points="100,2 106,15 120,15 109,23 113,37 100,29 87,37 91,23 80,15 94,15" fill="#ffd24d"/>';
  tiers.forEach(([ax, ay, lx, by]) => {
    for (let i = 0; i < 7; i++) {
      const y = ay + 14 + Math.random() * (by - ay - 22);
      const half = ((y - ay) / (by - ay)) * (100 - lx) - 8;
      const x = 100 + (Math.random() * 2 - 1) * half;
      const c = colors[Math.floor(Math.random() * colors.length)];
      const d = (Math.random() * 1.5).toFixed(2);
      s += `<g class="bulb" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="8" fill="${c}" opacity=".3"/><circle cx="${x}" cy="${y}" r="3.6" fill="${c}"/></g>`;
    }
  });
  const gifts = [[40,228,34,30,'#c0392b','#ffd24d'],[78,236,30,26,'#2c6fbb','#fff'],[118,230,36,32,'#f2f2f2','#c0392b'],[152,238,28,24,'#e8b44a','#c0392b']];
  gifts.forEach(([x, y, w, h, b, r]) => {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${b}" stroke="#0006"/><rect x="${x + w / 2 - 3}" y="${y}" width="6" height="${h}" fill="${r}"/><rect x="${x}" y="${y + h / 2 - 3}" width="${w}" height="6" fill="${r}"/><path d="M${x + w / 2} ${y} q-12 -12 -14 -2 z M${x + w / 2} ${y} q12 -12 14 -2 z" fill="${r}"/>`;
  });
  return s + '</svg>';
}
const santaSVG = `<svg viewBox="0 0 120 130" class="santa"><circle cx="60" cy="62" r="34" fill="#f2c9a0"/><path d="M22 70q38 70 76 0q-10 40 -38 40t-38 -40z" fill="#fff"/><path d="M24 52q36 -50 72 0q-36 -14 -72 0z" fill="#c0392b"/><rect x="22" y="46" width="76" height="14" rx="7" fill="#fff"/><circle cx="98" cy="30" r="9" fill="#fff"/><circle cx="48" cy="66" r="3" fill="#222"/><circle cx="72" cy="66" r="3" fill="#222"/><circle cx="60" cy="74" r="5" fill="#e59a8a"/><path d="M40 80q20 -10 40 0q-20 14 -40 0z" fill="#fff"/></svg>`;
function applyFallback(img) {
  if (img.dataset.done) return;
  img.dataset.done = 1;
  const w = document.createElement("div");
  if (img.dataset.fallback === "santa") { w.innerHTML = santaSVG; img.replaceWith(w.firstChild); }
  else { img.replaceWith(Object.assign(document.createElement("div"), { innerHTML: treeSVG() }).firstChild); }
}
document.querySelectorAll(".tree").forEach((t) => (t.innerHTML = '<img src="images/tree.png" alt="" data-fallback="tree">'));
document.querySelectorAll("img[data-fallback]").forEach((img) => {
  img.addEventListener("error", () => applyFallback(img));
  if (img.complete && img.naturalWidth === 0) applyFallback(img);
});

/* ---------- snow ---------- */
const snow = $("#snow"), sc = snow.getContext("2d");
let flakes = [];
function sizeCanvas() {
  snow.width = fw.width = innerWidth;
  snow.height = fw.height = innerHeight;
}
const fw = $("#fw"), fc = fw.getContext("2d");
sizeCanvas();
addEventListener("resize", sizeCanvas);
for (let i = 0; i < 110; i++)
  flakes.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 2.6 + 0.8, s: Math.random() * 0.8 + 0.3, d: Math.random() * 6 });
(function snowLoop(t = 0) {
  sc.clearRect(0, 0, snow.width, snow.height);
  sc.fillStyle = "rgba(255,255,255,.85)";
  flakes.forEach((f) => {
    f.y += f.s;
    f.x += Math.sin(t / 900 + f.d) * 0.4;
    if (f.y > snow.height) { f.y = -5; f.x = Math.random() * snow.width; }
    sc.beginPath(); sc.arc(f.x, f.y, f.r, 0, 7); sc.fill();
  });
  requestAnimationFrame(snowLoop);
})();

/* ---------- screens ---------- */
function show(id) {
  document.body.classList.toggle("gate", id === "#gate");
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("show"));
  $(id).classList.add("show");
  scrollTo(0, 0);
}

/* 1. Get in */
$("#btnIn").addEventListener("click", () => show("#letter"));

/* 2. "I will share this" - runs away, cannot be clicked */
const runBtn = $("#btnShare");
const taunts = ["Nope 😏", "Too slow!", "Not today!", "Nice try 😂", "Catch me if you can!"];
let moving = false;
function dodge() {
  if (!runBtn.classList.contains("run")) {
    const r = runBtn.getBoundingClientRect();
    runBtn.style.left = r.left + "px";
    runBtn.style.top = r.top + "px";
    runBtn.classList.add("run");
    // keep a gap in the layout so other buttons don't jump
    const ph = document.createElement("div");
    ph.style.height = r.height + "px";
    runBtn.parentNode.insertBefore(ph, runBtn);
  }
  const w = runBtn.offsetWidth, h = runBtn.offsetHeight;
  const x = Math.random() * (innerWidth - w - 20) + 10;
  const y = Math.random() * (innerHeight - h - 80) + 60;
  runBtn.style.left = x + "px";
  runBtn.style.top = y + "px";
  if (Math.random() < 0.35) toast(taunts[Math.floor(Math.random() * taunts.length)]);
}
addEventListener("pointermove", (e) => {
  const r = runBtn.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  if (Math.hypot(e.clientX - cx, e.clientY - cy) < 110 && $("#gate").classList.contains("show")) dodge();
});
["pointerdown", "touchstart", "mouseenter", "focus"].forEach((ev) =>
  runBtn.addEventListener(ev, (e) => { e.preventDefault(); dodge(); }, { passive: false }));
runBtn.addEventListener("click", (e) => { e.preventDefault(); e.stopImmediatePropagation(); dodge(); });

/* 3. Santa Shower - fireworks */
let rockets = [], sparks = [], firing = false;
const palette = ["#ff4d4d", "#ffd24d", "#4dff88", "#4da6ff", "#ff7ad9", "#ffffff", "#ffa94d"];

function launch() {
  rockets.push({ x: Math.random() * fw.width * 0.8 + fw.width * 0.1, y: fw.height,
    ty: Math.random() * fw.height * 0.4 + 60, vy: -(8 + Math.random() * 3),
    c: palette[Math.floor(Math.random() * palette.length)] });
}
function burst(x, y, c) {
  const n = 70 + Math.floor(Math.random() * 40);
  for (let i = 0; i < n; i++) {
    const a = (Math.PI * 2 * i) / n, sp = Math.random() * 4.5 + 1;
    sparks.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, c });
  }
}
function fwLoop() {
  fc.globalCompositeOperation = "destination-out";
  fc.fillStyle = "rgba(0,0,0,.22)";
  fc.fillRect(0, 0, fw.width, fw.height);
  fc.globalCompositeOperation = "lighter";
  rockets = rockets.filter((r) => {
    r.y += r.vy;
    fc.fillStyle = r.c; fc.fillRect(r.x, r.y, 3, 10);
    if (r.y <= r.ty) { burst(r.x, r.y, r.c); return false; }
    return true;
  });
  sparks = sparks.filter((p) => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.vx *= 0.985; p.life -= 0.012;
    fc.globalAlpha = Math.max(p.life, 0);
    fc.fillStyle = p.c;
    fc.beginPath(); fc.arc(p.x, p.y, 2, 0, 7); fc.fill();
    fc.globalAlpha = 1;
    return p.life > 0;
  });
  if (firing || sparks.length || rockets.length) requestAnimationFrame(fwLoop);
}
$("#btnSanta").addEventListener("click", () => {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("show"));
  document.body.classList.remove("gate");
  $("#finale").classList.add("show");
  firing = true;
  fwLoop();
  const timer = setInterval(() => { launch(); if (Math.random() < 0.5) launch(); }, 350);
  setTimeout(() => { clearInterval(timer); firing = false; }, 9000);
});
$("#btnBack").addEventListener("click", () => {
  $("#finale").classList.remove("show");
  firing = false; rockets = []; sparks = [];
  fc.clearRect(0, 0, fw.width, fw.height);
  show("#gate");
});

/* ---------- letter: language tabs ---------- */
document.querySelectorAll(".tab").forEach((tab) =>
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab, .lang").forEach((el) => el.classList.remove("active"));
    tab.classList.add("active");
    $("#" + tab.dataset.lang).classList.add("active");
  }));

/* ---------- like / not like ---------- */
const reply = $("#reply");
$("#btnLike").addEventListener("click", () => {
  reply.innerHTML = "I hope this secret santa will make you happy, if you like it send a Hi in whatsapp 💌";
  if (WHATSAPP_NUMBER)
    reply.innerHTML += `<br><a href="https://wa.me/${WHATSAPP_NUMBER}?text=Hi" target="_blank" rel="noopener">Send Hi 👋</a>`;
});
$("#btnDislike").addEventListener("click", () => {
  reply.textContent = "Sorry, will meet again in next secret santa 🥲";
});
