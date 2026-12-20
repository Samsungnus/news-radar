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

function sourceRow([name, url, rating, access, description]) {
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
  const details = element("span");
  details.append(element("strong", "", name), element("small", "", description));
  brand.append(logo, details);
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

function videoCard([author, handle, id, label, lang]) {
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
  copy.append(element("h4", "", label), element("p", "byline", `${author} · ${lang}`), links);
  card.append(play, copy);
  return card;
}

function renderTopic() {
  const requested = location.hash.slice(1);
  const key = Object.hasOwn(topics, requested) ? requested : "ai";
  const topic = topics[key];
  for (const link of nav) {
    if (link.hash === `#${key}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  topicTitle.textContent = topic.name;
  document.title = `${topic.name} · News Radar`;
  sourceList.replaceChildren(...rankedSources(key).slice(0, 10).map(sourceRow));
  document.querySelector("#analysis-link").href = `./analyza.html#${key}`;
  videoList.replaceChildren(...topic.videos.map(videoCard));
}

window.addEventListener("hashchange", renderTopic);
renderTopic();
