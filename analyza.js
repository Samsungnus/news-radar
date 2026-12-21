import { topics } from "./data.js";
import { rankedSources, sourceDisplayLimit } from "./sources.js";

const notes = {
  ai_programmer: "Editory, agenti, dokumentácia, lokálne modely a diskusie vývojárov na praktické programovanie s AI.",
  ai_create: "Nástroje na obrázky, video, hudbu a hlas. Pri použití výstupu vo verejnom projekte si over licenčné podmienky konkrétnej služby.",
  lifehacks: "Pätnásť priamych odkazov na praktické návody a služby pre život na Slovensku.",
  ai: "The Batch na pravidelný prehľad, Stanford a Epoch AI na dlhšie trendy, Artificial Analysis na porovnanie modelov. Pri tvrdení o výkone otvor metodiku testu alebo pôvodnú prácu.",
  tech: "Ars Technica a IEEE Spectrum vysvetľujú technológiu do hĺbky. The Verge a TechSpot pomáhajú pri zariadeniach. Rest of World a WIRED rozširujú pohľad na dôsledky technológií.",
  svet: "Reuters alebo AP na prvé fakty. BBC, DW, France 24 a Al Jazeera pridávajú rôzne geografické perspektívy. Pri konflikte porovnaj viac redakcií a následne otvor špecializovanú analýzu.",
  financie: "FT, Bloomberg a Reuters na kontext k pohybu trhu. SEC EDGAR na firemné výkazy, Morningstar na fondy a správca indexu na jeho pravidlá. Pri kotáciách sleduj menu a čas.",
  it: "Notebookcheck a GSMArena na výber notebooku alebo mobilu, TechPowerUp a Gamers Nexus na komponenty. Pri akcii z ChinaPlanet skontroluj cenu a dostupnosť cez Heuréku aj s dopravou.",
  games: "Výber má 25 webov na hranie v prehliadači a 25 zdrojov pre správy, recenzie, vydania, PC a konzoly. Pri hraní sa skóre opiera o popularitu, kvalitu katalógu a pohodlie hrania. Pri médiách a databázach sa zohľadňuje najmä kvalita pokrytia a praktická hodnota.",
  ine: "Stolové hry, mapy, doprava, kultúra, varenie, vzdelávanie a ďalšie praktické nástroje. V hlavnom prehľade nájdeš všetkých 30 zdrojov z tejto témy.",
  fun: "Krátke čítanie, humor, webové experimenty a hádanky. Satirické weby sú označené v popise. Rating zohľadňuje najmä originalitu, spracovanie a to, či sa k zdroju oplatí vracať.",
  science: "Nature a Science na nové výsledky, Quanta a Vedátor na vysvetlenia. Pri titulkoch z tlačových správ otvor pôvodnú štúdiu a over, či už prešla recenziou.",
  health: "NIH a Examine na doplnky, AIS na športové doplnky, MedlinePlus a NHS na zdravie. ACSM a Stronger by Science pomôžu pri tréningu. Pri štúdiách sleduj, koho skúmali a aký veľký bol účinok.",
  ekonomika: "FRED a Eurostat na makrodáta, IMF na prognózy, NBS na Slovensko. Financial Times pokrýva firmy, Sifted európske startupy a Crunchbase News investičné kolá.",
  europa: "POLITICO a Euronews na denný prehľad. Rada EÚ, Komisia a EUR-Lex na overenie rozhodnutí a právneho stavu. Bruegel a ECFR pomáhajú pochopiť dôsledky a širšiu politiku.",
  slovensko: "Aktuality, Denník N a SME na domáce dianie. NBS, RRZ a DATAcube na overovanie čísel. Živé.sk a Zaujaloma AI pokrývajú technológie, Demagóg overuje verejné výroky a Veda na dosah vysvetľuje výskum.",
};
const accessNames = { free: "Voľný", mixed: "Čiastočne platený", paid: "Predplatné" };
const format = new Intl.NumberFormat("sk-SK", { minimumFractionDigits: 1 });
const container = document.querySelector("#analysis-sections");

for (const tab of document.querySelectorAll(".analysis-nav a")) {
  const key = tab.hash.slice(1);
  const topic = topics[key];
  const section = document.createElement("section");
  section.id = key;
  const heading = document.createElement("h2");
  heading.textContent = topic.name;
  const intro = document.createElement("p");
  intro.textContent = notes[key];
  const panel = document.createElement("div");
  panel.className = "panel";
  const table = document.createElement("table");
  const sources = rankedSources(key);
  table.setAttribute("aria-label", `${sources.length} zdrojov · ${topic.name}`);
  const head = table.createTHead().insertRow();
  for (const label of ["Zdroj", "Rating / 10", "Prístup", "Silné stránky a obmedzenia"]) {
    const column = document.createElement("th");
    column.scope = "col";
    column.textContent = label;
    head.append(column);
  }
  const body = table.createTBody();
  sources.forEach(([name, url, rating, access, review], index) => {
    const row = body.insertRow();
    if (sourceDisplayLimit(key) < sources.length && index === sourceDisplayLimit(key) - 1) row.className = "top-cutoff";
    const source = document.createElement("th");
    source.scope = "row";
    const link = document.createElement("a");
    link.href = url;
    link.textContent = `${index + 1}. ${name}`;
    source.append(link);
    row.append(source);
    const score = row.insertCell();
    score.className = "score";
    score.textContent = format.format(rating);
    row.insertCell().textContent = accessNames[access];
    row.insertCell().textContent = review;
  });
  panel.append(table);
  section.append(heading, intro, panel);
  container.append(section);
}

document.getElementById(location.hash.slice(1))?.scrollIntoView();
