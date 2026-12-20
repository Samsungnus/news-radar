import { readFile, writeFile } from "node:fs/promises";

const output = new URL("../spx.json", import.meta.url);
const previous = await readFile(output, "utf8").then(JSON.parse).catch(error => {
  if (error.code === "ENOENT") return null;
  throw error;
});

let updated = false;
for (const host of ["query1.finance.yahoo.com", "query2.finance.yahoo.com"]) {
  try {
    const url = `https://${host}/v8/finance/chart/%5EGSPC?interval=5m&range=1d`;
    const response = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const chart = data.chart?.result?.[0];
    const quote = chart?.meta;
    if (quote?.symbol !== "^GSPC" || quote.instrumentType !== "INDEX"
      || !Number.isFinite(quote.regularMarketPrice) || quote.regularMarketPrice <= 0
      || !Number.isInteger(quote.regularMarketTime) || quote.regularMarketTime <= 0) {
      throw new Error("Unexpected S&P 500 quote");
    }
    const next = {
      points: quote.regularMarketPrice,
      quotedAt: new Date(quote.regularMarketTime * 1000).toISOString(),
    };
    const closes = chart.indicators?.quote?.[0]?.close ?? [];
    const series = closes.filter(value => Number.isFinite(value) && value > 0);
    if (series.length >= 2) next.series = series;
    else if (previous?.quotedAt === next.quotedAt && previous.series) next.series = previous.series;
    if (!previous || next.quotedAt >= previous.quotedAt) {
      await writeFile(output, JSON.stringify(next, null, 2) + "\n");
    }
    console.log(`S&P 500: ${next.points} at ${next.quotedAt}`);
    updated = true;
    break;
  } catch (error) {
    console.error(`${host}: ${error.message}`);
  }
}
if (!updated) process.exitCode = 1;
