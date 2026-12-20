import { topics } from "./data.js";
import { rankedSources } from "./sources.js";
import "./markets.js";

const accessLabels = {
  free: ["🔓", "Voľný"],
  mixed: ["◐", "Čiastočne platený"],
  paid: ["🔒", "Predplatné"],
};
const scoreFormat = new Intl.NumberFormat("sk-SK", { minimumFractionDigits: 1 });
const nav = document.querySelectorAll("#topics a");
const sourceList = document.querySelector("#sources");
const videoList = document.querySelector("#videos");
const topicTitle = document.querySelector("#topic-title");
const videoNote = document.querySelector("#video-note");
const videoDate = new Intl.DateTimeFormat("sk-SK", { dateStyle: "medium", timeZone: "Europe/Bratislava" });
let latestVideos = {};

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function externalLink(url, text, label) {
  const link = element("a", "", text);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", label);
  return link;
}

function sourceRow([name, url, rating, access]) {
  const row = element("tr");
  const portal = element("th");
  portal.scope = "row";
  const brand = element("div", "brand");
  const logo = element("span", "logo", name.slice(0, 2).toUpperCase());
  logo.setAttribute("aria-hidden", "true");
  const icon = element("img");
  icon.alt = "";
  icon.referrerPolicy = "no-referrer";
  icon.addEventListener("error", () => icon.remove(), { once: true });
  icon.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(url).hostname)}&sz=64`;
  logo.append(icon);
  brand.append(logo, element("strong", "", name));
  portal.append(brand);

  const score = element("td", "score", `${scoreFormat.format(rating)} / 10`);
  const status = element("td");
  const [symbol, label] = accessLabels[access];
  const badge = element("span", `access ${access}`);
  const marker = element("span", "access-icon", symbol);
  marker.setAttribute("aria-hidden", "true");
  badge.append(marker, document.createTextNode(label));
  status.append(badge);
  const visit = element("td");
  visit.append(externalLink(url, "Web ↗", `Otvoriť ${name} v novej karte`));
  row.append(portal, score, status, visit);
  return row;
}

function videoCard([author, handle, id, label, lang, published]) {
  const card = element("article", "video-card");
  const play = element("button", "video-preview");
  play.type = "button";
  play.setAttribute("aria-label", `Prehrať: ${label}`);
  const thumbnail = element("img");
  thumbnail.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  thumbnail.alt = "";
  thumbnail.loading = "lazy";
  const triangle = element("span", "play-icon", "▶");
  triangle.setAttribute("aria-hidden", "true");
  play.append(thumbnail, triangle);
  play.addEventListener("click", () => {
    const player = element("iframe", "video-player");
    player.title = label;
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
    play.replaceWith(player);
    player.focus();
  });

  const copy = element("div", "video-copy");
  const links = element("div", "video-links");
  links.append(
    externalLink(`https://www.youtube.com/watch?v=${id}`, "Otvoriť na YouTube ↗", `Otvoriť video ${label} na YouTube`),
    externalLink(`https://www.youtube.com/@${handle}/videos`, "Kanál ↗", `Ďalšie videá od ${author}`),
  );
  const date = published ? ` · ${videoDate.format(new Date(published))}` : "";
  copy.append(element("h4", "", label), element("p", "byline", `${author} · ${lang}${date}`), links);
  card.append(play, copy);
  return card;
}

function currentTopic() {
  const requested = location.hash.slice(1);
  return Object.hasOwn(topics, requested) ? requested : "ai";
}

function renderVideos(key) {
  const entries = topics[key].videos.map(([author, handle, id, title, lang]) => {
    const updated = latestVideos[handle];
    if (updated && /^[\w-]{11}$/.test(updated.id) && updated.title && Number.isFinite(Date.parse(updated.published))) {
      return [author, handle, updated.id, updated.title, lang, updated.published];
    }
    return [author, handle, id, title, lang];
  });
  entries.sort((left, right) => (Date.parse(right[5]) || 0) - (Date.parse(left[5]) || 0));
  videoList.replaceChildren(...entries.map(videoCard));
  videoNote.textContent = entries.some(entry => entry[5])
    ? "Najnovšie dostupné video od každého sledovaného autora. Kontrola približne každé 3 hodiny."
    : "Ručne vybrané videá. Ďalšie nájdeš na odkaze „Kanál“.";
}

function renderTopic() {
  const key = currentTopic();
  const topic = topics[key];
  for (const link of nav) {
    if (link.hash === `#${key}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  topicTitle.textContent = topic.name;
  document.title = `${topic.name} · News Radar`;
  sourceList.replaceChildren(...rankedSources(key).slice(0, 10).map(sourceRow));
  document.querySelector("#analysis-link").href = `./analyza.html#${key}`;
  renderVideos(key);
}

window.addEventListener("hashchange", renderTopic);
renderTopic();

fetch("./latest-videos.json", { cache: "no-cache" })
  .then(response => response.ok ? response.json() : null)
  .then(feed => {
    if (!feed?.videos) return;
    latestVideos = feed.videos;
    if (!videoList.querySelector("iframe")) renderVideos(currentTopic());
  })
  .catch(() => { /* Keep the curated videos if the feed is unavailable. */ });
