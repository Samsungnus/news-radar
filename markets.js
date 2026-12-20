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
let bitcoinChartUpdated = 0;
const bitcoinEndpoint = "https://api.exchange.coinbase.com/products/BTC-USD";

function drawSparkline(id, values, label) {
  const svg = document.querySelector(id);
  const prices = Array.isArray(values) ? values.filter(value => Number.isFinite(value) && value > 0) : [];
  if (prices.length < 2) {
    svg.querySelector("polyline").removeAttribute("points");
    svg.setAttribute("aria-label", `${label}: údaje pre graf nie sú dostupné`);
    svg.classList.remove("ready");
    return;
  }
  const min = Math.min(...prices);
  const range = Math.max(...prices) - min;
  const points = prices.map((price, i) => {
    const x = 2 + i * 156 / (prices.length - 1);
    const y = range ? 27 - (price - min) * 24 / range : 15;
    return `${x.toFixed(2)},${y.toFixed(2)}`;
  });
  svg.querySelector("polyline").setAttribute("points", points.join(" "));
  svg.setAttribute("aria-label", `${label}, vývoj od ${indexFormat.format(prices[0])} do ${indexFormat.format(prices.at(-1))}`);
  svg.classList.add("ready");
}

async function refreshIndex() {
  if (document.hidden) return;
  try {
    const response = await fetch("./spx.json", { cache: "no-store", signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Index quote unavailable");
    const { points, quotedAt, series } = await response.json();
    const date = new Date(quotedAt);
    if (!Number.isFinite(points) || points <= 0 || !Number.isFinite(date.valueOf())) {
      throw new Error("Invalid index quote");
    }
    if (!lastIndex || date >= lastIndex) {
      lastIndex = date;
      spxValue.textContent = `${indexFormat.format(points)} b.`;
      drawSparkline("#spx-chart", series, "S&P 500 v bodoch za poslednú obchodnú seansu");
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
    const response = await fetch(`${bitcoinEndpoint}/ticker`, {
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

async function refreshBitcoinChart() {
  if (document.hidden || Date.now() - bitcoinChartUpdated < 300_000) return;
  bitcoinChartUpdated = Date.now();
  const end = new Date();
  const start = new Date(end.getTime() - 24 * 3_600_000);
  const query = new URLSearchParams({ granularity: "3600", start: start.toISOString(), end: end.toISOString() });
  try {
    const response = await fetch(`${bitcoinEndpoint}/candles?${query}`, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Coinbase candles unavailable");
    const candles = await response.json();
    const prices = candles
      .filter(candle => Array.isArray(candle) && Number.isFinite(candle[0]))
      .sort((left, right) => left[0] - right[0])
      .slice(-24)
      .map(candle => candle[4]);
    drawSparkline("#btc-chart", prices, "Bitcoin v USD za posledných 24 hodín");
  } catch {
    const chart = document.querySelector("#btc-chart");
    if (!chart.classList.contains("ready")) drawSparkline("#btc-chart", [], "Bitcoin");
  }
}

document.addEventListener("visibilitychange", refreshBitcoin);
document.addEventListener("visibilitychange", refreshIndex);
document.addEventListener("visibilitychange", refreshBitcoinChart);
window.setInterval(refreshBitcoin, 60_000);
window.setInterval(refreshIndex, 60_000);
window.setInterval(refreshBitcoinChart, 300_000);
refreshBitcoin();
refreshIndex();
refreshBitcoinChart();
