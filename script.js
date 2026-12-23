const { products, delivery } = window.SHOP;
const SLOTS_KEY = "freshmarket-cart";

const dict = {
  uk: {
    theme: "Тема", themeGreen: "Зелена", themeBlue: "Блакитно-біла", themeDark: "Темно-зелена",
    grocery: "Бакалія та солодке", perk1: "Доставка сьогодні", perk1Text: "Три зручні інтервали", perk2: "Безкоштовно від 800 ₴", perk2Text: "Інакше 60 ₴", perk3: "Зручна оплата", perk3Text: "Онлайн або при отриманні", 
    title: "FreshMarket — супермаркет з доставкою", navPromo: "Акції", navCatalog: "Каталог", navDelivery: "Доставка", navStores: "Магазини",
    heroTitle: "Продукти з доставкою додому", heroText: "Оберіть товари, вкажіть адресу, а ми зберемо і привеземо замовлення сьогодні.", heroBtn: "До каталогу",
    promoTitle: "Акції тижня", catalogTitle: "Каталог", search: "Пошук товару", empty: "Нічого не знайдено.",
    all: "Усе", fruit: "Овочі та фрукти", dairy: "Молочне та яйця", bakery: "Випічка", meat: "М'ясо", drinks: "Напої", add: "У кошик",
    d1Title: "Мінімальне замовлення", d2Title: "Вартість доставки", d2Text: "60 ₴, безкоштовно від 800 ₴", d3Title: "Оплата", d3Text: "Карткою онлайн (демо) або при отриманні",
    s1: "вул. Прикладна, 1", s2: "вул. Зразкова, 15", s3: "просп. Демонстраційний, 7",
    footer: "FreshMarket — демонстраційний сайт. Назва, товари, ціни та адреси вигадані.",
    cartTitle: "Ваш кошик", cartEmpty: "Кошик порожній.", fName: "Ім'я", fPhone: "Телефон", fAddress: "Адреса доставки", fSlot: "Час доставки", fComment: "Коментар",
    fDemo: "Це демо: замовлення надійде автору сайту. Не вводьте справжні дані.", fSend: "Замовити",
    goods: "Товари", ship: "Доставка", total: "Разом", more: "До мінімального замовлення ще",
    sending: "Надсилаємо…", ok: "Дякуємо! Замовлення надіслано.", error: "Не вдалося надіслати замовлення. Спробуйте пізніше.", phoneError: "Введіть номер у форматі +380XXXXXXXXX або 0XXXXXXXXX.",
    fPay: "Оплата", payCash: "При отриманні", payCard: "Карткою онлайн (демо)", cardNumber: "Номер картки", cardExpiry: "Термін дії", cardNote: "Це імітація: гроші не списуються, дані картки нікуди не надсилаються. Введіть будь-які цифри, не справжню картку.", fPayNow: "Сплатити", okPaid: "Оплата пройшла (демо, гроші не списано). Замовлення надіслано.", cardError: "Заповніть поле повністю."
  },
  en: {
    theme: "Theme", themeGreen: "Green", themeBlue: "Blue & white", themeDark: "Dark green",
    grocery: "Pantry & sweets", perk1: "Same-day delivery", perk1Text: "Three time slots", perk2: "Free from 800 ₴", perk2Text: "Otherwise 60 ₴", perk3: "Easy payment", perk3Text: "Online or on delivery", 
    title: "FreshMarket — supermarket with delivery", navPromo: "Offers", navCatalog: "Catalog", navDelivery: "Delivery", navStores: "Stores",
    heroTitle: "Groceries delivered to your door", heroText: "Pick your products, give us the address, and we will pack and bring your order today.", heroBtn: "Browse catalog",
    promoTitle: "Offers of the week", catalogTitle: "Catalog", search: "Search products", empty: "Nothing found.",
    all: "All", fruit: "Fruit & vegetables", dairy: "Dairy & eggs", bakery: "Bakery", meat: "Meat", drinks: "Drinks", add: "Add to cart",
    d1Title: "Minimum order", d2Title: "Delivery fee", d2Text: "60 ₴, free from 800 ₴", d3Title: "Payment", d3Text: "Card online (demo) or on delivery",
    s1: "1 Prykladna St.", s2: "15 Zrazkova St.", s3: "7 Demonstratsiinyi Ave.",
    footer: "FreshMarket is a demo website. The name, products, prices and addresses are fictional.",
    cartTitle: "Your cart", cartEmpty: "Your cart is empty.", fName: "Name", fPhone: "Phone", fAddress: "Delivery address", fSlot: "Delivery time", fComment: "Comment",
    fDemo: "This is a demo: the order goes to the site's author. Please don't enter real details.", fSend: "Order",
    goods: "Goods", ship: "Delivery", total: "Total", more: "To reach the minimum order add",
    sending: "Sending…", ok: "Thank you! Your order has been sent.", error: "Could not send the order. Please try again later.", phoneError: "Enter the number as +380XXXXXXXXX or 0XXXXXXXXX.",
    fPay: "Payment", payCash: "On delivery", payCard: "Card online (demo)", cardNumber: "Card number", cardExpiry: "Expiry date", cardNote: "This is a simulation: no money is charged and card details are not sent anywhere. Type any digits, not a real card.", fPayNow: "Pay", okPaid: "Payment successful (demo, nothing was charged). Your order has been sent.", cardError: "Please fill in this field completely."
  },
  ru: {
    theme: "Тема", themeGreen: "Зелёная", themeBlue: "Голубо-белая", themeDark: "Тёмно-зелёная",
    grocery: "Бакалея и сладкое", perk1: "Доставка сегодня", perk1Text: "Три удобных интервала", perk2: "Бесплатно от 800 ₴", perk2Text: "Иначе 60 ₴", perk3: "Удобная оплата", perk3Text: "Онлайн или при получении", 
    title: "FreshMarket — супермаркет с доставкой", navPromo: "Акции", navCatalog: "Каталог", navDelivery: "Доставка", navStores: "Магазины",
    heroTitle: "Продукты с доставкой домой", heroText: "Выберите товары, укажите адрес, а мы соберём и привезём заказ сегодня.", heroBtn: "В каталог",
    promoTitle: "Акции недели", catalogTitle: "Каталог", search: "Поиск товара", empty: "Ничего не найдено.",
    all: "Всё", fruit: "Овощи и фрукты", dairy: "Молочное и яйца", bakery: "Выпечка", meat: "Мясо", drinks: "Напитки", add: "В корзину",
    d1Title: "Минимальный заказ", d2Title: "Стоимость доставки", d2Text: "60 ₴, бесплатно от 800 ₴", d3Title: "Оплата", d3Text: "Картой онлайн (демо) или при получении",
    s1: "ул. Прикладная, 1", s2: "ул. Образцовая, 15", s3: "просп. Демонстрационный, 7",
    footer: "FreshMarket — демонстрационный сайт. Название, товары, цены и адреса вымышленные.",
    cartTitle: "Ваша корзина", cartEmpty: "Корзина пуста.", fName: "Имя", fPhone: "Телефон", fAddress: "Адрес доставки", fSlot: "Время доставки", fComment: "Комментарий",
    fDemo: "Это демо: заказ придёт автору сайта. Не вводите настоящие данные.", fSend: "Заказать",
    goods: "Товары", ship: "Доставка", total: "Итого", more: "До минимального заказа ещё",
    sending: "Отправляем…", ok: "Спасибо! Заказ отправлен.", error: "Не удалось отправить заказ. Попробуйте позже.", phoneError: "Введите номер в формате +380XXXXXXXXX или 0XXXXXXXXX.",
    fPay: "Оплата", payCash: "При получении", payCard: "Картой онлайн (демо)", cardNumber: "Номер карты", cardExpiry: "Срок действия", cardNote: "Это имитация: деньги не списываются, данные карты никуда не отправляются. Введите любые цифры, не настоящую карту.", fPayNow: "Оплатить", okPaid: "Оплата прошла (демо, деньги не списаны). Заказ отправлен.", cardError: "Заполните поле полностью."
  }
};

