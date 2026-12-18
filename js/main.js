// ===== Шапка: прозрачная над первым экраном, сплошная при скролле =====
const header = document.getElementById("header");
const callFab = document.querySelector(".call-fab");

// В контактах и ниже кнопка звонка не нужна (там свои «Ara» и WhatsApp) — прячем, чтобы не перекрывала их
let pastContacts = false;

function onScroll() {
  // фон шапки появляется почти сразу: на низких экранах текст первого экрана не проходит под прозрачным логотипом
  header.classList.toggle("is-solid", window.scrollY > 10);
  callFab.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8 && !pastContacts);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

new IntersectionObserver(([e]) => {
  pastContacts = e.isIntersecting || e.boundingClientRect.top < 0;
  onScroll();
}).observe(document.getElementById("iletisim"));

// ===== Бургер-меню на телефоне =====
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setNav(open) {
  nav.classList.toggle("is-open", open);
  document.body.style.overflow = open ? "hidden" : "";
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
}
burger.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));

// ===== Слайдер первого экрана =====
const slides = document.querySelectorAll(".hero__slide");
const dotsWrap = document.getElementById("heroDots");
slides.forEach(() => dotsWrap.appendChild(document.createElement("span")));
const dots = dotsWrap.querySelectorAll("span");
let current = 0;
dots[0].classList.add("is-active");

// Второе и третье фото грузим только после загрузки страницы — первый экран показывается быстрее
function loadRestSlides() {
  document.querySelectorAll(".hero__slide source[data-srcset]").forEach((s) => { s.srcset = s.dataset.srcset; s.removeAttribute("data-srcset"); });
  document.querySelectorAll(".hero__slide img[data-src]").forEach((i) => { i.src = i.dataset.src; i.removeAttribute("data-src"); });
}
if (document.readyState === "complete") loadRestSlides();
else window.addEventListener("load", loadRestSlides);

const slideReady = (s) => { const im = s.querySelector("img"); return im.complete && im.naturalWidth > 0; };
setInterval(() => {
  if (!slideReady(slides[(current + 1) % slides.length])) return; // следующее фото ещё грузится — ждём
  slides[current].classList.remove("is-active");
  dots[current].classList.remove("is-active");
  current = (current + 1) % slides.length;
  slides[current].classList.add("is-active");
  dots[current].classList.add("is-active");
}, 5500);

// ===== Зима: огоньки на первом экране и гирлянда =====
// Включается классом "winter" на <body> в index.html.
if (document.body.classList.contains("winter")) {
  makeBokeh();
  makeGarland();
}

function makeBokeh() {
  const box = document.getElementById("bokeh");
  let seed = 7; // фиксированный «рандом»: огоньки на одних и тех же местах при каждой загрузке
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const mobile = window.innerWidth <= 980;
  const count = mobile ? 12 : 20;
  for (let i = 0; i < count; i++) {
    const s = document.createElement("span");
    const size = 24 + rnd() * 90;
    const top = mobile ? rnd() * 60 : rnd() * 100; // на телефоне — выше текста
    s.style.cssText =
      `left:${(rnd() * 100).toFixed(1)}%;top:${top.toFixed(1)}%;width:${size.toFixed(0)}px;height:${size.toFixed(0)}px;` +
      `--o:${(0.16 + rnd() * 0.38).toFixed(2)};--dur:${(3 + rnd() * 4).toFixed(1)}s;--delay:${(-rnd() * 6).toFixed(1)}s;` +
      `--dx:${(rnd() * 40 - 20).toFixed(0)}px;--dy:${(-rnd() * 40).toFixed(0)}px`;
    box.appendChild(s);
  }
}

function makeGarland() {
  const path = document.querySelector(".garland path");
  const box = document.getElementById("garland");
  if (!path || !box) return;
  const len = path.getTotalLength();
  const n = window.innerWidth <= 720 ? 14 : 28;
  for (let i = 1; i < n; i++) {
    const p = path.getPointAtLength((len * i) / n);
    const bulb = document.createElement("i");
    bulb.style.left = `${(p.x / 1200) * 100}%`;
    bulb.style.top = `${p.y}px`;
    box.appendChild(bulb);
  }
}

