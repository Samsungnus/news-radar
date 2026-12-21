import { topics } from "../data.js";
import { rankedSources } from "../sources.js";
import { networks } from "../networks.js";
import { podcastEpisodes, topicPicks } from "../topic-picks.js";

const links = new Set([
  ...Object.keys(topics).flatMap(key => rankedSources(key).flatMap(([, url, , , , price]) =>
    price ? [url, price.pricing] : [url])),
  ...Object.values(networks).flat(2).map(([, url]) => url),
  ...Object.values(topicPicks).flatMap(([, entries]) => entries.map(([, url]) => url)),
  ...Object.values(podcastEpisodes),
]);

async function check(url) {
  let response = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(8000) });
  if ([403, 404, 405, 410, 501].includes(response.status)) {
    response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    await response.body?.cancel();
  }
  if ([404, 410].includes(response.status)) return "Nefunkčný";
  if (!response.ok) return "Neoverený";
  return "Dostupný";
}

const pending = [...links];
const results = [];
await Promise.all(Array.from({ length: 10 }, async () => {
  for (let url = pending.pop(); url; url = pending.pop()) {
    const status = await check(url).catch(() => "Neoverený");
    results.push({ url, status });
  }
}));

for (const status of ["Nefunkčný", "Neoverený"]) {
  const found = results.filter(result => result.status === status);
  console.log(`${status}: ${found.length}`);
  for (const { url } of found.sort((a, b) => a.url.localeCompare(b.url))) console.log(url);
}
console.log(`Skontrolovaných: ${results.length}`);
