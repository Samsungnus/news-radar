// Groups are ordered as channels, podcasts, public communities, then tools.
export const networkGroups = ["YouTube kanály", "Podcasty", "Komunity", "Tools & Apps"];

export const networks = {
  ai_programmer: [
    [
      ["GitHub", "https://www.youtube.com/@GitHub", "Ukážky GitHub Copilota a vývojárske pracovné postupy."],
      ["Visual Studio Code", "https://www.youtube.com/@code", "Návody k editoru, rozšíreniam a AI nástrojom."],
      ["Fireship", "https://www.youtube.com/@Fireship", "Krátke prehľady vývojárskych trendov."],
    ],
    [
      ["Latent Space", "https://www.latent.space/podcast", "Rozhovory o stavbe aplikácií s modelmi."],
      ["Practical AI", "https://practicalai.fm/", "Praktická integrácia AI do produktov."],
      ["Changelog", "https://changelog.com/podcast", "Rozhovory o otvorenom softvéri a vývojárskych nástrojoch."],
    ],
    [
      ["Hacker News", "https://news.ycombinator.com/", "Verejné diskusie vývojárov a ukážky projektov."],
      ["GitHub Community", "https://github.com/orgs/community/discussions", "Verejné otázky k GitHubu, automatizácii a Copilotu."],
      ["Hugging Face Forums", "https://discuss.huggingface.co/", "Verejné diskusie o modeloch a ich integrácii."],
    ],
    [
      ["Codex", "https://openai.com/codex/", "Agent na prácu s kódom a testami."],
      ["Aider", "https://aider.chat/", "AI pomocník do terminálu."],
      ["Ollama", "https://ollama.com/", "Lokálne spúšťanie otvorených modelov."],
    ],
  ],
  ai_create: [
    [
      ["Adobe Creative Cloud", "https://www.youtube.com/@AdobeCreativeCloud", "Oficiálne kreatívne ukážky a návody."],
      ["Runway", "https://www.youtube.com/@RunwayML", "Ukážky generovaného videa a filmových postupov."],
      ["Canva", "https://www.youtube.com/@Canva", "Návody na grafiku, prezentácie a krátke videá."],
    ],
    [
      ["Creative Pep Talk", "https://www.creativepeptalk.com/", "Rozhovory a cvičenia k tvorivej praxi."],
      ["The Futur", "https://thefutur.com/podcast", "Dizajn, tvorivá kariéra a práca s klientmi."],
      ["Hard Fork", "https://www.nytimes.com/column/hard-fork", "Kontext k nástrojom AI a ich dopadu na médiá."],
    ],
    [
      ["ComfyUI · GitHub Discussions", "https://github.com/Comfy-Org/ComfyUI/discussions", "Verejné diskusie k pracovným postupom ComfyUI."],
      ["r/StableDiffusion", "https://www.reddit.com/r/StableDiffusion/", "Verejné príklady, návody a diskusie o generovaní obrazov."],
      ["Adobe Firefly Community", "https://community.adobe.com/t5/adobe-firefly/ct-p/ct-firefly", "Verejné otázky a ukážky práce s Firefly."],
    ],
    [
      ["Firefly", "https://www.adobe.com/products/firefly.html", "Tvorba a úprava obrázkov a videa."],
      ["Runway", "https://runway.com/", "Generovanie a editácia videa."],
      ["Suno", "https://suno.com/", "Hudobné skice a skladby z textu."],
      ["ElevenLabs", "https://elevenlabs.io/", "Syntéza reči, zvuk a dabing."],
    ],
  ],
  lifehacks: [
    [
      ["5peňazí – NBS", "https://www.youtube.com/channel/UC_bYPwJ2_xkiW5sq0VoA3uA", "Finančná gramotnosť a spotrebiteľské témy."],
      ["iFixit", "https://www.youtube.com/@iFixitYourself", "Rozoberanie zariadení a praktické opravy."],
      ["This Old House", "https://www.youtube.com/@thisoldhouse", "Názorné postupy pri údržbe a opravách doma."],
    ],
    [
      ["Moje peniaze · Pravda", "https://ideopeniaze.podbean.com/", "Slovenský podcast o rozpočte, bývaní a finančných rozhodnutiach."],
      ["Dobré ráno · SME", "https://podcasty.sme.sk/c/dobre-rano", "Kontext k zmenám a udalostiam, ktoré ovplyvňujú život na Slovensku."],
      ["The Indicator", "https://podcasts.apple.com/us/podcast/the-indicator-from-planet-money/id1320118593", "Krátke príbehy o ekonomike každodenného života."],
    ],
    [
      ["r/Slovakia", "https://www.reddit.com/r/Slovakia/", "Verejné diskusie o každodenných otázkach na Slovensku."],
      ["Odkaz pre starostu", "https://www.odkazprestarostu.sk/", "Verejné podnety k problémom v obciach a mestách."],
      ["Repair Café", "https://www.repaircafe.org/en/", "Sieť dobrovoľníkov a verejný rozcestník opravární."],
    ],
    [
      ["CP.sk", "https://cp.sk/vlakbusmhd/spojenie/", "Vyhľadávanie vlakov, autobusov a MHD."],
      ["Slovensko.sk", "https://www.slovensko.sk/", "Štátne elektronické služby a návody k vybavovaniu."],
      ["eZnamka", "https://eznamka.sk/sk/", "Oficiálne služby pre diaľničné známky."],
    ],
  ],
  ai: [
    [
      ["Zaujaloma AI", "https://www.youtube.com/@zaujalo-ma", "Slovenské novinky a praktické ukážky nástrojov."],
      ["Two Minute Papers", "https://www.youtube.com/@TwoMinutePapers", "Vizuálne vysvetlenia nových výskumných prác."],
      ["AI Explained", "https://www.youtube.com/@aiexplained-official", "Rozbory nových modelov a výsledkov benchmarkov."],
      ["Google DeepMind", "https://www.youtube.com/@googledeepmind", "Oficiálne ukážky a rozhovory o výskume."],
    ],
    [
      ["Latent Space", "https://www.latent.space/podcast", "Rozhovory s ľuďmi, ktorí stavajú AI nástroje."],
      ["Practical AI", "https://practicalai.fm/", "Praktické využitie strojového učenia a generatívnej AI."],
      ["No Priors", "https://www.nopriors.com/", "Rozhovory s výskumníkmi a zakladateľmi AI firiem."],
      ["Gradient Dissent", "https://podcasts.apple.com/us/podcast/gradient-dissent-conversations-on-ai/id1504567418", "Rozhovory o vývoji a prevádzke modelov."],
    ],
    [
      ["Hugging Face Forums", "https://discuss.huggingface.co/", "Verejné diskusie o modeloch, knižniciach a nasadení."],
      ["OpenAI Developer Community", "https://community.openai.com/", "Verejné fórum najmä k API a vývoju aplikácií."],
      ["r/LocalLLaMA", "https://www.reddit.com/r/LocalLLaMA/", "Verejná komunita pre otvorené a lokálne modely."],
      ["EleutherAI · GitHub Discussions", "https://github.com/EleutherAI/lm-evaluation-harness/discussions", "Verejné diskusie k vyhodnocovaniu modelov."],
    ],
    [
      ["Artificial Analysis", "https://artificialanalysis.ai/", "Porovnanie výkonu, rýchlosti a cien modelov."],
      ["Hugging Face Spaces", "https://huggingface.co/spaces", "Interaktívne ukážky, na ktorých si môžeš vyskúšať modely."],
      ["Ollama", "https://ollama.com/", "Spúšťanie otvorených jazykových modelov na vlastnom počítači."],
      ["LM Studio", "https://lmstudio.ai/", "Grafické rozhranie na skúšanie lokálnych modelov."],
    ],
  ],
  tech: [
    [
      ["The Verge", "https://www.youtube.com/@TheVerge", "Technologické novinky, produkty a digitálna kultúra."],
      ["Technology Connections", "https://www.youtube.com/@TechnologyConnections", "Ako fungujú bežné aj zabudnuté technológie."],
      ["Marques Brownlee", "https://www.youtube.com/@mkbhd", "Recenzie spotrebnej techniky a komentáre k trendom."],
      ["Fireship", "https://www.youtube.com/@Fireship", "Krátke prehľady vývojárskych technológií."],
    ],
    [
      ["The Vergecast", "https://www.theverge.com/the-vergecast", "Rozhovory o zariadeniach, platformách a technologických firmách."],
      ["Hard Fork", "https://www.nytimes.com/column/hard-fork", "Týždenný kontext k dianiu v technologickom priemysle."],
      ["Decoder", "https://www.theverge.com/decoder-podcast-with-nilay-patel", "Rozhovory o rozhodnutiach technologických firiem."],
      ["Klik · SME", "https://podcasty.sme.sk/c/klik", "Slovenský podcast o internete a technologických platformách."],
    ],
    [
      ["Hacker News", "https://news.ycombinator.com/", "Odkazy a verejné diskusie o technológiách a startupoch."],
      ["Ars Technica OpenForum", "https://arstechnica.com/civis/", "Verejné diskusie o technológiách, zariadeniach a softvéri."],
      ["Root.cz · Fórum", "https://forum.root.cz/", "České verejné diskusie o Linuxe, softvéri a sieťach."],
    ],
    [
      ["AlternativeTo", "https://alternativeto.net/", "Databáza alternatív k aplikáciám a službám."],
      ["Can I Use", "https://caniuse.com/", "Prehľad podpory webových funkcií v prehliadačoch."],
      ["Techmeme", "https://www.techmeme.com/", "Prehľad technologických správ a súvisiacich článkov."],
      ["Downdetector", "https://downdetector.com/", "Hlásenia používateľov o výpadkoch služieb."],
    ],
  ],
  it: [
    [
      ["Gamers Nexus", "https://www.youtube.com/@GamersNexus", "Merania výkonu, chladenia a hlučnosti PC komponentov."],
      ["Hardware Unboxed", "https://www.youtube.com/@Hardwareunboxed", "Benchmarky grafík, procesorov a monitorov."],
      ["GSMArena", "https://www.youtube.com/@GSMArenaOfficial", "Redakčné testy telefónov a ich fotoaparátov."],
      ["NotebookcheckReviews", "https://www.youtube.com/@NotebookcheckReviews", "Videorecenzie notebookov a ďalšej elektroniky."],
    ],
    [
      ["The Hardware Unboxed Podcast", "https://www.youtube.com/@thehardwareunboxedpodcast", "Rozhovory o PC hardvéri, cenách a metodike testov."],
      ["Waveform", "https://podcasts.apple.com/us/podcast/waveform-the-mkbhd-podcast/id1474429475", "Podcast tímu MKBHD o zariadeniach a spotrebnej technike."],
      ["The WAN Show", "https://www.youtube.com/@LinusTechTips/streams", "Rozhovory o PC hardvéri a spotrebnej technike."],
    ],
    [
      ["Živě.cz · Fórum", "https://forum.zive.cz/", "České verejné fórum o PC zostavách, notebookoch a zariadeniach."],
      ["r/buildapc", "https://www.reddit.com/r/buildapc/", "Verejné diskusie o výbere a kompatibilite PC komponentov."],
      ["PC-HELP.CZ", "https://pc-help.cnews.cz/", "České verejné fórum k PC zostavám a problémom s hardvérom."],
      ["TechPowerUp Forums", "https://www.techpowerup.com/forums/", "Verejné diskusie o komponentoch a ich výkone."],
    ],
    [
      ["Heureka.sk", "https://www.heureka.sk/", "Ceny a dostupnosť v slovenských obchodoch."],
      ["Geizhals", "https://geizhals.eu/", "Európske ceny a filtre podľa parametrov hardvéru."],
      ["PCPartPicker", "https://pcpartpicker.com/", "Plánovanie zostavy a orientačná kontrola kompatibility."],
      ["HWiNFO", "https://www.hwinfo.com/", "Diagnostika komponentov a sledovanie teplôt a senzorov."],
    ],
  ],
  games: [
    [
      ["Xbox", "https://www.youtube.com/@Xbox", "Oficiálne oznámenia, trailery a prezentácie Xboxu."],
      ["Digital Foundry", "https://www.youtube.com/@DigitalFoundry", "Technické rozbory hier na konzolách a PC."],
      ["PC Gamer", "https://www.youtube.com/@PCGamer", "Videá redakcie o PC hrách a nových vydaniach."],
      ["Skill Up", "https://www.youtube.com/@SkillUp", "Recenzie a súhrny herných noviniek."],
    ],
    [
      ["Vortex · Vidcast", "https://podcasts.apple.com/cz/podcast/vortex/id1315347291", "České herné rozhovory, novinky a témy z vývoja."],
      ["Easy Allies Podcast", "https://easyallies.com/", "Redakčná diskusia o hrách a hernom priemysle."],
      ["Triple Click", "https://maximumfun.org/podcasts/triple-click/", "Rozhovory o aktuálnych hrách a hernej kultúre."],
      ["Kinda Funny Games Daily", "https://www.youtube.com/@KindaFunnyGames", "Denný video podcast o herných správach."],
    ],
    [
      ["Sector.sk · Fórum", "https://www.sector.sk/forum", "Slovenské verejné diskusie o hrách, konzolách a PC."],
      ["Steam Discussions", "https://steamcommunity.com/discussions/", "Verejné diskusie o Steame a hraní na PC."],
      ["r/XboxGamePass", "https://www.reddit.com/r/XboxGamePass/", "Verejné diskusie o katalógu a skúsenostiach s Game Passom."],
      ["r/pcgaming", "https://www.reddit.com/r/pcgaming/", "Verejné správy a diskusie o hraní na PC."],
    ],
    [
      ["Xbox Game Pass · Katalóg", "https://www.xbox.com/sk-SK/xbox-game-pass/games", "Oficiálny slovenský prehľad hier pre PC aj konzoly."],
      ["SteamDB", "https://steamdb.info/", "História cien, aktualizácie a dáta zo Steamu."],
      ["IsThereAnyDeal", "https://isthereanydeal.com/", "Porovnanie cien PC hier a sledovanie zliav."],
      ["ProtonDB", "https://www.protondb.com/", "Komunitné záznamy o kompatibilite hier na Linuxe a Steam Decku."],
    ],
  ],
  fun: [
    [
      ["Taskmaster", "https://www.youtube.com/@Taskmaster", "Komediálne súťaže s absurdnými úlohami."],
      ["The Slow Mo Guys", "https://www.youtube.com/@theslowmoguys", "Spomalené zábery a hravé obrazové experimenty."],
      ["Tom Scott", "https://www.youtube.com/@TomScottGo", "Archív krátkych videí o nezvyčajných miestach a nápadoch."],
      ["Julie Nolke", "https://www.youtube.com/@julienolke", "Autorské komediálne skeče."],
    ],
    [
      ["Wait Wait… Don’t Tell Me!", "https://www.npr.org/programs/wait-wait-dont-tell-me/", "Humorný kvíz o správach a zvláštnostiach týždňa."],
      ["No Such Thing As A Fish", "https://www.nosuchthingasafish.com/", "Kuriózne fakty v podaní komediálneho tímu."],
      ["The Infinite Monkey Cage", "https://www.bbc.co.uk/programmes/b00snr0w", "Veda a zvedavé otázky s komediálnymi hosťami."],
      ["Answer Me This!", "https://answermethispodcast.com/", "Humorné odpovede na nezvyčajné poslucháčske otázky."],
    ],
    [
      ["r/InternetIsBeautiful", "https://www.reddit.com/r/InternetIsBeautiful/", "Verejný výber zaujímavých interaktívnych webov."],
      ["ČSFD · Diskusie", "https://www.csfd.cz/diskuze/", "Verejné česko-slovenské diskusie o filmoch a seriáloch."],
      ["r/AskReddit", "https://www.reddit.com/r/AskReddit/", "Verejné otázky s príbehmi a odpoveďami čitateľov."],
      ["r/ContagiousLaughter", "https://www.reddit.com/r/ContagiousLaughter/", "Verejná zbierka veselých videí založených na nákazlivom smiechu."],
    ],
    [
      ["Neal.fun", "https://neal.fun/", "Krátke hry a interaktívne webové experimenty."],
      ["JetPunk", "https://www.jetpunk.com/", "Vedomostné a mapové kvízy na pár minút."],
      ["Sporcle", "https://www.sporcle.com/", "Časované kvízy o popkultúre, geografii či športe."],
      ["Akinator", "https://en.akinator.com/", "Hádacia hra, ktorá sa otázkami snaží uhádnuť tvoju postavu."],
    ],
  ],
  science: [
    [
      ["Veritasium", "https://www.youtube.com/@veritasium", "Pokusy, vedecké príbehy a vysvetlenia fyziky."],
      ["SciShow", "https://www.youtube.com/@SciShow", "Krátke vysvetlenia z rôznych vedeckých odborov."],
      ["Kurzgesagt", "https://www.youtube.com/@kurzgesagt", "Animované vysvetlenia vedy a veľkých otázok."],
      ["Akademie věd ČR", "https://www.youtube.com/channel/UCnduFk5TNpVBcxgS8UZ-VdQ", "České videá o vede, výskumníkoch a práci jednotlivých ústavov."],
    ],
    [
      ["Vedátorský podcast", "https://vedator.space/podcast/", "Slovenské rozhovory a vysvetlenia o vede."],
      ["Nature Podcast", "https://www.nature.com/nature/podcasts", "Rozhovory o nových štúdiách a výsledkoch výskumu."],
      ["The Joy of Why", "https://www.quantamagazine.org/tag/the-joy-of-why/", "Podcast Quanta o matematike a základných vedeckých otázkach."],
      ["Akademie věd ČR · Podcasty", "https://www.avcr.cz/cs/pro-verejnost/podcasty/index.html", "České rozhovory a série o výskume."],
    ],
    [
      ["Zooniverse Talk", "https://www.zooniverse.org/talk", "Verejné diskusie účastníkov občianskeho výskumu."],
      ["iNaturalist Forum", "https://forum.inaturalist.org/", "Verejné fórum o pozorovaní a určovaní druhov."],
      ["Physics Stack Exchange", "https://physics.stackexchange.com/", "Verejné odborné otázky a odpovede z fyziky."],
      ["r/askscience", "https://www.reddit.com/r/askscience/", "Moderované verejné otázky o vede."],
    ],
    [
      ["NASA Eyes", "https://eyes.nasa.gov/", "Interaktívny pohľad na telesá a vesmírne misie."],
      ["Google Scholar", "https://scholar.google.com/", "Vyhľadávanie pôvodných prác, autorov a citácií."],
      ["Stellarium Web", "https://stellarium-web.org/", "Interaktívna hviezdna obloha v prehliadači."],
      ["OpenAlex", "https://openalex.org/", "Otvorený vyhľadávač vedeckých prác a väzieb medzi nimi."],
    ],
  ],
  health: [
    [
      ["Jeff Nippard", "https://www.youtube.com/@JeffNippard", "Vysvetlenia silového tréningu s odkazmi na výskum."],
      ["E3 Rehab", "https://www.youtube.com/@E3Rehab", "Názorné ukážky pohybu, tréningu a rehabilitácie."],
      ["Barbell Medicine", "https://www.youtube.com/@BarbellMedicine", "Diskusie o tréningu, bolesti a pohybe."],
      ["Stronger by Science", "https://www.youtube.com/@StrongerByScience", "Vysvetlenia výskumu o silovom tréningu a výžive."],
    ],
    [
      ["Stronger by Science", "https://www.strongerbyscience.com/podcast/", "Diskusia o dôkazoch k sile, výžive a regenerácii."],
      ["Sigma Nutrition Radio", "https://sigmanutrition.com/podcasts/", "Rozhovory s výskumníkmi o výžive."],
      ["Barbell Medicine Podcast", "https://www.barbellmedicine.com/podcast/", "Rozhovory o zdraví, sile a využití výskumu v tréningu."],
      ["Iron Culture", "https://ironculture.libsyn.com/", "Rozhovory o vede a kultúre silových športov."],
    ],
    [
      ["Barbell Medicine Forum", "https://forum.barbellmedicine.com/", "Verejné diskusie o tréningu a skúsenostiach s cvičením."],
      ["r/StrongerByScience", "https://www.reddit.com/r/StrongerByScience/", "Verejná komunita o výskume silového tréningu."],
      ["r/Fitness", "https://www.reddit.com/r/Fitness/", "Verejné diskusie a praktické otázky o cvičení."],
    ],
    [
      ["NIH · Prehľady doplnkov", "https://ods.od.nih.gov/factsheets/list-all/", "Referenčné prehľady dôkazov a bezpečnosti doplnkov."],
      ["NHS Fitness Studio", "https://www.nhs.uk/conditions/nhs-fitness-studio/", "Voľne dostupné videá s vedeným cvičením."],
      ["Hevy", "https://www.hevyapp.com/", "Záznam sérií, opakovaní a vývoja tréningu."],
      ["Cronometer", "https://cronometer.com/", "Denník stravy s prehľadom živín."],
    ],
  ],
  financie: [
    [
      ["Ben Felix", "https://www.youtube.com/@BenFelixCSI", "Investičný výskum a princípy tvorby portfólia."],
      ["Patrick Boyle", "https://www.youtube.com/@PBoyle", "Kontext k trhom, finančným udalostiam a ich histórii."],
      ["The Plain Bagel", "https://www.youtube.com/@ThePlainBagel", "Zrozumiteľné vysvetlenia investičných a finančných pojmov."],
      ["Aswath Damodaran", "https://www.youtube.com/@AswathDamodaranonValuation", "Prednášky o oceňovaní firiem a kapitálových trhoch."],
    ],
    [
      ["Rational Reminder", "https://rationalreminder.ca/podcast", "Rozhovory o investičnom výskume a rozhodovaní investorov."],
      ["Odd Lots", "https://www.bloomberg.com/oddlots", "Rozhovory o fungovaní trhov a finančného systému."],
      ["FT News Briefing", "https://www.ft.com/ft-news-briefing", "Krátky prehľad finančných a podnikových správ."],
      ["Invest Like the Best", "https://colossus.com/series/invest-like-the-best/", "Rozhovory s investormi a ľuďmi z firiem."],
    ],
    [
      ["Bogleheads Forum", "https://www.bogleheads.org/forum/", "Verejné diskusie o dlhodobom investovaní."],
      ["Ako-investovať.sk · Fórum", "https://ako-investovat.sk/diskusia/", "Verejné slovenské diskusie o investovaní a osobných financiách."],
      ["r/Bogleheads", "https://www.reddit.com/r/Bogleheads/", "Verejná komunita o indexovom a dlhodobom investovaní."],
      ["Personal Finance & Money Stack Exchange", "https://money.stackexchange.com/", "Verejné otázky a odpovede k osobným financiám."],
    ],
    [
      ["SEC EDGAR", "https://www.sec.gov/search-filings", "Databáza oficiálnych výkazov a podaní emitentov."],
      ["TradingView", "https://www.tradingview.com/markets/", "Grafy a nástroje na sledovanie finančných trhov."],
      ["justETF", "https://www.justetf.com/en/", "Vyhľadávanie a porovnávanie európskych ETF."],
      ["Portfolio Visualizer", "https://www.portfoliovisualizer.com/", "Nástroje na porovnávanie portfólií a historických scenárov."],
    ],
  ],
  ekonomika: [
    [
      ["The Economist", "https://www.youtube.com/@TheEconomist", "Vysvetlenia globálnej ekonomiky, obchodu a podnikania."],
      ["Y Combinator", "https://www.youtube.com/@ycombinator", "Praktické prednášky o vzniku a raste startupov."],
      ["Economics Explained", "https://www.youtube.com/@EconomicsExplained", "Vizuálne rozbory rastu, práce a ekonomík krajín."],
      ["Stanford eCorner", "https://www.youtube.com/@ecorner", "Rozhovory a prednášky o podnikaní."],
    ],
    [
      ["Planet Money", "https://podcasts.apple.com/us/podcast/planet-money/id290783428", "Ekonomické princípy na konkrétnych príbehoch."],
      ["Acquired", "https://www.acquired.fm/", "Dlhšie rozbory histórie a stratégie veľkých firiem."],
      ["The Indicator from Planet Money", "https://podcasts.apple.com/us/podcast/the-indicator-from-planet-money/id1320118593", "Krátke ekonomické príbehy vysvetlené cez dáta."],
      ["EconTalk", "https://www.econtalk.org/", "Dlhšie rozhovory o ekonómii, inštitúciách a podnikaní."],
    ],
    [
      ["r/AskEconomics", "https://www.reddit.com/r/AskEconomics/", "Verejné moderované otázky a odpovede z ekonómie."],
      ["Indie Hackers", "https://www.indiehackers.com/", "Verejné príspevky ľudí, ktorí budujú menšie firmy."],
      ["Economics Stack Exchange", "https://economics.stackexchange.com/", "Verejné odborné otázky a odpovede z ekonómie."],
      ["r/startups", "https://www.reddit.com/r/startups/", "Verejné diskusie o zakladaní a rozbiehaní firiem."],
    ],
    [
      ["FRED", "https://fred.stlouisfed.org/", "Nástroje na grafy a porovnávanie makroekonomických radov."],
      ["OECD Data Explorer", "https://data-explorer.oecd.org/", "Porovnanie štatistík krajín, sektorov a obchodu."],
      ["World Bank DataBank", "https://databank.worldbank.org/", "Výber a export rozvojových a ekonomických ukazovateľov."],
      ["Dealroom", "https://dealroom.co/", "Databáza startupov, ekosystémov a financovania."],
    ],
  ],
  ine: [
    [
      ["BoardGameGeek", "https://www.youtube.com/@boardgamegeek", "Predstavenia stolových hier a rozhovory s tvorcami."],
      ["The Met", "https://www.youtube.com/@metmuseum", "Umenie, výstavy a pohľady do múzejných zbierok."],
      ["The British Museum", "https://www.youtube.com/@britishmuseum", "Videá o zbierkach, archeológii a dejinách predmetov."],
      ["The Dice Tower", "https://www.youtube.com/@TheDiceTower", "Predstavenia, pravidlá a recenzie stolových hier."],
    ],
    [
      ["99% Invisible", "https://99percentinvisible.org/", "Príbehy o architektúre a dizajne každodenných vecí."],
      ["The Moth", "https://themoth.org/podcast", "Skutočné príbehy rozprávané pred publikom."],
      ["Gastropod", "https://gastropod.com/", "Príbehy o jedle cez históriu a vedu."],
      ["The Memory Palace", "https://thememorypalace.us/", "Krátke príbehy z dejín, rozprávané ako audioeseje."],
    ],
    [
      ["BoardGameGeek Forums", "https://boardgamegeek.com/forums", "Verejné diskusie o pravidlách a výbere stolových hier."],
      ["OpenStreetMap Community", "https://community.openstreetmap.org/", "Verejné fórum o mapovaní vrátane miestnych tém."],
      ["The Movie Database · Diskusie", "https://www.themoviedb.org/discuss", "Verejné diskusie o filmoch, seriáloch a komunitnej databáze."],
    ],
    [
      ["Board Game Arena", "https://boardgamearena.com/", "Stolové hry v prehliadači s priateľmi a ďalšími hráčmi."],
      ["Mapy.com", "https://mapy.com/", "Trasy na pešo i bicyklom a turistické mapy."],
      ["Windy", "https://www.windy.com/", "Interaktívne mapy počasia, vetra a zrážok."],
      ["JustWatch Slovensko", "https://www.justwatch.com/sk", "Vyhľadávanie dostupnosti filmov a seriálov na Slovensku."],
    ],
  ],
  svet: [
    [
      ["DW News", "https://www.youtube.com/@dwnews", "Medzinárodné správy a reportáže v angličtine."],
      ["France 24 English", "https://www.youtube.com/@France24_en", "Spravodajstvo so silným pokrytím Európy a Afriky."],
      ["BBC News", "https://www.youtube.com/@BBCNews", "Medzinárodné správy a vysvetľujúce reportáže."],
      ["Al Jazeera English", "https://www.youtube.com/@aljazeeraenglish", "Správy a reportáže so silným pokrytím Blízkeho východu."],
    ],
    [
      ["BBC Global News Podcast", "https://www.bbc.co.uk/programmes/p02nq0gn", "Pravidelný súhrn medzinárodných udalostí."],
      ["The Intelligence", "https://www.economist.com/podcasts/the-intelligence", "Svetové udalosti s kontextom redakcie The Economist."],
      ["BBC · The Documentary", "https://www.bbc.co.uk/programmes/p02nq0lx", "Audio dokumenty o udalostiach a živote v rôznych krajinách."],
      ["The World Next Week", "https://www.cfr.org/podcasts/world-next-week", "Diskusie o pripravovaných medzinárodných udalostiach."],
    ],
    [
      ["r/AskHistorians", "https://www.reddit.com/r/AskHistorians/", "Verejné moderované odpovede na historické otázky."],
      ["Politics Stack Exchange", "https://politics.stackexchange.com/", "Verejné otázky o politických systémoch a inštitúciách."],
      ["r/geopolitics", "https://www.reddit.com/r/geopolitics/", "Verejná diskusia o zahraničnej politike a medzinárodných vzťahoch."],
    ],
    [
      ["ReliefWeb", "https://reliefweb.int/", "Mapy, správy a podklady k humanitárnym krízam."],
      ["Our World in Data", "https://ourworldindata.org/", "Grafy a dáta na porovnávanie dlhodobých svetových trendov."],
      ["UNHCR Refugee Data Finder", "https://www.unhcr.org/refugee-statistics/", "Štatistiky vysídlenia a utečencov podľa krajín a rokov."],
      ["UN Data", "https://data.un.org/", "Vyhľadávanie medzinárodných štatistík OSN."],
    ],
  ],
  europa: [
    [
      ["EU Made Simple", "https://www.youtube.com/@eumadesimple", "Vizuálne vysvetlenia fungovania a politiky EÚ."],
      ["Euronews", "https://www.youtube.com/@euronews", "Reportáže a európske spravodajstvo v angličtine."],
      ["Európsky parlament", "https://www.youtube.com/@EuropeanParliament", "Oficiálne vysvetlenia práce parlamentu a prenosy."],
      ["European Commission", "https://www.youtube.com/@EuropeanCommission", "Oficiálne brífingy a vyjadrenia Komisie."],
    ],
    [
      ["EU Confidential", "https://www.politico.eu/podcast/eu-confidential/", "Spravodajský kontext a rozhovory z Bruselu."],
      ["Inside Europe", "https://www.dw.com/en/inside-europe/a-15686905", "Reportáže a rozhovory z rôznych európskych krajín."],
      ["The Sound of Economics", "https://podcasts.apple.com/gb/podcast/the-sound-of-economics/id1124063625", "Podcast Bruegelu o európskej ekonomike a politike."],
      ["EuroPod", "https://voxeurop.eu/en/podcast-europod/", "Podcasty o európskom dianí a spoločnosti."],
    ],
    [
      ["r/europe", "https://www.reddit.com/r/europe/", "Verejné diskusie o udalostiach a živote v Európe."],
      ["Together.eu", "https://www.europarl.europa.eu/topics/en/article/20240503STO21389/together-eu-a-community-standing-up-for-democracy", "Komunita Európskeho parlamentu s verejne dostupnými podujatiami."],
      ["Erasmus Student Network", "https://esn.org/", "Verejný rozcestník siete študentov a miestnych sekcií."],
    ],
    [
      ["EUR-Lex", "https://eur-lex.europa.eu/", "Vyhľadávanie právnych predpisov a úradných dokumentov EÚ."],
      ["Eurostat Data Browser", "https://ec.europa.eu/eurostat/databrowser/", "Tabuľky, filtre a grafy európskych štatistík."],
      ["European Data Portal", "https://data.europa.eu/en", "Vyhľadávanie otvorených dát inštitúcií a krajín EÚ."],
      ["Your Europe", "https://europa.eu/youreurope/citizens/index_sk.htm", "Informácie v slovenčine o právach a službách pri živote v EÚ."],
    ],
  ],
  slovensko: [
    [
      ["Denník N", "https://www.youtube.com/channel/UCe_VgLz1y99hUF1q5ppQesA", "Rozhovory a diskusie o slovenskom dianí."],
      ["SME", "https://www.youtube.com/@denniksme", "Spravodajské rozhovory a redakčné videá."],
      ["Aktuality.sk", "https://www.youtube.com/@aktuality_sk", "Rozhovory a videá k domácim udalostiam."],
    ],
    [
      ["Dobré ráno · SME", "https://podcasty.sme.sk/c/dobre-rano", "Kontext k hlavným domácim aj zahraničným udalostiam."],
      ["V redakcii · Denník N", "https://dennikn.sk/tema/v-redakcii-podcast/", "Rozhovory redakcie o tom, čo mení Slovensko."],
      ["NAHLAS · Aktuality.sk", "https://podcasts.apple.com/sk/podcast/nahlas-aktuality-sk/id1436294543", "Slovenské rozhovory k politike a spoločnosti."],
      ["Braňo Závodský Naživo", "https://www.expres.sk/relacie/brano-zavodsky-nazivo/", "Rozhovory s aktérmi domáceho diania."],
    ],
    [
      ["r/Slovakia", "https://www.reddit.com/r/Slovakia/", "Verejné diskusie o každodennom živote a domácom dianí."],
      ["Odkaz pre starostu", "https://www.odkazprestarostu.sk/", "Verejne viditeľné podnety k problémom v obciach a mestách."],
      ["OpenStreetMap Slovakia", "https://groups.google.com/g/osm_sk", "Verejná slovenská skupina o komunitnom mapovaní."],
    ],
    [
      ["Slovensko.sk", "https://www.slovensko.sk/", "Prístup k elektronickým službám štátu a praktickým návodom."],
      ["DATAcube", "https://datacube.statistics.sk/", "Oficiálne štatistiky o Slovensku a regiónoch."],
      ["CP.sk", "https://cp.sk/vlakbusmhd/spojenie/", "Vyhľadávanie spojení vlakov, autobusov a MHD."],
      ["SHMÚ", "https://www.shmu.sk/", "Predpovede, radar a výstrahy pre Slovensko."],
    ],
  ],
};