// ===== «Şu an açık / kapalı» по часам Стамбула =====
// Вт–Вс 09:00–00:30, Пн выходной. 00:00–00:30 — хвост вчерашнего дня.
function istanbulNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return { day: get("weekday"), mins: Number(get("hour")) * 60 + Number(get("minute")) };
}

function getStatus({ day, mins }) {
  let open;
  if (mins < 30) open = day !== "Tue";      // вчера был понедельник — закрыто
  else if (mins >= 9 * 60) open = day !== "Mon";
  else open = false;

  if (open) return { open, text: "Şu an açık · 00:30'a kadar" };
  if (day === "Mon" && mins >= 30) return { open, text: "Şu an kapalı · Yarın 09:00'da açılıyor" };
  return { open, text: "Şu an kapalı · Bugün 09:00'da açılıyor" };
}

const statusEl = document.getElementById("status");
function updateStatus() {
  const s = getStatus(istanbulNow());
  statusEl.classList.toggle("is-open", s.open);
  statusEl.classList.toggle("is-closed", !s.open);
  statusEl.querySelector("b").textContent = s.text;
}
updateStatus();
setInterval(updateStatus, 60000);

// ===== Фото на весь экран (галерея и блок еды — каждый листается внутри себя) =====
let gItems = [];
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
const lbClose = document.getElementById("lbClose");
let lbIndex = 0;

function lbShow() {
  const img = gItems[lbIndex].querySelector("img");
  lbImg.src = img.currentSrc || img.src; // currentSrc — то, что браузер реально выбрал в <picture> (WebP или JPG)
  lbImg.alt = img.alt;
  lbCap.textContent = img.alt;
}
function lbOpen(i) {
  lbIndex = i;
  lbShow();
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  lbClose.focus();
}
function lbCloseFn() {
  lb.hidden = true;
  document.body.style.overflow = "";
  gItems[lbIndex].focus({ preventScroll: true });
}
function lbStep(d) {
  lbIndex = (lbIndex + d + gItems.length) % gItems.length;
  lbShow();
}
document.querySelectorAll("[data-lb]").forEach((group) => {
  const items = [...group.querySelectorAll(".lb-item")];
  items.forEach((b, i) => b.addEventListener("click", () => { gItems = items; lbOpen(i); }));
});
lbClose.addEventListener("click", lbCloseFn);
document.getElementById("lbPrev").addEventListener("click", () => lbStep(-1));
document.getElementById("lbNext").addEventListener("click", () => lbStep(1));
lb.addEventListener("click", (e) => { if (e.target === lb) lbCloseFn(); });
document.addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") lbCloseFn();
  if (e.key === "ArrowLeft") lbStep(-1);
  if (e.key === "ArrowRight") lbStep(1);
});
let touchX = null;
lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
  touchX = null;
});

// ===== Меню из menu-data.js: вкладки + список =====
// Показывать цены в меню? Сами цены остаются в menu-data.js —
// чтобы вернуть их на сайт, поменяй false на true.
const SHOW_PRICES = false;
// Порядок вкладок: сначала самое «вкусное», скучное (вода, бренды) — в конце
const TAB_ORDER = ["mocktails", "bitki", "sicak", "soft", "bar"];

const tabsWrap = document.getElementById("menuTabs");
const list = document.getElementById("menuList");
const more = document.getElementById("menuMore");
const fmt = (n) => `${n.toLocaleString("tr-TR")} ₺`;

list.classList.toggle("menu--no-prices", !SHOW_PRICES);
document.querySelector(".menu__note").hidden = !SHOW_PRICES; // строка про KDV нужна только с ценами

function itemHTML(item) {
  const price = SHOW_PRICES
    ? `<span class="menu__dots"></span><span class="menu__price">${fmt(item.price)}</span>`
    : "";
  return `
    <div class="menu__item">
      <div class="menu__line">
        <span class="menu__name">${item.name}</span>
        ${price}
      </div>
      ${item.desc ? `<p class="menu__desc">${item.desc}</p>` : ""}
    </div>`;
}