const $ = (selector) => document.querySelector(selector);
const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};

let lang = dict[store.get("lang")] ? store.get("lang") : "uk";
let category = "all";
let statusKey = "";

// Кошик: { id: кількість }. Зі сховища беремо тільки коректні значення
let cart = {};
try {
  const saved = JSON.parse(store.get(SLOTS_KEY)) || {};
  products.forEach(({ id }) => { if (Number.isInteger(saved[id]) && saved[id] > 0 && saved[id] <= 50) cart[id] = saved[id]; });
} catch {}

function card(p) {
  const t = dict[lang];
  const badge = p.old ? `<span class="badge">−${Math.round((1 - p.price / p.old) * 100)}%</span>` : "";
  return `<article class="product">${badge}
    <img class="product__photo" src="${p.image}" width="480" height="360" alt="" loading="lazy">
    <div class="product__body">
    <h3>${p.name[lang]}</h3>
    <span class="product__unit">${p.unit}</span>
    <p class="product__price">${p.price} ₴${p.old ? `<s>${p.old} ₴</s>` : ""}</p>
    <button class="add" type="button" data-add="${p.id}">${t.add}</button>
    </div>
  </article>`;
}

function renderCatalog() {
  const t = dict[lang];
  const query = $("#search").value.trim().toLowerCase();
  const found = products.filter((p) => (category === "all" || p.cat === category) && p.name[lang].toLowerCase().includes(query));
  $("#promo-list").innerHTML = products.filter((p) => p.old).slice(0, 6).map(card).join("");
  $("#product-list").innerHTML = found.map(card).join("");
  $("#empty").hidden = found.length > 0;
  $("#categories").innerHTML = ["all", "fruit", "dairy", "bakery", "meat", "grocery", "drinks"]
    .map((c) => `<button type="button" data-cat="${c}" aria-pressed="${c === category}">${t[c]}</button>`).join("");
}

