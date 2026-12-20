// Source: [name, URL, rating out of 5, access key, description]
// Video: [author, YouTube handle, video ID, label, language]
export const topics = {
  ai: {
    name: "AI",
    sources: [
      ["The Batch", "https://www.deeplearning.ai/the-batch", 5, "free", "Týždenný prehľad výskumu, nástrojov a diania v AI."],
      ["Stanford AI Index", "https://hai.stanford.edu/ai-index", 5, "free", "Výročná správa o výkone modelov, investíciách a používaní AI."],
      ["Hugging Face Daily Papers", "https://huggingface.co/papers", 4.5, "free", "Nové práce o modeloch a strojovom učení vyberané komunitou."],
      ["OpenAI News", "https://openai.com/news/", 4, "free", "Firemné oznámenia o produktoch a výskume priamo od OpenAI."],
    ],
    videos: [
      ["Zaujaloma AI", "zaujalo-ma", "XSUbCUCJrlc", "AI novinky o ChatGPT, Claude, Gemini a Meta", "SK"],
      ["Two Minute Papers", "TwoMinutePapers", "BsfkD3cw1fU", "Ako AI od Nvidie zrýchľuje simuláciu fyziky v hrách", "EN"],
      ["AI Explained", "aiexplained-official", "KGA7B_c_S4s", "Novinky od Anthropic a OpenAI v širšom kontexte", "EN"],
    ],
  },
  tech: {
    name: "Technológie",
    sources: [
      ["Ars Technica", "https://arstechnica.com/", 5, "mixed", "Vysvetlenia o softvéri, hardvéri, bezpečnosti a vede."],
      ["MIT Technology Review", "https://www.technologyreview.com/", 5, "mixed", "Reportáže o nových technológiách a ich spoločenských dôsledkoch."],
      ["IEEE Spectrum", "https://spectrum.ieee.org/", 4.5, "free", "Čipy, robotika a energetika z pohľadu inžinierov."],
      ["The Verge", "https://www.theverge.com/", 4.5, "mixed", "Novinky a recenzie zariadení, platformy a technologické firmy."],
    ],
    videos: [
      ["Marques Brownlee", "mkbhd", "m4sSThxGQL4", "Čo ponúkajú nové telefóny Motorola", "EN"],
      ["Technology Connections", "TechnologyConnections", "I1rlK3BKmyA", "Ako obstáli alkalické batérie", "EN"],
    ],
  },
  svet: {
    name: "Svet",
    sources: [
      ["Reuters World", "https://www.reuters.com/world/", 5, "mixed", "Agentúrne správy o geopolitike, voľbách a konfliktoch."],
      ["Associated Press", "https://apnews.com/world-news", 5, "free", "Svetové správy a reportáže z jednotlivých regiónov."],
      ["BBC World", "https://www.bbc.com/news/world", 4.5, "mixed", "Svetové udalosti s vysvetľujúcimi článkami a živým pokrytím."],
      ["Al Jazeera English", "https://www.aljazeera.com/news/", 4.5, "free", "Medzinárodné správy so širokým pokrytím Blízkeho východu."],
    ],
    videos: [
      ["DW News", "dwnews", "fK2mRE8y4oI", "Obnova po ničivých povodniach v Nepále", "EN"],
      ["BBC News", "BBCNews", "fEXXLeAcRWU", "Dôsledky El Niña vo svete", "EN"],
    ],
  },
  financie: {
    name: "Financie",
    sources: [
      ["Financial Times", "https://www.ft.com/markets", 5, "paid", "Analýzy firiem, investorov a kapitálových trhov."],
      ["Bloomberg Markets", "https://www.bloomberg.com/markets", 5, "paid", "Akcie, dlhopisy, meny a komodity."],
      ["SEC EDGAR", "https://www.sec.gov/search-filings", 5, "free", "Oficiálne výročné a štvrťročné správy firiem registrovaných pri SEC."],
      ["Reuters Markets", "https://www.reuters.com/markets/", 4.5, "mixed", "Trhové pohyby a udalosti, ktoré ich ovplyvňujú."],
    ],
    videos: [
      ["Ben Felix", "BenFelixCSI", "E7pl0tqzIUQ", "Ako fungujú pákové ETF", "EN"],
      ["Patrick Boyle", "PBoyle", "CYyvsWO6tfg", "Predstavenie kanála o trhoch a kvantitatívnych financiách", "EN"],
    ],
  },
  ekonomika: {
    name: "Ekonomika",
    sources: [
      ["FRED", "https://fred.stlouisfed.org/", 5, "free", "Časové rady a grafy inflácie, sadzieb a HDP."],
      ["IMF World Economic Outlook", "https://www.imf.org/en/Publications/WEO", 5, "free", "Prognózy svetového rastu a inflácie s porovnaním krajín."],
      ["OECD Data", "https://www.oecd.org/en/data.html", 5, "free", "Porovnateľné ukazovatele miezd, produktivity a obchodu."],
      ["Európska centrálna banka", "https://www.ecb.europa.eu/press/pubbydate/html/index.en.html", 5, "free", "Oficiálne rozhodnutia o sadzbách a publikácie ECB."],
    ],
    videos: [
      ["The Economist", "TheEconomist", "VTf3PI3Gips", "Vplyv vojny na ruskú ekonomiku", "EN"],
      ["Economics Explained", "EconomicsExplained", "T0RtxzsT9j8", "Japonsko a jeho reakcia na infláciu", "EN"],
    ],
  },
  europa: {
    name: "Európa",
    sources: [
      ["Eurostat", "https://ec.europa.eu/eurostat/", 5, "free", "Oficiálne štatistiky ekonomiky, obyvateľstva a životných podmienok v EÚ."],
      ["POLITICO Europe", "https://www.politico.eu/", 4.5, "mixed", "Bruselská politika, voľby a rozhodovanie v inštitúciách EÚ."],
      ["Euronews · My Europe", "https://www.euronews.com/my-europe", 4.5, "free", "Správy z európskych krajín a pokrytie rozhodnutí EÚ."],
      ["Európska komisia", "https://ec.europa.eu/commission/presscorner/home/en", 4.5, "free", "Oficiálne vyhlásenia, tlačové správy a oznámenia Komisie."],
    ],
    videos: [
      ["EU Made Simple", "eumadesimple", "KPhOcPP_qsY", "Ako funguje nemecká dlhová brzda", "EN"],
      ["Euronews", "euronews", "co7GvXa-nqk", "Správa o výbuchu v srbskej továrni", "EN"],
    ],
  },
};
