// Editorial base or country of the publisher, not the domain suffix or audience.
const groups = {
  US: "gamedeveloper.com huggingface.co deeplearning.ai hai.stanford.edu technologyreview.com epoch.ai metr.org arxiv.org latent.space quantamagazine.org proceedings.mlr.press openai.com anthropic.com importai.substack.com ainowinstitute.org arstechnica.com spectrum.ieee.org theverge.com restofworld.org wired.com techcrunch.com techspot.com 404media.co theinformation.com semianalysis.com tomshardware.com ifixit.com engadget.com platformer.news techpolicy.press stratechery.com queue.acm.org apnews.com foreignaffairs.com icij.org thenewhumanitarian.org bloomberg.com sec.gov morningstar.com wsj.com spglobal.com finance.yahoo.com cboe.com tradingview.com barrons.com cnbc.com am.jpmorgan.com nasdaq.com koyfin.com cmegroup.com finra.org pages.stern.nyu.edu bogleheads.org coinmetrics.io fred.stlouisfed.org federalreserve.gov bls.gov bea.gov nber.org news.crunchbase.com ign.com gamespot.com gematsu.com steamdb.info gameinformer.com coolmathgames.com xbox.com news.xbox.com opencritic.com indiegamesplus.com neal.fun atlasobscura.com pudding.cool mentalfloss.com mcsweeneys.net xkcd.com theonion.com thekidshouldseethis.com thisiscolossal.com sporcle.com jetpunk.com npr.org asofterworld.com questionablecontent.net themoth.org ods.od.nih.gov medlineplus.gov examine.com acsm.org strongerbyscience.com barbellmedicine.com mayoclinic.org nccih.nih.gov e3rehab.com health.harvard.edu precisionnutrition.com cdc.gov pubmed.ncbi.nlm.nih.gov science.org sciencenews.org knowablemagazine.org scientificamerican.com phys.org science.nasa.gov eurekalert.org thetransmitter.org techpowerup.com gamersnexus.net rtings.com sk.pcpartpicker.com servethehome.com androidauthority.com archive.org gutenberg.org librivox.org inaturalist.org openculture.com ifttt.com ocw.mit.edu khanacademy.org seriouseats.com metmuseum.org musicbrainz.org ebird.org github.com code.claude.com cursor.com code.visualstudio.com aider.chat ai-sdk.dev cookbook.openai.com news.ycombinator.com ollama.com v0.dev docs.langchain.com adobe.com runway.com midjourney.com suno.com elevenlabs.io pika.art luma.ai descript.com udio.com krea.ai itch.io chess.com nytimes.com newgrounds.com kongregate.com armorgames.com sporcle.com arkadium.com puzzmo.com",
  GB: "pcgamer.com cochrane.org nature.com deepmind.google theregister.com reuters.com bbc.com theguardian.com economist.com ft.com cepr.org ourworldindata.org sifted.eu eurogamer.net rockpapershotgun.com videogameschronicle.com gamesindustry.biz nintendolife.com pushsquare.com purexbox.com gamesradar.com nhs.uk link.springer.com bjsm.bmj.com tandfonline.com newscientist.com publicdomainreview.org elifesciences.org zooniverse.org simonwillison.net digitalfoundry.net stability.ai friv.com trueachievements.com",
  SK: "zaujaloma.ai nbs.sk datacube.statistics.sk trend.sk sector.sk vedator.space vedanadosah.cvtisr.sk sav.sk heureka.sk chinaplanet.sk webumenia.sk aktuality.sk dennikn.sk sme.sk spravy.stvr.sk zive.aktuality.sk rrz.sk teraz.sk demagog.sk sport.aktuality.sk icjk.sk finstat.sk hnonline.sk dsl.sk techbox.sk cynickaobluda.com nove.slovensko.sk skgeodesy.sk financnasprava.sk slovensko.sk minv.sk soi.sk socpoist.sk eznamka.sk cp.sk naturpack.sk pkp.gov.sk upsvr.gov.sk odkazprestarostu.sk bbonline.sk bystricoviny.sk pricemania.sk zssk.sk 5penazi.sk",
  EU: "europeana.eu ec.europa.eu ecb.europa.eu consilium.europa.eu eur-lex.europa.eu europarl.europa.eu europa.eu",
  DE: "computerbase.de dw.com mydealz.de justwatch.com languagetool.org",
  FR: "lichess.org dxomark.com france24.com lemonde.fr afp.com oecd.org euronews.com boardgamearena.com stellarium-web.org en.boardgamearena.com",
  BE: "crisisgroup.org politico.eu bruegel.org euobserver.com epc.eu crazygames.com",
  NL: "bellingcat.com poki.com radio.garden tweakers.net repaircafe.org",
  CA: "nfb.ca comfy.org ideogram.ai",
  AU: "artificialanalysis.ai artificialanalysis.ai ausport.gov.au theconversation.com recipetineats.com canva.com",
  CZ: "vortex.cz chip.cz windy.com mapy.com",
  CH: "data.bis.org data.wto.org ilostat.ilo.org unctadstat.unctad.org who.int",
  JP: "www3.nhk.or.jp asia.nikkei.com",
  AT: "notebookcheck.net geizhals.eu",
  NZ: "letterboxd.com",
  BG: "gsmarena.com",
  RO: "ultrabookreview.com",
  SE: "flightradar24.com geoguessr.com",
  SG: "channelnewsasia.com",
  QA: "aljazeera.com",
  RS: "balkaninsight.com",
  PL: "visegradinsight.eu gg.deals",
  UA: "kyivindependent.com",
  LU: "agenceurope.eu",
  LT: "boredpanda.com",
  AE: "playhop.com",
  BR: "garticphone.com",
  IS: "cardgames.io",
  ES: "dxomark.com miniplay.com",
  INT: "huggingface.co occrp.org news.un.org imf.org data.worldbank.org ecfr.eu voxeurop.eu investigate-europe.eu europeandatajournalism.eu esa.int home.cern openstreetmap.org en.wikivoyage.org commons.wikimedia.org wiktionary.org",
};

const countries = new Map(Object.entries(groups).flatMap(([code, domains]) =>
  domains.split(" ").map(domain => [domain, code])));
const regionNames = new Intl.DisplayNames(["sk"], { type: "region" });

export function sourceCountry(url, origin) {
  const host = new URL(url).hostname.replace(/^www\./, "");
  const code = origin ?? countries.get(host) ?? "INT";
  const label = code === "INT" ? "Medzinárodný zdroj" : regionNames.of(code);
  return { code, label };
}
