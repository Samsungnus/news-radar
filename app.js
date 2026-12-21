import { topics } from "./data.js";
import { browserGameUrls } from "./browser-games.js";
import { networkGroups, networks } from "./networks.js";
import { rankedSources, sourceDisplayLimit } from "./sources.js";
import { sourceCountry } from "./source-countries.js";
import { topicFilters } from "./topic-filters.js";
import { appPlatforms, podcastEpisodes, topicPicks } from "./topic-picks.js";
import "./markets.js";
import "./weather.js";

const accessLabels = {
  free: ["🔓", "Voľný"],
  mixed: ["◐", "Čiastočne platený"],
  paid: ["🔒", "Predplatné"],
};
const scoreFormat = new Intl.NumberFormat("sk-SK", { minimumFractionDigits: 1 });
const usdFormat = new Intl.NumberFormat("sk-SK", { maximumFractionDigits: 2 });
const pricingLabels = { free: "Bezplatný plán s limitmi", local: "Lokálne bez predplatného", paid: "Mesačný plán", trial: "Mesačný plán po skúške" };
const nav = document.querySelectorAll("#topics a");
const sourceList = document.querySelector("#sources");
const videoList = document.querySelector("#videos");
const topicTitle = document.querySelector("#topic-title");
const videoNote = document.querySelector("#video-note");
const sourceFilter = document.querySelector("#source-filter");
const priceFilter = document.querySelector("#price-filter");
const sourceOrder = document.querySelector("#source-order");
const sourceMore = document.querySelector("#source-more");
const sourceDetail = document.querySelector("#source-detail");
const videoDate = new Intl.DateTimeFormat("sk-SK", { dateStyle: "medium", timeZone: "Europe/Bratislava" });
let latestVideos = {};
let showAllSources = false;
let detailTrigger = null;
let detailPinned = false;
let closeDetailTimer;

function closeSourceDetail() {
  clearTimeout(closeDetailTimer);
  if (!detailTrigger) return;
  detailTrigger.removeAttribute("aria-describedby");
  sourceDetail.hidePopover();
  detailTrigger = null;
  detailPinned = false;
}

function showSourceDetail(trigger, name, review, pin = false) {
  clearTimeout(closeDetailTimer);
  if (detailTrigger === trigger) {
    detailPinned ||= pin;
    return;
  }
  closeSourceDetail();
  detailTrigger = trigger;
  detailPinned = pin;
  sourceDetail.querySelector("strong").textContent = name;
  sourceDetail.querySelector("p").textContent = review;
  sourceDetail.showPopover();
  trigger.setAttribute("aria-describedby", sourceDetail.id);

  const anchor = trigger.getBoundingClientRect();
  const { offsetWidth, offsetHeight } = sourceDetail;
  const left = Math.max(8, Math.min(anchor.left, document.documentElement.clientWidth - offsetWidth - 8));
  const below = anchor.top - offsetHeight - 8 < 8;
  const top = below ? anchor.bottom + 8 : anchor.top - offsetHeight - 8;
  sourceDetail.style.left = `${left}px`;
  sourceDetail.style.top = `${top}px`;
}

function scheduleDetailClose() {
  clearTimeout(closeDetailTimer);
  if (!detailPinned) closeDetailTimer = setTimeout(closeSourceDetail, 160);
}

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

