import { readFile, writeFile } from "node:fs/promises";

const output = new URL("../market-quotes.json", import.meta.url);
const instruments = { spx: ["^GSPC", "INDEX"], nasdaq: ["^IXIC", "INDEX"], gold: ["GC=F", "FUTURE"] };
const readJson = async file => {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT" || error instanceof SyntaxError) return {};
    throw error;
  }
};
const validPrice = value => Number.isFinite(value) && value > 0;
const validQuote = quote => validPrice(quote?.points) && Number.isFinite(Date.parse(quote.quotedAt));
const initial = await readJson(output);
const deployed = process.argv[2] ? await readJson(process.argv[2]) : {};
const legacySpx = await readJson(new URL("../spx.json", import.meta.url));

async function fetchQuote(symbol, type) {
  for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
    try {
      const url = `https://${host}/v8/finance/chart/${encodeURIComponent(symbol)}?interval=5m&range=1d`;
      const response = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(9000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const chart = data.chart?.result?.[0];
      const quote = chart?.meta;
      if (quote?.symbol !== symbol || quote.instrumentType !== type || quote.currency !== "USD"
        || !validPrice(quote.regularMarketPrice)
        || !Number.isInteger(quote.regularMarketTime) || quote.regularMarketTime <= 0) {
        throw new Error("Unexpected quote");
      }
      const next = {
        points: quote.regularMarketPrice,
        quotedAt: new Date(quote.regularMarketTime * 1000).toISOString(),
      };
      const closes = chart.indicators?.quote?.[0]?.close ?? [];
      const series = closes.filter(validPrice);
      if (series.length >= 2) next.series = series;
      const previousClose = quote.chartPreviousClose ?? quote.previousClose;
      if (validPrice(previousClose)) next.previousClose = previousClose;
      console.log(`${symbol}: ${next.points} at ${next.quotedAt}`);
      return next;
    } catch (error) {
      console.error(`${symbol} @ ${host}: ${error.message}`);
    }
  }
  return null;
}

const quotes = {};
const results = await Promise.all(Object.entries(instruments).map(async ([key, [symbol, type]]) => {
  const live = await fetchQuote(symbol, type);
  const candidates = [live, deployed?.[key], initial?.[key], key === "spx" ? legacySpx : null]
    .filter(validQuote).sort((a, b) => Date.parse(b.quotedAt) - Date.parse(a.quotedAt));
  if (candidates.length) {
    const [latest] = candidates;
    const sameTime = candidates.filter(candidate => Date.parse(candidate.quotedAt) === Date.parse(latest.quotedAt));
    quotes[key] = { ...latest };
    const series = sameTime.find(candidate => candidate.series?.length >= 2)?.series;
    const previousClose = sameTime.find(candidate => validPrice(candidate.previousClose))?.previousClose;
    if (series) quotes[key].series = series;
    if (previousClose) quotes[key].previousClose = previousClose;
  }
  return live;
}));
if (Object.keys(quotes).length) await writeFile(output, JSON.stringify(quotes, null, 2) + "\n");
if (results.some(quote => !quote)) process.exitCode = 1;
