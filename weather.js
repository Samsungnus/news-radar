const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
forecastUrl.search = new URLSearchParams({
  latitude: "48.73946",
  longitude: "19.15349",
  daily: "weather_code,temperature_2m_max,temperature_2m_min",
  timezone: "Europe/Bratislava",
  forecast_days: "7",
});

const conditions = new Map([
  [0, ["☀️", "Jasno"]],
  [1, ["🌤️", "Prevažne jasno"]],
  [2, ["⛅", "Polooblačno"]],
  [3, ["☁️", "Zamračené"]],
  [45, ["🌫️", "Hmla"]],
  [48, ["🌫️", "Mrznúca hmla"]],
  [51, ["🌦️", "Slabé mrholenie"]],
  [53, ["🌦️", "Mrholenie"]],
  [55, ["🌧️", "Silné mrholenie"]],
  [56, ["🌧️", "Slabé mrznúce mrholenie"]],
  [57, ["🌧️", "Silné mrznúce mrholenie"]],
  [61, ["🌧️", "Slabý dážď"]],
  [63, ["🌧️", "Dážď"]],
  [65, ["🌧️", "Silný dážď"]],
  [66, ["🌧️", "Slabý mrznúci dážď"]],
  [67, ["🌧️", "Silný mrznúci dážď"]],
  [71, ["🌨️", "Slabé sneženie"]],
  [73, ["🌨️", "Sneženie"]],
  [75, ["🌨️", "Silné sneženie"]],
  [77, ["🌨️", "Snehové zrná"]],
  [80, ["🌦️", "Slabé prehánky"]],
  [81, ["🌦️", "Prehánky"]],
  [82, ["🌧️", "Silné prehánky"]],
  [85, ["🌨️", "Snehové prehánky"]],
  [86, ["🌨️", "Silné snehové prehánky"]],
  [95, ["⛈️", "Búrka"]],
  [96, ["⛈️", "Búrka s krúpami"]],
  [99, ["⛈️", "Silná búrka s krúpami"]],
]);
const weekday = new Intl.DateTimeFormat("sk-SK", { weekday: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("sk-SK", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const temperature = new Intl.NumberFormat("sk-SK", { maximumFractionDigits: 0, signDisplay: "negative" });
const forecast = document.querySelector("#weather-days");
const status = document.querySelector("#weather-status");
const refreshInterval = 30 * 60_000;
let lastAttempt = 0;

function forecastDay(day, code, high, low) {
  const date = new Date(`${day}T00:00:00Z`);
  const [symbol, description] = conditions.get(code) ?? ["—", "Stav oblohy nedostupný"];
  const item = document.createElement("li");
  item.className = "weather-day";
  const when = document.createElement("time");
  when.dateTime = day;
  when.textContent = weekday.format(date);
  when.title = fullDate.format(date);
  when.setAttribute("aria-label", when.title);
  const icon = document.createElement("span");
  icon.className = "weather-icon";
  icon.setAttribute("role", "img");
  icon.setAttribute("aria-label", description);
  icon.title = description;
  icon.textContent = symbol;
  const temperatures = document.createElement("span");
  temperatures.className = "weather-temperatures";
  const minimum = document.createElement("span");
  minimum.className = "weather-low";
  const format = value => Number.isFinite(value) ? `${temperature.format(value)}°` : "—";
  temperatures.append(`${format(high)} `, minimum);
  minimum.textContent = format(low);
  temperatures.title = "Maximum a minimum v °C";
  item.append(when, icon, temperatures);
  return item;
}

async function refreshForecast() {
  if (document.hidden || Date.now() - lastAttempt < refreshInterval) return;
  lastAttempt = Date.now();
  try {
    const response = await fetch(forecastUrl, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("Forecast unavailable");
    const { daily } = await response.json();
    if (daily?.time?.length !== 7) throw new Error("Incomplete forecast");
    forecast.replaceChildren(...daily.time.map((day, index) => forecastDay(
      day, daily.weather_code[index], daily.temperature_2m_max[index], daily.temperature_2m_min[index],
    )));
    forecast.hidden = false;
    status.hidden = true;
  } catch {
    status.textContent = forecast.hidden ? "Predpoveď je momentálne nedostupná." : "Predpoveď sa nepodarilo obnoviť.";
    status.hidden = false;
  }
}

document.addEventListener("visibilitychange", refreshForecast);
window.setInterval(refreshForecast, refreshInterval);
refreshForecast();