// Длинные списки сворачиваем, чтобы меню не было стеной текста
let expanded = false;
function applyCollapse() {
  list.classList.remove("is-collapsed");
  const limit = window.innerWidth <= 720 ? 430 : 470;
  const tooLong = list.scrollHeight > limit + 60;
  more.hidden = !tooLong;
  if (tooLong && !expanded) list.classList.add("is-collapsed");
  more.textContent = expanded ? "Daha az göster" : "Tümünü göster";
}
more.addEventListener("click", () => {
  expanded = !expanded;
  applyCollapse();
  if (!expanded) tabsWrap.scrollIntoView({ block: "start" });
});

function renderCategory(cat) {
  if (cat.groups) {
    list.innerHTML = cat.groups.map((g) => `
      <div class="menu__group">
        <h3 class="menu__group-title" lang="en">${g.title}</h3>
        ${g.items.map(itemHTML).join("")}
      </div>`).join("");
  } else {
    list.innerHTML = cat.items.map(itemHTML).join("");
  }
  expanded = false;
  applyCollapse();
  // перезапуск анимации появления
  list.classList.add("is-switching");
  void list.offsetWidth;
  list.classList.remove("is-switching");
}

[...MENU]
  .sort((a, b) => TAB_ORDER.indexOf(a.id) - TAB_ORDER.indexOf(b.id))
  .forEach((cat, i) => {
    const tab = document.createElement("button");
    tab.className = "tab";
    tab.type = "button";
    tab.textContent = cat.title;
    tab.setAttribute("role", "tab");
    tab.addEventListener("click", () => {
      tabsWrap.querySelectorAll(".tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderCategory(cat);
    });
    tabsWrap.appendChild(tab);
    if (i === 0) tab.click();
  });

// ===== Отзывы из reviews-data.js =====
// Пока массив пустой — блок и пункт «Yorumlar» в меню скрыты.
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reviews = typeof REVIEWS !== "undefined" ? REVIEWS : [];
const hasReviews = reviews.length > 0;
document.querySelectorAll("[data-reviews-link]").forEach((a) => { a.hidden = !hasReviews; });

if (hasReviews) {
  const section = document.getElementById("yorumlar");
  const track = document.getElementById("reviewsTrack");
  section.hidden = false;
  track.innerHTML = reviews.map((r) => {
    const stars = Math.max(0, Math.min(5, Number(r.rating) || 0));
    const long = String(r.text).length > 200 ? " review--long" : ""; // длинные — мельче, чтобы карточки не раздувались
    return `
      <figure class="review${long}">
        <div class="review__stars" aria-label="${stars} / 5">${"★".repeat(stars)}${"☆".repeat(5 - stars)}</div>
        <blockquote class="review__text">“${esc(r.text)}”</blockquote>
        <figcaption class="review__who"><b>${esc(r.name)}</b> · Google yorumu${r.when ? ` · ${esc(r.when)}` : ""}</figcaption>
      </figure>`;
  }).join("");

  const stepPx = () => track.querySelector(".review").offsetWidth + 18;
  const advance = () => {
    const max = track.scrollWidth - track.clientWidth - 4;
    if (track.scrollLeft >= max) track.scrollTo({ left: 0 });
    else track.scrollBy({ left: stepPx() });
  };
  // Автолистание идёт только пока блок отзывов на экране: человек доходит до блока — видит первый отзыв.
  // Любое касание/клик — автолистание выключается насовсем.
  let auto = null, inView = false;
  let stopped = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pauseAuto = () => { clearInterval(auto); auto = null; };
  const startAuto = () => { if (!auto && !stopped && inView) auto = setInterval(advance, 6500); };
  const stopAuto = () => { stopped = true; pauseAuto(); };
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView) startAuto(); else pauseAuto();
  }, { threshold: 0.5 }).observe(track);
  document.getElementById("revPrev").addEventListener("click", () => { stopAuto(); track.scrollBy({ left: -stepPx() }); });
  document.getElementById("revNext").addEventListener("click", () => { stopAuto(); advance(); });
  ["pointerdown", "touchstart", "wheel", "mouseenter", "focusin"].forEach((ev) =>
    track.addEventListener(ev, stopAuto, { passive: true }));
}

// ===== Появление блоков при скролле =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