function siteIcon(name, url, className = "logo") {
  const logo = element("span", className, name.slice(0, 2).toUpperCase());
  logo.setAttribute("aria-hidden", "true");
  const image = element("img");
  image.alt = "";
  image.loading = "lazy";
  image.referrerPolicy = "no-referrer";
  image.addEventListener("error", () => image.remove(), { once: true });
  image.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(url).hostname)}&sz=64`;
  logo.append(image);
  return logo;
}

function sourceRow([name, url, rating, access, review, price]) {
  const row = element("tr");
  const portal = element("th");
  portal.scope = "row";
  const brand = element("div", "brand");
  const logo = siteIcon(name, url);
  const nameButton = element("button", "source-name", name);
  nameButton.type = "button";
  nameButton.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse" && !detailPinned) showSourceDetail(nameButton, name, review);
  });
  nameButton.addEventListener("pointerleave", scheduleDetailClose);
  nameButton.addEventListener("focusin", () => {
    if (nameButton.matches(":focus-visible")) showSourceDetail(nameButton, name, review);
  });
  nameButton.addEventListener("focusout", () => {
    if (detailTrigger === nameButton) closeSourceDetail();
  });
  nameButton.addEventListener("click", () => {
    if (detailTrigger === nameButton && detailPinned) closeSourceDetail();
    else showSourceDetail(nameButton, name, review, true);
  });
  brand.append(logo, nameButton);
  portal.append(brand);

  const score = element("td", "score", `${scoreFormat.format(rating)} / 10`);
  const status = element("td", "icon-cell");
  const [symbol, label] = accessLabels[access];
  const badge = element("span", `access access-icon ${access}`, symbol);
  badge.title = label;
  badge.setAttribute("role", "img");
  badge.setAttribute("aria-label", label);
  status.append(badge);
  const country = element("td", "icon-cell");
  const region = sourceCountry(url, price?.country);
  if (region.code === "INT") {
    const globe = element("span", "country-globe", "🌐");
    globe.title = region.label;
    globe.setAttribute("role", "img");
    globe.setAttribute("aria-label", region.label);
    country.append(globe);
  } else {
    const flag = element("img", "country-flag");
    flag.alt = region.label;
    flag.title = region.label;
    flag.loading = "lazy";
    flag.addEventListener("error", () => flag.replaceWith(document.createTextNode(region.code)), { once: true });
    flag.src = `https://flagcdn.com/w40/${region.code.toLowerCase()}.png`;
    country.append(flag);
  }
  const visit = element("td");
  const canPlay = browserGameUrls.has(url);
  visit.append(externalLink(url, canPlay ? "Hrať ↗" : "Web ↗", `Otvoriť ${name} v novej karte`));
  row.append(portal, score, status, country);
  if (price) {
    const cell = element("td", "tool-price");
    const title = pricingLabels[price.mode];
    const amount = `${usdFormat.format(price.amount)} USD`;
    const link = externalLink(price.pricing, amount, `Cenník ${name}, ${amount} mesačne. ${title}.`);
    link.title = title;
    cell.append(link);
    if (price.mode === "trial" || price.mode === "local") {
      cell.append(element("small", "", price.mode === "trial" ? "po skúške" : "lokálne"));
    }
    row.append(cell);
  }
  row.append(visit);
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
    card.classList.add("playing");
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

function currentView() {
  const [requested, view] = location.hash.slice(1).split("/");
  const knownTopic = Object.hasOwn(topics, requested);
  return {
    key: knownTopic ? requested : "fun",
    isNetworks: knownTopic && view === "networks",
  };
}

function renderNetworks(key) {
  const groups = networks[key].map((entries, index) => {
    const card = element("section", "network-card");
    const heading = element("h3", "", networkGroups[index]);
    const list = element("ul", "network-links");
    for (const [name, url, description] of entries) {
      const item = element("li");
      const link = externalLink(url, name, `Otvoriť ${name} v novej karte`);
      const info = element("div", "network-info");
      info.append(link, element("p", "", description));
      const episodes = index === 1 && podcastEpisodes[url];
      if (episodes) {
        const extra = element("p", "network-meta");
        extra.append(externalLink(episodes, "Najnovšie epizódy ↗", `Najnovšie epizódy – ${name}`));
        info.append(extra);
      }
      const platform = index === 3 && appPlatforms[url];
      if (platform) info.append(element("p", "network-meta", platform));
      if (index === 2 && /^Verejn[áéý]/i.test(description)) {
        info.append(element("p", "network-meta", "Verejne čitateľné"));
      }
      item.append(siteIcon(name, url, "logo network-icon"), info);
      list.append(item);
    }
    card.append(heading, list);
    return card;
  });
  document.querySelector("#network-groups").replaceChildren(...groups);
}

