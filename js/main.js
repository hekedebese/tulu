// ===== Шапка: прозрачная над hero, сплошная при скролле =====
const header = document.getElementById("header");
const callFab = document.querySelector(".call-fab");

function onScroll() {
  const scrolled = window.scrollY > 40;
  header.classList.toggle("is-solid", scrolled);
  callFab.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.8);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Бургер-меню на телефоне =====
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

function setNav(open) {
  nav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  document.body.style.overflow = open ? "hidden" : "";
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
}
burger.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));

// ===== Слайдер в hero =====
const slides = document.querySelectorAll(".hero__slide");
const dotsWrap = document.getElementById("heroDots");
const heroTitle = document.getElementById("heroTitle");
const titles = [
  "Güneşle başlayan,<br>gece yarısına uzanan lezzet",
  "Mevsimin renkleri<br>tabağınızda",
  "Tatlı bir mola<br>her zaman hak edilir",
  "Bir fincan kahvenin<br>kırk yıl hatırı vardır",
];
let current = 0;
let timer;

slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("role", "tab");
  dot.setAttribute("aria-label", `Slayt ${i + 1}`);
  dot.addEventListener("click", () => { goTo(i); restart(); });
  dotsWrap.appendChild(dot);
});
const dots = dotsWrap.querySelectorAll("button");

function goTo(i) {
  slides[current].classList.remove("is-active");
  dots[current].classList.remove("is-active");
  current = i;
  slides[current].classList.add("is-active");
  dots[current].classList.add("is-active");
  heroTitle.innerHTML = titles[current];
}
function restart() {
  clearInterval(timer);
  timer = setInterval(() => goTo((current + 1) % slides.length), 6000);
}
dots[0].classList.add("is-active");
restart();

// ===== Меню из menu-data.js: вкладки + список =====
const tabsWrap = document.getElementById("menuTabs");
const list = document.getElementById("menuList");

// Показывать цены в меню? Сами цены остаются в menu-data.js —
// чтобы вернуть их на сайт, поменяй false на true.
const SHOW_PRICES = false;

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
  // перезапуск анимации появления
  list.classList.add("is-switching");
  void list.offsetWidth;
  list.classList.remove("is-switching");
}

MENU.forEach((cat, i) => {
  const tab = document.createElement("button");
  tab.className = "tab";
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

// ===== «Şu an açık / kapalı» по часам Стамбула =====
// Вт–Вс 09:00–00:30, Пн выходной. Ночь с Вс на Пн до 00:30 — ещё открыто.
function isOpenNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Istanbul", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  const day = get("weekday");            // Mon, Tue, ...
  const mins = Number(get("hour")) * 60 + Number(get("minute"));

  if (mins < 30) return day !== "Tue";  // 00:00–00:30 — хвост вчерашнего дня (вчера Пн = закрыто)
  if (mins >= 9 * 60) return day !== "Mon";
  return false;
}

const status = document.getElementById("status");
function updateStatus() {
  const open = isOpenNow();
  status.classList.toggle("is-open", open);
  status.classList.toggle("is-closed", !open);
  status.querySelector("b").textContent = open ? "Şu an açık" : "Şu an kapalı";
}
updateStatus();
setInterval(updateStatus, 60000);

// ===== Появление блоков при скролле =====
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
