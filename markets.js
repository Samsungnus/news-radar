const value = document.querySelector("#btc-value");
const time = document.querySelector("#btc-time");
const instruments = { spx: "S&P 500", nasdaq: "Nasdaq Composite", gold: "Gold" };
const indexFormat = new Intl.NumberFormat("sk-SK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const priceFormat = new Intl.NumberFormat("sk-SK", {
  style: "currency", currency: "USD", currencyDisplay: "code",
});
const changeFormat = new Intl.NumberFormat("sk-SK", {
  signDisplay: "exceptZero", minimumFractionDigits: 2, maximumFractionDigits: 2,
});
const percentFormat = new Intl.NumberFormat("sk-SK", {
  style: "percent", signDisplay: "exceptZero", minimumFractionDigits: 2, maximumFractionDigits: 2,
});
const timeFormat = new Intl.DateTimeFormat("sk-SK", {
  day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit",
  timeZone: "Europe/Bratislava",
});
let lastTrade = null;
let loading = false;
const lastQuotes = new Map();
let refreshingMarkets = false;
let bitcoinChartUpdated = 0;
const bitcoinEndpoint = "https://api.exchange.coinbase.com/products/BTC-USD";

async function fetchJson(url) {
  const response = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error(`Quote request failed: ${response.status}`);
  return response.json();
}

function showChange(key, current, previous, unit) {
  const element = document.querySelector(`#${key}-change`);
  const card = element.closest(".market-item");
  if (!Number.isFinite(previous) || previous <= 0) {
    element.textContent = "—";
    delete element.dataset.direction;
    delete card.dataset.direction;
    return;
  }
  const change = current - previous;
  const fraction = change / previous;
  const direction = change > 0 ? "up" : change < 0 ? "down" : "flat";
  element.textContent = `${changeFormat.format(change)} ${unit} (${percentFormat.format(fraction)})`;
  element.dataset.direction = direction;
  card.dataset.direction = direction;
}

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

function showQuote(key, quote) {
  const marketValue = document.querySelector(`#${key}-value`);
  const marketTime = document.querySelector(`#${key}-time`);
  const last = lastQuotes.get(key);
  if (quote) {
    const { points, quotedAt, series, previousClose } = quote;
    const date = new Date(quotedAt);
    if (!Number.isFinite(points) || points <= 0 || !Number.isFinite(date.valueOf())) {
      showQuote(key, null);
      return;
    }
    if (!last || date >= last) {
      lastQuotes.set(key, date);
      const gold = key === "gold";
      marketValue.textContent = gold ? priceFormat.format(points) : `${indexFormat.format(points)} b.`;
      drawSparkline(`#${key}-chart`, series, `${instruments[key]} za poslednú obchodnú seansu`);
      showChange(key, points, previousClose, gold ? "USD" : "b.");
    }
    marketTime.textContent = `${timeFormat.format(lastQuotes.get(key))} · oneskorené`;
    marketTime.title = "Čas kotácie na Slovensku. Mimo obchodovania zostáva posledná hodnota.";
  } else if (last) {
    marketTime.textContent = `${timeFormat.format(last)} · obnovenie zlyhalo`;
  } else {
    marketValue.textContent = "Nedostupné";
    marketTime.textContent = "Pozri kotáciu na Yahoo Finance";
  }
}

async function refreshMarkets() {
  if (document.hidden || refreshingMarkets) return;
  refreshingMarkets = true;
  try {
    const quotes = await fetchJson("./market-quotes.json").catch(async () => ({
      spx: await fetchJson("./spx.json").catch(() => null),
    }));
    for (const key of Object.keys(instruments)) showQuote(key, quotes?.[key]);
  } finally {
    refreshingMarkets = false;
  }
}

async function refreshBitcoin() {
  if (document.hidden || loading) return;
  loading = true;
  try {
    const [ticker, stats] = await Promise.all([
      fetchJson(`${bitcoinEndpoint}/ticker`),
      fetchJson(`${bitcoinEndpoint}/stats`).catch(() => null),
    ]);
    const price = Number(ticker.price);
    const traded = new Date(ticker.time);
    if (!Number.isFinite(price) || price <= 0 || !Number.isFinite(traded.valueOf())) {
      throw new Error("Invalid Coinbase ticker");
    }
    if (!lastTrade || traded >= lastTrade) {
      lastTrade = traded;
      value.textContent = priceFormat.format(price);
      showChange("btc", price, Number(stats?.open), "USD");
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
document.addEventListener("visibilitychange", refreshMarkets);
document.addEventListener("visibilitychange", refreshBitcoinChart);
window.setInterval(refreshBitcoin, 60_000);
window.setInterval(refreshMarkets, 60_000);
window.setInterval(refreshBitcoinChart, 300_000);
refreshBitcoin();
refreshMarkets();
refreshBitcoinChart();
