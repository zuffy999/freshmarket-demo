// Cloudflare Pages Function: POST /api/order
// Секрети BOT_TOKEN і CHAT_ID зберігаються в Cloudflare, не в коді.
import "../../catalog.js";

const reply = (ok, status = 200) => Response.json({ ok }, { status });
const text = (value, max) => String(value ?? "").trim().slice(0, max);
const SLOTS = ["10:00–13:00", "13:00–16:00", "16:00–19:00"];

export async function onRequestPost({ request, env }) {
  let data;
  try {
    data = await request.json();
  } catch {
    return reply(false, 400);
  }
  if (data?.website) return reply(true); // пастка для спам-ботів

  const name = text(data?.name, 60);
  const phone = text(data?.phone, 25);
  const address = text(data?.address, 200);
  const comment = text(data?.comment, 300);

  // Ціни беремо з каталогу на сервері: тим, що прийшли з браузера, не довіряємо
  const { products, delivery } = globalThis.SHOP;
  const lines = [];
  let sum = 0;
  for (const [id, qty] of Object.entries(data?.items ?? {})) {
    const product = products.find((p) => p.id === id);
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 50) return reply(false, 400);
    sum += product.price * qty;
    lines.push(`• ${product.name.uk} (${product.unit}) × ${qty} = ${product.price * qty} ₴`);
  }

  if (!name || !address || !/^(\+380|0)\d{9}$/.test(phone.replace(/[\s()-]/g, "")) ||
      !SLOTS.includes(data.slot) || sum < delivery.minOrder) {
    return reply(false, 400);
  }

  const fee = sum >= delivery.freeFrom ? 0 : delivery.price;
  const message = [
    "Нове замовлення (демо)",
    ...lines,
    `Доставка: ${fee} ₴`,
    `Разом: ${sum + fee} ₴`,
    data.pay === "card" ? "Оплата: карткою онлайн (демо, гроші не списані)" : "Оплата: при отриманні",
    "",
    `Ім'я: ${name}`,
    `Телефон: ${phone}`,
    `Адреса: ${address}`,
    `Час: ${data.slot}`,
    comment && `Коментар: ${comment}`
  ].filter((line) => line !== "").join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text: message })
    });
    return response.ok ? reply(true) : reply(false, 502);
  } catch {
    return reply(false, 502);
  }
}
