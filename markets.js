const value = document.querySelector("#btc-value");
const time = document.querySelector("#btc-time");
const spxValue = document.querySelector("#spx-value");
const spxTime = document.querySelector("#spx-time");
const indexFormat = new Intl.NumberFormat("sk-SK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const priceFormat = new Intl.NumberFormat("sk-SK", {
  style: "currency", currency: "USD", currencyDisplay: "code",
});
const timeFormat = new Intl.DateTimeFormat("sk-SK", {
  day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit",
  timeZone: "Europe/Bratislava",
});
let lastTrade = null;
let loading = false;
let lastIndex = null;

async function refreshIndex() {
  if (document.hidden) return;
  try {
    const response = await fetch("./spx.json", { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Index quote unavailable");
    const { points, quotedAt } = await response.json();
    const date = new Date(quotedAt);
    if (!Number.isFinite(points) || points <= 0 || !Number.isFinite(date.valueOf())) {
      throw new Error("Invalid index quote");
    }
    if (!lastIndex || date >= lastIndex) {
      lastIndex = date;
      spxValue.textContent = `${indexFormat.format(points)} b.`;
    }
    spxTime.textContent = `${timeFormat.format(lastIndex)} · čas SR · oneskorené`;
    spxTime.title = "Čas kotácie indexu. Mimo obchodovania zostáva posledná dostupná hodnota.";
  } catch {
    if (lastIndex) {
      spxTime.textContent = `${timeFormat.format(lastIndex)} · obnovenie zlyhalo`;
    } else {
      spxValue.textContent = "Nedostupné";
      spxTime.textContent = "Pozri kotáciu na Yahoo Finance";
    }
  }
}

async function refreshBitcoin() {
  if (document.hidden || loading) return;
  loading = true;
  try {
    const response = await fetch("https://api.exchange.coinbase.com/products/BTC-USD/ticker", {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error("Coinbase ticker unavailable");
    const ticker = await response.json();
    const price = Number(ticker.price);
    const traded = new Date(ticker.time);
    if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(traded.valueOf())) {
      throw new Error("Invalid Coinbase ticker");
    }
    if (!lastTrade || traded >= lastTrade) {
      lastTrade = traded;
      value.textContent = priceFormat.format(price);
    }
    time.textContent = `${timeFormat.format(lastTrade)} · čas SR`;
    time.title = "Čas posledného obchodu s BTC/USD na Coinbase";
  } catch {
    if (lastTrade) {
      time.textContent = `${timeFormat.format(lastTrade)} · obnovenie zlyhalo`;
    } else {
      value.textContent = "Nedostupné";
      time.textContent = "Pozri kotáciu na Coinbase";
    }
  } finally {
    loading = false;
  }
}

document.addEventListener("visibilitychange", refreshBitcoin);
document.addEventListener("visibilitychange", refreshIndex);
window.setInterval(refreshBitcoin, 60_000);
window.setInterval(refreshIndex, 60_000);
refreshBitcoin();
refreshIndex();
