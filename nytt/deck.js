(function () {
  var poll = window.AiaftenPoll;
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var SLIDES = [
    {
      id: "bli-kjent",
      kind: "meet",
      title: "Hvorfor AI:Aften?",
      bullets: [
        "En møteplass i Tønsberg for alle som vil forstå og bruke AI i praksis",
        "AI endrer seg hver måned – det er lettere å henge med sammen",
        "Hvert kvartal: siste nytt, en gjestespesialist og tid til å bli kjent"
      ],
      subline: "Første AI:Aften noensinne – scan og fortell oss hvem du er",
      notes: "Be dem skanne. Det er anonymt. Ærlig svar, ikke det du vil at sjefen skal tro. Tre korte spørsmål, så viser neste slide svarene."
    },
    {
      id: "svar",
      kind: "results",
      title: "Hvem er i salen?",
      polls: ["k3a", "k2b", "k3c"],
      notes: "Les høyt fordelingen og ikke døm."
    },
    {
      id: "tittel",
      kind: "title",
      title: "Månedens AI-nytt",
      lines: "Det viktigste som har skjedd, plukket ut for dere.",
      note: "Kilder på hver slide.",
      notes: "Nå tar vi det som har skjedd den siste måneden. Jeg har plukket ut det som betyr noe for dere, uansett om dere jobber i bank, regnskap, industri eller det offentlige. Perioden er 1. november–2. desember, men den står ikke på sliden. Rekkefølgen er modellene, Nvidia, børsnoteringen, agentene, ChatGPT, Norge, Tønsberg og Dots til slutt. Riemann, boble-spørsmålet og B6 ligger som reserve etter avslutningen."
    },
    {
      id: "modeller",
      kind: "cards",
      title: "Modellene denne måneden",
      cut: "Kan forkortes",
      cards: [
        { kicker: "Anthropic", title: "Claude Fable 5.2", text: "Opptil 30 % raskere enn 5.1 (ifølge Anthropic) og 20 % billigere (ifølge CNBC). Samme modell som Mythos 5.2, forbeholdt godkjente virksomheter." },
        { kicker: "OpenAI", title: "GPT-6.2 Astra og Sol", text: "Astra til de tyngste jobbene, Sol til hverdagen. Astra-prisen i API er 20 % lavere enn forrige Astra (ifølge OpenAI)." },
        { kicker: "Google", title: "Fire nye Gemini-modeller", text: "Carbon til de tyngste oppgavene, Hydrogen til hverdagen (også i Google Søk), Neon midt imellom, og Decision 1 som tar inntil 1\u00A0000 avkrysninger i ett pass." }
      ],
      take: "Prisen per oppgave faller. Bygg rutinene slik at du kan bytte modell.",
      sources: "Kilder: Anthropic · CNBC · OpenAI · Google",
      notes: "Kutt nr. 6 er å forkorte denne til ett minutt. Tre leverandører. 9. november: Claude Fable 5.2, samme modell som Mythos 5.2. Fable er allment tilgjengelig. Mythos er for godkjente virksomheter. Opptil 30 % raskere enn 5.1 ifølge Anthropic. CNBC skriver 20 % billigere. Prisen er 8 og 40 dollar per million tokens. Den står ikke på sliden. 17. november: GPT-6.2. Astra til de tyngste jobbene, Sol til hverdagen, i ChatGPT Work, Codex og API. Astra er 20 % billigere i API enn forrige Astra, ifølge OpenAI. Google slapp fire modeller, ikke bare Neon. Carbon 10. november til de tyngste oppgavene. Decision 1 den 11., inntil 1 000 avkrysninger i ett pass. Hydrogen den 12., også i Google Søk for alle. Neon den 18., mellom Carbon og Hydrogen. Argon kom før november og er ikke med. Poenget: ikke bygg rutinene rundt én modell. GPT-6.2 Cyber og regelverket lar du Stian ta."
    },
    {
      id: "nvidia",
      kind: "numbers",
      titleBefore: "Nvidia hadde en ",
      joke: "UTRO",
      jokeRest: "(lig)",
      titleAfter: " måned",
      title: "Nvidia hadde en UTRO(lig) måned",
      numbers: [
        { kicker: "Aksjen", prefix: "rundt", figure: "−25 %", unit: "gjennom november" },
        { kicker: "Én dag", figure: "−14 %", unit: "ett fall" },
        { kicker: "Tre dager senere", figure: "+31 %", unit: "ett hopp" }
      ],
      lines: [
        "Midt i uroen kom rekordomsetning på 115,8 milliarder dollar, et toppsjefskifte – og så var han tilbake."
      ],
      take: "Verktøyene dere bruker, hviler på noen få selskaper. Når de svinger, merkes det i pris og tilgang.",
      sources: "Kilder: Yahoo Finance · Nvidia · TECHi · CNBC",
      notes: "Spøken er «utrolig», skrevet UTRO(lig): måneden gikk opp og ned. Den doble betydningen kan du nikke kort til, men ikke gjør personalsaken til poenget, og ikke et aksjetips. Tallene er regnet fra sluttkurser hos Yahoo Finance. 30. oktober 204,64 dollar, 30. november 152,55, minus 25,5 prosent. På sliden: rundt 25 prosent. 20. november minus 14,0 prosent til 125,53, årets laveste slutt ifølge TECHi. 23. november pluss 31,5 prosent til 165,05. 12. november gikk Jensen Huang av. Colette Kress ble midlertidig toppsjef. 17. november: omsetning 115,8 milliarder dollar, opp 103 prosent. Datasenter 107,6 milliarder, opp 110 prosent. Veiledning neste kvartal 130 milliarder pluss minus 3 prosent. Aksjen falt likevel etter tallene. 23. november ble Huang satt inn igjen. Nesten all infrastrukturen salen møter, hviler på Nvidia."
    },
    {
      id: "ant",
      kind: "numbers",
      title: "Anthropic gikk på børs som ANT",
      numbers: [
        { kicker: "Tegningskurs", figure: "83", unit: "dollar" },
        { kicker: "Første dag", figure: "+17 %", unit: "mot tegningskurs" },
        { kicker: "Sluttkurs", figure: "97,17", unit: "dollar, første dag" }
      ],
      lines: [
        "Selskapet bak Claude ble notert på Nasdaq under ticker ANT. Første dag åpnet på 111,50 dollar. Ifølge CNBC den største børsnoteringen noensinne, med utvannet verdi på rundt 1,8 billioner dollar ved stenging første dag. Kursen gikk under tegningskursen to dager, og endte måneden på 106,45 dollar."
      ],
      extra: "Bank of England advarer om at finansieringen av AI-infrastruktur er blitt «stadig mer kompleks, sirkulær og ugjennomsiktig».",
      take: "Claude er ikke lenger bare et verktøy. Det er et børsnotert selskap.",
      sources: "Kilder: Anthropic · Nasdaq · Yahoo Finance · CNBC · Bank of England",
      notes: "Egen slide. Ikke si at aksjen dumpet og ble der. Det var rettelsen mot utkast v2. Priset til 83 dollar 18. november, handel på Nasdaq som ANT fra 19. november. Åpning 111,50. Slutt første dag 97,17, som er pluss 17,1 prosent mot 83. På sliden sier du pluss 17 prosent. CNBC: største børsnoteringen noensinne, utvannet verdi rundt 1,8 billioner dollar ved stenging første dag. Deres tall. Emisjonen med full greenshoe ga ca. 93,5 milliarder dollar brutto, ca. 91,6 til selskapet, pluss ca. 26 milliarder i rettet emisjon. Bare hvis noen spør. Kursen stengte under 83 dollar 24. november (81,91) og 25. november (82,79). Laveste notering 73,85. Måneden endte på 106,45. Kutt nr. 2 er linjen om Bank of England. Mer enn 305 milliarder dollar i hyperscaler-obligasjoner i 2026, og samlet eksponering «litt over 4 billioner dollar». De tallene står ikke på sliden."
    },
    {
      id: "agenter",
      kind: "cards",
      title: "Agentene begynner å handle",
      cut: "Kutt nr. 3",
      cards: [
        { kicker: "ChatGPT Wallet", title: "Agenten betaler uten å se kortnummeret", text: "Du godkjenner hvert kjøp. Bygget med Amex, Chase, Mastercard og Visa. Foreløpig Pro i USA." },
        { kicker: "Black Friday", title: "+36 % over forrige rekord", text: "Ifølge Stripe. Én av tre brukte en agent for første gang. Absolutte tall er ikke oppgitt." }
      ],
      take: "Kunden din kan snart være en agent.",
      sources: "Kilder: OpenAI · Stripe via The Decoder",
      notes: "Kutt nr. 3, hele sliden. 13. november: ChatGPT Wallet. Agenten betaler uten å se kortnummeret, og du godkjenner hvert kjøp, med ansikt eller fingeravtrykk. Bygget med Amex, Chase, Mastercard og Visa. Foreløpig bare Pro i USA. Black Friday, ifølge Stripe via The Decoder: pluss 36 prosent transaksjonsvolum over forrige rekord, og én av tre brukte en agent for første gang. Ingen absolutte tall, så volumet er trolig fortsatt lavt. For betaling: hvordan skiller dere et ekte agentkjøp fra svindel?"
    },
    {
      id: "chatgpt",
      kind: "story",
      title: "Finnes dere i ChatGPT?",
      cut: "Kutt nr. 4",
      bullets: [
        "Bedrifter kan kreve profil, rette informasjon og se hvor ofte de nevnes, også utenfor USA.",
        "OpenAI sier 1,2 milliarder bruker ChatGPT hver uke."
      ],
      take: "Søk opp virksomheten deres i kveld.",
      sources: "Kilder: OpenAI",
      notes: "Kutt nr. 4. 10. november, utvidet 19. november til virksomheter utenfor USA. Be dem ta mobilen og søke opp sin egen virksomhet. 1,2 milliarder i uken er OpenAIs tall. Et tall om at ChatGPT tilsvarer rundt 20 prosent av Googles søkevolum kommer fra OpenAI via The Neuron, og er en sekundærkilde. Det står ikke på sliden."
    },
    {
      id: "norge",
      kind: "cards",
      title: "Norge: bruker mye, måler lite",
      cards: [
        { kicker: "BearingPoint", title: "5 % sier KI er fullt integrert", text: "Globalt er tallet 11 %. 57 % av dem som har tatt det i bruk, melder både høyere inntekter og lavere kostnader. 40 norske toppledere svarte." },
        { kicker: "kode24", title: "31 millioner kroner", text: "Hos fem offentlige aktører. Nav har 4 000 på Copilot. I en pilot sier 70 % at de sparer minst én time i uka (egne anslag). Ingen tall på samlet effekt." },
        { kicker: "Staten", title: "86 % bruker KI i HR", text: "86 % av statlige virksomheter bruker generativ KI i HR. Åtte av ti har startet opplæring." }
      ],
      take: "Vi bruker KI mye. Vi måler det lite.",
      sources: "Kilder: BearingPoint · kode24 · Regjeringen",
      notes: "Si «ifølge kode24» om Nav-tallene, ikke «Nav har», og la ham fra NAV kommentere hvis han vil. BearingPoint 17. november: bare fem prosent sier KI er fullt integrert, mot elleve globalt. 57 prosent av dem som har tatt det i bruk, melder både høyere inntekter og lavere kostnader. 65 prosent anslår at KI har frigjort kapasitet tilsvarende minst 10 prosent av arbeidsstyrken. Det siste står ikke på sliden, men du kan si det. Bare førti norske toppledere svarte, og BearingPoint har laget undersøkelsen selv. kode24 19. november: 31 millioner kroner hos fem offentlige aktører. Nav har 4 000 på Copilot. I en pilot sier 70 prosent minst én time spart i uka. Egne anslag. Ingen samlet effekt. Staten 25. november: 86 prosent bruker generativ KI i HR. Åtte av ti har startet opplæring. Så spør du salen."
    },
    {
      id: "b3",
      kind: "poll",
      poll: "b3",
      eyebrow: "Barometer",
      title: "B3",
      notes: "Ingen QR. Be dem holde aiaften.no/stem åpen. Se på den. Hvis flertallet svarer B eller C, er dere i godt selskap med flere store offentlige etater."
    },
    {
      id: "briller",
      kind: "story",
      title: "KI-briller forbudt i Tønsberg-skolene",
      cut: "Kutt nr. 1",
      bullets: [
        "Tønsberg kommune forbyr, enstemmig og midlertidig, KI-briller i skoler og barnehager.",
        "Gjelder også ansatte og foresatte. Nytt reglement våren 2027."
      ],
      take: "Har dere en regel for briller og opptak i møter?",
      sources: "Kilde: Tønsberg kommune",
      notes: "Kutt nr. 1. Vedtaket er enstemmig, midlertidig, og har trådt i kraft. Det gjelder også andre som er i skolen eller barnehagen. Utvalgsleder sa at barn og unge skal kunne være trygge på at de ikke blir filmet uten å vite om det. Spørsmålet: har dere en regel for briller og opptak i møter og kundesamtaler? Riemann-hypotesen ligger som reserve etter avslutningen, hvis du heller vil ha den."
    },
    {
      id: "dots",
      kind: "story",
      title: "Dots kommer til ChatGPT Plus",
      bullets: [
        "OpenAI tar dots med i ChatGPT Plus (20 dollar i måneden). Før typisk i Pro fra 100 dollar.",
        "Proaktive assistenter med egen datamaskin i skyen, koblet til e-post, kalender og Disk. Viktige handlinger må du godkjenne.",
        "Norge og EØS er med. I Enterprise er de slått på som standard."
      ],
      take: "Spør IT i morgen hva som er slått på hos dere.",
      sources: "Kilder: OpenAI · The Verge",
      notes: "Det nyeste, til slutt. Ikke si «i dag» som en dato på skjermen. Dots er assistenter med egen datamaskin i skyen, koblet til e-post, kalender og Disk. De jobber videre mellom samtalene. Viktige handlinger må godkjennes. Tidligere typisk Pro fra 100 dollar, nå med i Plus til 20 dollar. Norge, resten av EØS, Storbritannia og Sveits er med. I ChatGPT Enterprise er de slått på som standard. De som har Enterprise, kan prøve uten ekstra kostnad til 13. januar. Fakturering fra 14. januar. Utrullingen er gradvis, og det er 18 år pluss, så ikke lov at salen har det i kveld."
    },
    {
      id: "b2",
      kind: "poll",
      poll: "b2",
      eyebrow: "Barometer",
      title: "B2",
      cut: "Kutt nr. 5",
      notes: "Kutt nr. 5. Etter Dots. Ingen QR. Si at de holder siden åpen. Se der. Den dagen vi svarer D, har noe endret seg. Husk fordelingen. Vi tar den opp i panelet."
    },
    {
      id: "slutt",
      kind: "close",
      eyebrow: "Avslutning",
      title: "Måneden i én setning",
      lead: "Assistentene fikk egen datamaskin, ble billigere og lærte å betale. Og et av de største AI-selskapene gikk på børs, mens det andre svingte kraftig.",
      stepsTitle: "Tre ting i morgen",
      steps: [
        "Spør IT hva som er slått på.",
        "Søk opp virksomheten i ChatGPT.",
        "Bestem hvordan dere måler hva KI gir tilbake."
      ],
      closing: "Pause til 19:45. Stian Mundal: AI-året 2026.",
      notes: "Hvis jeg skal samle måneden: assistentene fikk egen datamaskin, ble billigere og lærte å betale. Og Anthropic gikk på børs, mens Nvidia svingte kraftig. Tre ting i morgen: spør IT hva som er slått på, søk opp virksomheten i ChatGPT, og bestem hvordan dere måler hva KI gir tilbake. Pause til 19.45. Stian tar AI-året 2026. Sitt senest 19.43."
    },
    {
      id: "b5",
      kind: "poll",
      poll: "b5",
      eyebrow: "Barometer",
      title: "B5",
      notes: "Ingen QR. Dette brukes i panelet kl. 20.30. Lagre et skjermbilde av B2, B3 og B5. Pause til 19.45."
    },
    {
      id: "riemann",
      kind: "story",
      title: "Et 167 år gammelt matematikkproblem",
      cut: "Reserve",
      bullets: [
        "Anthropic-matematikeren Levent Alpöge sier at han, med hjelp fra Claude, har bevist Riemann-hypotesen (fra 1859, om hvordan primtallene er fordelt).",
        "Beviset er 17 millioner linjer kode i språket Lean. Lean FRO og Mathlib Initiative har sjekket det og har «full tillit» til at det er riktig.",
        "NTNU-professor Kristian Seip sa til NRK: «Jeg tror det er vanskelig å se for seg at en matematisk nyhet har vært større enn dette de siste 150 årene.»"
      ],
      take: "Det som gjorde det troverdig, var at en maskin kunne sjekke det. Gi KI noe den kan sjekkes mot.",
      sources: "Kilder: Lean-fellesskapet · The Guardian · NRK",
      notes: "Reserve. Bytt med Tønsberg hvis du heller vil ha denne, eller kutt begge. Det er kutt nr. 1. 20. november: Levent Alpöge sier at han med hjelp fra Claude har bevist Riemann-hypotesen. Beviset er 17 millioner linjer i Lean. Lean FRO og Mathlib Initiative har full tillit til at det er riktig. Kristian Seip ved NTNU sa til NRK at det er vanskelig å se for seg en større matematisk nyhet de siste 150 årene. Si «sjekket av Lean-miljøene». Bruk 150 år, ikke 200. Poenget er etterprøvbarhet, ikke at en modell sa noe."
    },
    {
      id: "b4",
      kind: "poll",
      poll: "b4",
      eyebrow: "Barometer",
      title: "B4",
      cut: "Valgfri",
      notes: "Bare hvis du tok med linjen om Bank of England. Ikke i tidsbudsjettet. Ingen QR. Hører til pengene, ikke til avslutningen."
    },
    {
      id: "b6",
      kind: "poll",
      poll: "b6",
      eyebrow: "Barometer",
      title: "B6",
      cut: "Reserve",
      notes: "Reserve til panelet kl. 20.30. Ikke del av segmentet 19.15. Ingen QR. Neste slide er bakgrunnen som kan ligge ute mens panelet sitter."
    },
    {
      id: "panel",
      kind: "panel",
      title: "Panelet",
      notes: "La denne ligge mens panelet sitter. Den viser bare logoen og «Hva kommer i 2027?». B6 er reserven rett før, om dere vil spørre salen."
    }

  ];

  var deck = document.getElementById("deck");
  var notesEl = document.getElementById("notes");
  var notesBody = document.getElementById("notes-body");
  var overviewEl = document.getElementById("overview");
  var counter = document.getElementById("counter");
  var statusEl = document.getElementById("poll-status");
  var index = 0;
  var started = false;
  var openTimer = 0;
  var lastActive = null;
  var counts = {};

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function question(id) { return poll.question(id); }

  function slideHtml(slide) {
    if (slide.kind === "title") {
      return '<div class="slide-inner title-block"><h2>' + esc(slide.title) + '</h2><p class="title-date">' + esc(slide.lines) + '</p><p class="title-note">' + esc(slide.note) + '</p></div>';
    }
    if (slide.kind === "cards") {
      var cards = slide.cards.map(function (card) {
        return '<article class="news-card"><p class="card-kicker">' + esc(card.kicker) + '</p><h3>' + esc(card.title) + '</h3><p>' + esc(card.text) + '</p></article>';
      }).join("");
      var cols = slide.cards.length === 2 ? " cols-2" : "";
      return '<div class="slide-inner"><h2>' + esc(slide.title) + '</h2><div class="card-grid' + cols + '">' + cards + '</div><p class="take"><strong>Hva betyr det for deg</strong> ' + esc(slide.take) + '</p><p class="sources">' + esc(slide.sources) + '</p></div>';
    }
    if (slide.kind === "numbers") {
      var nums = slide.numbers.map(function (item) {
        var prefix = item.prefix ? '<span class="approx">' + esc(item.prefix) + '</span>' : "";
        var blurb = item.text ? '<p>' + esc(item.text) + '</p>' : "";
        return '<article class="number-card"><p class="card-kicker">' + esc(item.kicker) + '</p><p class="big-num">' + prefix + esc(item.figure) + '</p><p class="num-unit">' + esc(item.unit) + '</p>' + blurb + '</article>';
      }).join("");
      var wide = slide.numbers.length >= 3 ? " cols-3" : "";
      var title = slide.joke
        ? esc(slide.titleBefore) + '<span class="joke">' + esc(slide.joke) + '</span><span class="joke-rest">' + esc(slide.jokeRest) + '</span>' + esc(slide.titleAfter)
        : esc(slide.title);
      var lines = (slide.lines || []).map(function (line) { return '<p class="story-line">' + esc(line) + '</p>'; }).join("");
      var extra = slide.extra ? '<p class="extra-line">' + esc(slide.extra) + '</p>' : "";
      return '<div class="slide-inner"><h2>' + title + '</h2><div class="number-grid' + wide + '">' + nums + '</div>' + lines + extra + '<p class="take"><strong>Hva betyr det for deg</strong> ' + esc(slide.take) + '</p><p class="sources">' + esc(slide.sources) + '</p></div>';
    }
    if (slide.kind === "quote") {
      return '<div class="slide-inner quote-slide"><p class="eyebrow">Hva betyr det for deg</p><h2>' + esc(slide.line) + '</h2></div>';
    }
    if (slide.kind === "panel") {
      return '<div class="slide-inner panel-card"><img class="logo-wide" src="../ai-aften-cover.svg" alt="AI:Aften Tønsberg" width="1920" height="1080"><h2 class="panel-title">Hva kommer i 2027?</h2></div>';
    }
    if (slide.kind === "meet") {
      var points = slide.bullets.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
      return '<div class="slide-inner meet"><div><h2>' + esc(slide.title) + '</h2><ul class="bullets">' + points + '</ul><p class="subline">' + esc(slide.subline) + '</p></div><div class="qr-card"><canvas class="qr" width="360" height="360" aria-label="QR-kode til undersøkelsen"></canvas><p>aiaften.no/stem</p></div></div>';
    }
    if (slide.kind === "results") {
      var blocks = slide.polls.map(function (pid) {
        var item = question(pid);
        return '<div><h3>' + esc(item.q) + '</h3><div class="bars" data-poll="' + esc(pid) + '"></div></div>';
      }).join("");
      return '<div class="slide-inner"><h2>' + esc(slide.title) + '</h2><div class="result-grid">' + blocks + '</div><p class="hint" data-poll-hint></p></div>';
    }
    if (slide.kind === "poll") {
      var q = question(slide.poll);
      return '<div class="slide-inner poll-plain"><p class="eyebrow">' + esc(slide.eyebrow) + '</p><h2>' + esc(q.q) + '</h2><div class="bars" data-poll="' + esc(slide.poll) + '"></div><p class="hint">Svar på aiaften.no/stem. Hold siden åpen.</p></div>';
    }
    if (slide.kind === "close") {
      var steps = slide.steps.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
      return '<div class="slide-inner"><p class="eyebrow">' + esc(slide.eyebrow) + '</p><h2>' + esc(slide.title) + '</h2><p class="take"><strong>' + esc(slide.lead) + '</strong></p><p class="eyebrow" style="margin-top:2vh">' + esc(slide.stepsTitle) + '</p><ol class="steps">' + steps + '</ol><p class="closing-line">' + esc(slide.closing) + '</p></div>';
    }
    var items = slide.bullets.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
    var eye = slide.eyebrow ? '<p class="eyebrow">' + esc(slide.eyebrow) + '</p>' : "";
    return '<div class="slide-inner">' + eye + '<h2>' + esc(slide.title) + '</h2><ul class="bullets">' + items + '</ul><p class="take"><strong>Hva betyr det for deg</strong> ' + esc(slide.take) + '</p><p class="sources">' + esc(slide.sources) + '</p></div>';
  }

  SLIDES.forEach(function (slide) {
    var section = document.createElement("section");
    section.className = "slide" + (slide.kind === "panel" ? " slide-panel" : "");
    section.id = "slide-" + slide.id;
    section.dataset.kind = slide.kind;
    if (slide.poll) section.dataset.poll = slide.poll;
    section.innerHTML = slideHtml(slide);
    deck.appendChild(section);
  });

  var overviewList = document.createElement("ol");
  SLIDES.forEach(function (slide, i) {
    var li = document.createElement("li");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.index = String(i);
    var label = slide.kind === "poll" ? question(slide.poll).q : slide.title;
    btn.textContent = String(i + 1) + ". " + label;
    if (slide.cut) {
      var tag = document.createElement("span");
      tag.className = "cut-tag";
      tag.textContent = slide.cut;
      btn.appendChild(tag);
    }
    btn.addEventListener("click", function () {
      show(i);
      overviewEl.hidden = true;
    });
    li.appendChild(btn);
    overviewList.appendChild(li);
  });
  overviewEl.appendChild(overviewList);

  function paintQr() {
    var slide = document.querySelector(".slide.is-on");
    var canvas = slide && slide.querySelector("canvas.qr");
    if (!canvas) return;
    var id = slide.getAttribute("data-poll");
    var epoch = poll.getState().resetAt || 0;
    var url = "https://aiaften.no/stem";
    if (id) url += "?q=" + id;
    if (epoch) url += (id ? "&" : "?") + "r=" + epoch;
    if (canvas.getAttribute("data-url") === url) return;
    canvas.setAttribute("data-url", url);
    poll.paintQr(canvas, url, 480);
  }

  function renderBars(pid) {
    var host = document.querySelector('.slide.is-on .bars[data-poll="' + pid + '"]');
    if (!host) return;
    var q = question(pid);
    var bag = counts[pid] || {};
    var sum = 0;
    q.options.forEach(function (op) { sum += bag[op.id] || 0; });
    var best = 0;
    q.options.forEach(function (op) { if ((bag[op.id] || 0) > best) best = bag[op.id] || 0; });
    host.innerHTML = q.options.map(function (op) {
      var n = bag[op.id] || 0;
      var pct = sum ? Math.round(n / sum * 100) : 0;
      var lead = best > 0 && n === best ? " is-lead" : "";
      return '<div class="bar-row' + lead + '"><span>' + esc(op.id) + ". " + esc(op.label) + '</span><span class="num">' + n + " · " + pct + " %</span><div class=\"track\"><div class=\"fill\" style=\"width:" + pct + "%\"></div></div></div>";
    }).join("");
  }

  function statusText(state) {
    if (!poll.canControl && !poll.demo) return "Denne skjermen viser tallene, men åpner ikke spørsmålet. Bruk presentatørlenken med nøkkel.";
    if (state.mode === "demo") return "Demomodus. Stemmer deles bare mellom faner på denne maskinen.";
    if (state.mode === "offline") return "Ingen kontakt med tellingen. Prøver igjen.";
    if (state.mode === "connecting") return "Kobler til telling…";
    return "Anonymt. Én stemme per telefon.";
  }

  function syncActive(slide) {
    clearTimeout(openTimer);
    if (!poll.canControl) return;
    var id = slide && slide.poll ? slide.poll : "";
    if (!id) {
      if (lastActive !== "") poll.setActive("");
      lastActive = "";
      return;
    }
    openTimer = setTimeout(function () {
      if (lastActive !== id) poll.setActive(id);
      lastActive = id;
    }, 400);
  }

  function fit(slide) {
    var inner = slide.querySelector(".slide-inner");
    if (!inner || slide.dataset.kind === "panel") {
      if (inner) inner.style.transform = "none";
      return;
    }
    inner.style.transform = "none";
    var avail = slide.clientHeight - 24;
    var need = inner.offsetHeight;
    if (need > avail && avail > 80) {
      var scale = Math.max(0.74, avail / need);
      inner.style.transformOrigin = "top center";
      inner.style.transform = "scale(" + scale + ")";
    }
  }

  function show(n) {
    index = Math.max(0, Math.min(SLIDES.length - 1, n));
    var current = SLIDES[index];
    document.body.classList.toggle("is-ambient", current.kind === "panel");
    document.body.classList.toggle("has-corner", current.kind !== "panel");
    Array.prototype.forEach.call(deck.children, function (el, i) {
      el.classList.toggle("is-on", i === index);
    });
    counter.textContent = String(index + 1).padStart(2, "0") + " / " + String(SLIDES.length).padStart(2, "0");
    if (started) history.replaceState(null, "", "#" + String(index + 1));
    paintQr();
    if (current.kind === "results") current.polls.forEach(renderBars);
    else if (current.poll) renderBars(current.poll);
    var hint = document.querySelector(".slide.is-on [data-poll-hint]");
    if (hint) hint.textContent = statusText(poll.getState());
    syncActive(current);
    fit(deck.children[index]);
    skySet(current.kind === "panel" || !started);
    if (!notesEl.hidden) fillNotes();
    Array.prototype.forEach.call(overviewEl.querySelectorAll("button"), function (btn) {
      btn.classList.toggle("is-on", Number(btn.dataset.index) === index);
    });
  }

  function fillNotes() {
    var slide = SLIDES[index];
    notesBody.textContent = slide.notes || "";
  }

  function startAt(n) {
    if (!started) {
      started = true;
      document.body.classList.add("is-deck");
      var root = document.documentElement;
      if (root.requestFullscreen) root.requestFullscreen().catch(function () {});
    }
    show(n);
  }

  function toArrival() {
    started = false;
    clearTimeout(openTimer);
    document.body.classList.remove("is-deck", "has-corner");
    document.body.classList.add("is-ambient");
    history.replaceState(null, "", location.pathname + location.search);
    if (poll.canControl && lastActive !== "") poll.setActive("");
    lastActive = "";
    skySet(true);
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
  }

  document.getElementById("hit-next").addEventListener("click", function () { if (started) show(index + 1); });
  document.getElementById("hit-prev").addEventListener("click", function () { if (started) show(index - 1); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "n" || e.key === "N") {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      if (!started) return;
      notesEl.hidden = !notesEl.hidden;
      if (!notesEl.hidden) fillNotes();
      return;
    }
    if (e.key === "o" || e.key === "O") {
      if (!started || e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      overviewEl.hidden = !overviewEl.hidden;
      return;
    }
    if ((e.key === "r" || e.key === "R") && started && poll.canControl) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      if (window.confirm("Nullstille alle stemmer?")) {
        Promise.resolve(poll.reset()).then(function () {
          lastActive = null;
          syncActive(SLIDES[index]);
        });
      }
      return;
    }
    if (e.key === "f" || e.key === "F") {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
      return;
    }
    if (!started) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        startAt(0);
      }
      return;
    }
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      show(index + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      show(index - 1);
    } else if (e.key === "Home") {
      show(0);
    } else if (e.key === "End") {
      show(SLIDES.length - 1);
    } else if (e.key === "Escape") {
      if (document.fullscreenElement) return;
      notesEl.hidden = true;
      overviewEl.hidden = true;
      toArrival();
    }
  });

  document.getElementById("notes-reset").addEventListener("click", function () {
    if (!poll.canControl) return;
    if (window.confirm("Nullstille alle stemmer?")) {
      Promise.resolve(poll.reset()).then(function () {
        lastActive = null;
        syncActive(SLIDES[index]);
      });
    }
  });
  if (!poll.canControl) document.getElementById("notes-reset").hidden = true;

  poll.subscribe(function (state) {
    counts = state.counts || {};
    var current = SLIDES[index];
    if (started && current && (current.poll || current.kind === "results")) {
      if (current.kind === "results") current.polls.forEach(renderBars);
      else renderBars(current.poll);
      paintQr();
      var hint = document.querySelector(".slide.is-on [data-poll-hint]");
      if (hint) hint.textContent = statusText(state);
    }
  });

  window.addEventListener("resize", function () {
    if (!started) return;
    fit(deck.children[index]);
    paintQr();
  });

  var canvas = document.getElementById("sky");
  var ctx = canvas.getContext("2d");
  var dots = [];
  var w = 0;
  var h = 0;
  var raf = 0;
  var skyOn = false;

  function resizeSky() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    var count = Math.round(Math.min(90, Math.max(36, w * h / 18000)));
    dots = [];
    for (var i = 0; i < count; i++) {
      dots.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22
      });
    }
  }

  function frame(now) {
    var pulse = REDUCED ? 0.5 : (0.5 + 0.5 * Math.sin((now || 0) / 1400));
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(176,141,87," + (0.045 + pulse * 0.04) + ")";
    ctx.lineWidth = 1;
    var gap = 72;
    ctx.beginPath();
    for (var x = gap / 2; x < w; x += gap) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
    for (var y = gap / 2; y < h; y += gap) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
    ctx.stroke();
    var i, j, a, b, dx, dy, dist;
    for (i = 0; i < dots.length; i++) {
      a = dots[i];
      if (!REDUCED) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;
      }
    }
    for (i = 0; i < dots.length; i++) {
      for (j = i + 1; j < dots.length; j++) {
        a = dots[i];
        b = dots[j];
        dx = a.x - b.x;
        dy = a.y - b.y;
        dist = Math.hypot(dx, dy);
        if (dist < 140) {
          ctx.strokeStyle = "rgba(228,210,168," + (1 - dist / 140) * 0.28 + ")";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    ctx.fillStyle = "rgba(228,210,168,.85)";
    for (i = 0; i < dots.length; i++) {
      ctx.beginPath();
      ctx.arc(dots[i].x, dots[i].y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    if (skyOn && !REDUCED) raf = requestAnimationFrame(frame);
  }

  function skySet(on) {
    skyOn = !!on;
    cancelAnimationFrame(raf);
    if (!skyOn) return;
    resizeSky();
    if (!dots.length) seed();
    if (REDUCED) frame(0);
    else raf = requestAnimationFrame(frame);
  }

  window.addEventListener("resize", function () {
    if (!skyOn) return;
    resizeSky();
    seed();
  });

  var hash = location.hash.replace("#", "");
  var fromHash = parseInt(hash, 10);
  if (!isNaN(fromHash) && fromHash >= 1 && fromHash <= SLIDES.length) startAt(fromHash - 1);
  else {
    document.body.classList.add("is-ambient");
    skySet(true);
    if (poll.canControl) poll.setActive("");
  }
})();