function totals() {
  const sum = products.reduce((acc, p) => acc + p.price * (cart[p.id] || 0), 0);
  const fee = !sum || sum >= delivery.freeFrom ? 0 : delivery.price;
  return { sum, fee };
}

function renderCart() {
  const t = dict[lang];
  const { sum, fee } = totals();
  const items = products.filter((p) => cart[p.id]);
  $("#cart-list").innerHTML = items.map((p) => `<li>
    <span class="item"><img src="${p.image}" alt="" width="48" height="48">${p.name[lang]}</span>
    <span class="qty"><button type="button" data-step="-1" data-id="${p.id}" aria-label="−">−</button><b>${cart[p.id]}</b><button type="button" data-step="1" data-id="${p.id}" aria-label="+">+</button></span>
    <b>${p.price * cart[p.id]} ₴</b></li>`).join("");
  $("#cart-empty").hidden = items.length > 0;
  $("#cart-total").textContent = `${sum} ₴`;
  let summary = sum ? `${t.goods}: ${sum} ₴\n${t.ship}: ${fee} ₴\n${t.total}: ${sum + fee} ₴` : "";
  if (sum && sum < delivery.minOrder) summary += `\n${t.more} ${delivery.minOrder - sum} ₴`;
  $("#summary").textContent = summary;
  $("#order-send").disabled = sum < delivery.minOrder;
  store.set(SLOTS_KEY, JSON.stringify(cart));
}

function change(id, step) {
  const qty = Math.min(50, (cart[id] || 0) + step);
  if (qty > 0) cart[id] = qty; else delete cart[id];
  showStatus("");
  renderCart();
}

function showStatus(key) {
  statusKey = key;
  const el = $(".status");
  el.hidden = !key;
  el.textContent = key ? dict[lang][key] : "";
  el.classList.toggle("is-error", key === "error");
}

const form = $("#order-form");
function validatePhone() {
  const field = form.elements.phone;
  const value = field.value.replace(/[\s()-]/g, "");
  field.setCustomValidity(!value || /^(\+380|0)\d{9}$/.test(value) ? "" : dict[lang].phoneError);
}