function renderVideos(key) {
  document.querySelector("#video-section").hidden = topics[key].videos.length === 0;
  if (topics[key].videos.length === 0) {
    videoList.replaceChildren();
    return;
  }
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

function renderPicks(key) {
  const section = document.querySelector("#topic-picks");
  const videoPicks = document.querySelector("#video-picks");
  const selection = topicPicks[key];
  const hasVideos = topics[key].videos.length > 0;
  section.hidden = !selection || hasVideos;
  videoPicks.replaceChildren();
  if (!selection) return;
  const [title, entries] = selection;
  const content = hasVideos ? videoPicks : document.querySelector("#picks-content");
  if (!hasVideos) document.querySelector("#picks-title").textContent = title;
  const list = element("ul", "panel pick-list");
  const items = entries.map(([name, url, description]) => {
    const item = element("li");
    item.append(externalLink(url, name, `Otvoriť ${name} v novej karte`), element("p", "", description));
    return item;
  });
  list.append(...items);
  content.replaceChildren(list);
  if (hasVideos) content.prepend(element("h3", "", title));
  if (key === "fun") {
    const surprise = element("button", "action-button", "Prekvap ma");
    surprise.type = "button";
    const name = element("p", "note");
    name.setAttribute("role", "status");
    let previous = -1;
    surprise.addEventListener("click", () => {
      const pool = items.filter((_, index) => index !== previous);
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      previous = items.indexOf(chosen);
      name.replaceChildren(chosen.querySelector("a").cloneNode(true));
    });
    content.append(surprise, name);
  }
}

function configureSourceFilters(key) {
  const groups = Object.keys(topicFilters[key]);
  if (key === "games") groups.unshift("Hrať", "Čítať");
  sourceFilter.replaceChildren(new Option("Všetky", ""), ...groups.map(group => new Option(group)));
  priceFilter.value = "";
  sourceOrder.value = "";
  showAllSources = false;
  document.querySelector("#price-filter-wrap").hidden = key !== "ai_create";
  document.querySelector("#source-order-wrap").hidden = key !== "ai_create";
}

function renderSources() {
  const { key } = currentView();
  const filter = sourceFilter.value;
  const price = priceFilter.value;
  let matches = rankedSources(key);
  if (filter === "Hrať" || filter === "Čítať") {
    matches = matches.filter(([, url]) => browserGameUrls.has(url) === (filter === "Hrať"));
  } else if (filter) {
    const names = new Set(topicFilters[key][filter]);
    matches = matches.filter(([name]) => names.has(name));
  }
  if (key === "ai_create" && price) {
    matches = matches.filter(row => price === "paid" ? row[5].amount > 0 : row[5].mode === price);
  }
  if (key === "ai_create" && sourceOrder.value === "price") {
    matches.sort((left, right) => left[5].amount - right[5].amount);
  }
  const compactLimit = 15;
  const available = Math.min(matches.length, sourceDisplayLimit);
  const visible = matches.slice(0, showAllSources ? available : compactLimit);
  const filtered = Boolean(filter || price || sourceOrder.value);
  document.querySelector("#sources-title").textContent = filtered ? `Výber · ${available}` : `Top ${available} zdrojov`;
  sourceList.replaceChildren(...visible.map(sourceRow));
  document.querySelector("#source-empty").hidden = available !== 0;
  sourceMore.hidden = available <= compactLimit;
  sourceMore.setAttribute("aria-expanded", String(showAllSources));
  sourceMore.textContent = showAllSources ? `Zobraziť prvých ${compactLimit}` : `Zobraziť všetkých ${available}`;
}

function renderTopic() {
  closeSourceDetail();
  const { key, isNetworks } = currentView();
  const topic = topics[key];
  for (const link of nav) {
    const topicKey = link.hash.slice(1).split("/")[0];
    link.hash = topicKey + (isNetworks ? "/networks" : "");
    if (topicKey === key) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  topicTitle.textContent = topic.name;
  document.title = `${topic.name}${isNetworks ? " · Networks" : ""} · News Radar`;
  const portalsLink = document.querySelector("#portals-link");
  const networksLink = document.querySelector("#networks-link");
  portalsLink.hash = key;
  networksLink.hash = key + "/networks";
  const activeLink = isNetworks ? networksLink : portalsLink;
  const inactiveLink = isNetworks ? portalsLink : networksLink;
  activeLink.setAttribute("aria-current", "true");
  inactiveLink.removeAttribute("aria-current");
  document.querySelector("#portals-view").hidden = isNetworks;
  document.querySelector("#networks-view").hidden = !isNetworks;
  if (isNetworks) {
    videoList.replaceChildren();
    renderNetworks(key);
    return;
  }
  configureSourceFilters(key);
  document.querySelector("#price-column").hidden = key !== "ai_create";
  document.querySelector("#price-note").hidden = key !== "ai_create";
  document.querySelector("#games-note").hidden = key !== "games";
  renderSources();
  document.querySelector("#analysis-link").href = `./analyza.html#${key}`;
  renderVideos(key);
  renderPicks(key);
}

for (const control of [sourceFilter, priceFilter, sourceOrder]) {
  control.addEventListener("change", () => {
    closeSourceDetail();
    showAllSources = false;
    renderSources();
  });
}
sourceMore.addEventListener("click", () => {
  closeSourceDetail();
  showAllSources = !showAllSources;
  renderSources();
});
window.addEventListener("hashchange", renderTopic);
window.addEventListener("resize", closeSourceDetail);
window.addEventListener("scroll", closeSourceDetail, { capture: true, passive: true });
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeSourceDetail();
});
document.addEventListener("pointerdown", event => {
  if (detailTrigger && !detailTrigger.contains(event.target) && !sourceDetail.contains(event.target)) closeSourceDetail();
});
sourceDetail.addEventListener("pointerenter", () => clearTimeout(closeDetailTimer));
sourceDetail.addEventListener("pointerleave", scheduleDetailClose);
renderTopic();

fetch("./latest-videos.json", { cache: "no-cache" })
  .then(response => response.ok ? response.json() : null)
  .then(feed => {
    if (!feed?.videos) return;
    latestVideos = feed.videos;
    const { key, isNetworks } = currentView();
    if (!isNetworks && !videoList.querySelector("iframe")) renderVideos(key);
  })
  .catch(() => { /* Keep the curated videos if the feed is unavailable. */ });