// Імітація оплати: номер, термін і CVV лишаються в браузері (поля без name не потрапляють у замовлення)
const CARD = [["#card-number", 16, (d) => d.replace(/(\d{4})(?=\d)/g, "$1 "), /^(\d{4} ){3}\d{4}$/],
  ["#card-expiry", 4, (d) => d.replace(/^(\d{2})(?=\d)/, "$1/"), /^(0[1-9]|1[0-2])\/\d{2}$/],
  ["#card-cvv", 3, (d) => d, /^\d{3}$/]];
function validateCard() {
  CARD.forEach(([id, , , ok]) => {
    const field = $(id);
    field.setCustomValidity(!field.value || ok.test(field.value) ? "" : dict[lang].cardError);
  });
}
function updatePay() {
  const card = form.elements.pay.value === "card";
  $("#card").hidden = $("#card").disabled = !card;
  const button = $("#order-send");
  button.dataset.i18n = card ? "fPayNow" : "fSend";
  button.textContent = dict[lang][button.dataset.i18n];
}
CARD.forEach(([id, length, format]) => $(id).addEventListener("input", (e) => {
  e.target.value = format(e.target.value.replace(/\D/g, "").slice(0, length));
  validateCard();
}));
form.elements.pay.addEventListener("change", () => { updatePay(); showStatus(""); });

function setTheme(next) {
  const theme = ["green", "blue", "dark"].includes(next) ? next : "green";
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll("[data-set-theme]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setTheme === theme)));
}
document.addEventListener("click", (e) => {
  const choice = e.target.closest("[data-set-theme]");
  if (choice || !e.target.closest(".themes")) $(".themes").open = false;
  if (choice) { switchTheme(choice.dataset.setTheme); store.set("theme", choice.dataset.setTheme); }
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") $(".themes").open = false; });

// Нова тема розходиться колом від кнопки теми. Без підтримки браузера або з вимкненими анімаціями міняється одразу
function switchTheme(theme) {
  const root = document.documentElement;
  if (theme === root.dataset.theme) return;
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return setTheme(theme);
  const box = $(".themes summary").getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(() => setTheme(theme)).ready.then(() => {
    root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 700, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" });
  }).catch(() => {});
}

function setLanguage(next) {
  lang = next;
  const t = dict[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t[el.dataset.i18n]; });
  $("#search").placeholder = t.search;
  $("#search").setAttribute("aria-label", t.search);
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  $(".lang__current").innerHTML = $(`[data-lang="${lang}"]`).innerHTML;
  $(".themes summary").title = t.theme;
  $(".themes summary").setAttribute("aria-label", t.theme);
  renderCatalog();
  renderCart();
  validatePhone();
  validateCard();
  showStatus(statusKey);
}

function toggleLang(open) {
  $("#lang-list").hidden = !open;
  $(".lang__toggle").setAttribute("aria-expanded", String(open));
}

document.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!e.target.closest(".lang")) toggleLang(false);
  if (!button) return;
  const { add, cat, id, step, lang: next } = button.dataset;
  if (add) change(add, 1);
  if (step) change(id, Number(step));
  if (cat) { category = cat; renderCatalog(); }
  if (next) { setLanguage(next); store.set("lang", next); toggleLang(false); }
  if (button.matches(".lang__toggle")) toggleLang($("#lang-list").hidden);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleLang(false); });
$("#search").addEventListener("input", renderCatalog);
$("#cart-open").addEventListener("click", () => $("#cart").showModal());
$("#cart-close").addEventListener("click", () => $("#cart").close());
form.elements.phone.addEventListener("input", validatePhone);

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (totals().sum < delivery.minOrder) return;
  const data = { ...Object.fromEntries(new FormData(form)), items: cart };
  $("#order-send").disabled = true;
  showStatus("sending");
  try {
    const response = await fetch("/api/order", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error("not sent");
    const paid = data.pay === "card";
    cart = {};
    form.reset();
    updatePay();
    renderCart();
    showStatus(paid ? "okPaid" : "ok");
  } catch {
    renderCart(); // кошик і поля залишаємо, щоб можна було надіслати ще раз
    showStatus("error");
  }
});

$("#credits").innerHTML = products.map((p) => `, <a href="https://unsplash.com/@${p.user}?utm_source=freshmarket_demo&utm_medium=referral">${p.author}</a>`).join("");

setTheme(store.get("theme"));
setLanguage(lang);
