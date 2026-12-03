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
      id: "tok-over",
      kind: "story",
      opener: true,
      title: "Månedens AI-nytt: modellene tok over",
      bullets: [
        "Nye modeller fra Google, Anthropic og OpenAI, og en gratis gigantmodell fra Amazon.",
        "Tre spørsmål i kveld: Hva kan de nye? Hva koster de? Hvordan velger du riktig?"
      ],
      notes: "Åpner resten av segmentet. Tre spørsmål: hva de kan, hva de koster, og hvordan du velger."
    },
    {
      id: "markedet",
      kind: "story",
      titleBefore: "Markedet: en ",
      joke: "UTRO",
      jokeRest: "(lig)",
      titleAfter: " måned",
      title: "Markedet: en UTRO(lig) måned",
      bullets: [
        "Anthropic, selskapet bak Claude, gikk på børs som ANT: 83 dollar per aksje, +17 % første dag.",
        "Største børsnotering noensinne ifølge CNBC: verdsatt til rundt 1\u00A0800 milliarder dollar etter første dag.",
        "Nvidia: rekordomsetning, toppsjefen gikk og kom tilbake, og aksjen falt 25 % på en måned. Største dagsfall 14 %, største hopp 31 %.",
        "Omsetningen i kvartalet: 115,8 milliarder dollar, dobbelt så mye som året før (+103 %)."
      ],
      sources: "Kilde: anthropic.com · Nasdaq · CNBC · Yahoo Finance · investor.nvidia.com",
      viz: {
        kind: "line",
        title: "NVDA, sluttkurs i november",
        values: [202.06, 206.69, 200.13, 181.6, 186.64, 178.67, 168.89, 173.73, 166.19, 162.85, 156.14, 155.46, 150.96, 145.98, 125.53, 165.05, 155.38, 149.3, 150.49, 152.55],
        labels: { 0: "202,06", 14: "125,53", 19: "152,55" }
      },
      notes: "1 800 milliarder er CNBCs anslag for utvannet markedsverdi, ikke regnet av oss. CNBC 19. november. Nvidia-kvartalet er deres eget resultat 17. november: 115,8 milliarder dollar, +103 %. Linjen er daglige sluttkurser for NVDA i november 2026 fra Yahoo Finance (query1.finance.yahoo.com, hentet 2. desember 2026, dollar). Første november-slutt 202,06 den 2. november, laveste 125,53 den 20. november, siste 152,55 den 30. november. Sluttkursen 30. oktober, 204,64, er ikke med."
    },
    {
      id: "tidslinje",
      kind: "timeline",
      title: "Modellstorm: 8 nye språkmodeller på 10 dager",
      days: [
        { label: "Dag 1", items: [
          { vendor: "anthropic", name: "Claude Fable 5.2" },
          { vendor: "anthropic", name: "Claude Mythos 5.2", tag: "kun for godkjente" }
        ] },
        { label: "Dag 2", items: [{ vendor: "google", name: "Gemini 4 Carbon" }] },
        { label: "Dag 3", items: [{ vendor: "google", name: "Gemini Decision 1" }] },
        { label: "Dag 4", items: [{ vendor: "google", name: "Gemini 4 Hydrogen" }] },
        { label: "Dag 5", items: [] },
        { label: "Dag 6", items: [] },
        { label: "Dag 7", items: [] },
        { label: "Dag 8", items: [] },
        { label: "Dag 9", items: [
          { vendor: "openai", name: "GPT-6.2 Astra" },
          { vendor: "openai", name: "GPT-6.2 Sol" }
        ] },
        { label: "Dag 10", items: [{ vendor: "google", name: "Gemini 4 Neon" }] }
      ],
      under: "Hele måneden: rundt 15 nye modeller fra de tre, når bilde-, tale- og videomodeller regnes med.",
      bullets: [
        "Gemini Decision 1 skriver ikke tekst. Den svarer på opptil 1\u00A0000 ja/nei-spørsmål om ett dokument i ett kall, på et kvart sekund.",
        "Hydrogen gikk rett inn i Google Søk for alle brukere."
      ],
      sources: "Kilde: blog.google · anthropic.com · openai.com",
      notes: "Decision 1: opptil 1 000 spørsmål på 150–250 millisekunder, Google 11. november. Hydrogen i Søk for alle, Google 12. november."
    },
    {
      id: "carbon-fable",
      kind: "story",
      title: "Fable, Carbon og Astra: lik pris, ulik regning",
      bullets: [
        "Fable 5.2 er smartest: 65 mot 62 for GPT-6.2 Astra og 60 for Gemini 4 Carbon.",
        "Fable og Astra har samme tokenpris (8 / 40 dollar), men Astra bruker 5,5 ganger færre tokens og koster 2,07 mot 9,08 dollar per oppgave.",
        "Carbon har halv tokenpris, men er bare 15 % billigere enn Fable per oppgave, fordi den bruker flest tokens.",
        "Astra skriver tregest, men blir ferdig først: 7,7 minutter mot 15,2 for Fable og 35,5 for Carbon."
      ],
      sources: "Kilde: artificialanalysis.ai (nivå high for alle tre i kostnad, tokens, fart og tid)",
      viz: {
        kind: "aa",
        legend: true,
        source: "Kilde: artificialanalysis.ai, hentet 2.12",
        blocks: [
          {
            type: "trios",
            title: "Intelligens, høyeste nivå",
            caption: "Høyeste nivå hver modell er testet på. Carbon bare til high.",
            rows: [
              { metric: "Indeks", items: [
                { name: "Fable", value: 65, label: "65", tone: "anthropic" },
                { name: "Astra", value: 62, label: "62", tone: "openai" },
                { name: "Carbon", value: 60, label: "60", tone: "google" }
              ] }
            ]
          },
          {
            type: "trios",
            title: "Samme innstilling (high)",
            rows: [
              { metric: "Indeks", items: [
                { name: "Fable", value: 61.9, label: "61,9", tone: "anthropic" },
                { name: "Astra", value: 60.3, label: "60,3", tone: "openai" },
                { name: "Carbon", value: 60.1, label: "60,1", tone: "google" }
              ] },
              { metric: "Kostnad $", items: [
                { name: "Fable", value: 9.08, label: "9,08", tone: "anthropic" },
                { name: "Astra", value: 2.07, label: "2,07", tone: "openai" },
                { name: "Carbon", value: 7.76, label: "7,76", tone: "google" }
              ] },
              { metric: "Tokens", items: [
                { name: "Fable", value: 97841, label: "97 841", tone: "anthropic" },
                { name: "Astra", value: 17828, label: "17 828", tone: "openai" },
                { name: "Carbon", value: 122768, label: "122 768", tone: "google" }
              ] },
              { metric: "Fart /s", items: [
                { name: "Fable", value: 107.6, label: "107,6", tone: "anthropic" },
                { name: "Astra", value: 38.6, label: "38,6", tone: "openai" },
                { name: "Carbon", value: 57.6, label: "57,6", tone: "google" }
              ] },
              { metric: "Tid, min", items: [
                { name: "Fable", value: 15.2, label: "15,2", tone: "anthropic" },
                { name: "Astra", value: 7.7, label: "7,7", tone: "openai" },
                { name: "Carbon", value: 35.5, label: "35,5", tone: "google" }
              ] }
            ]
          },
          {
            type: "trios",
            title: "Intelligens per dollar",
            caption: "Poeng per dollar, regnet ut fra AA. Samme farge, bare verdier.",
            neutral: true,
            rows: [
              { metric: "High", items: [
                { name: "Fable", value: 6.8, label: "6,8" },
                { name: "Astra", value: 29.1, label: "29,1" },
                { name: "Carbon", value: 7.7, label: "7,7" }
              ] }
            ]
          }
        ]
      },
      notes: "Hentet 2.12. Graf 1 er høyeste nivå: Fable max 64,8 (vist 65) og Astra max 62,2 (vist 62) fra https://artificialanalysis.ai/models/comparisons/claude-fable-5-2-vs-gpt-6-2-astra. Carbon high 60,1 (vist 60), Carbons høyeste nivå, fra https://artificialanalysis.ai/models/comparisons/claude-fable-5-2-vs-gemini-4-carbon. Graf 2 er high for alle tre: indeks 61,9 / 60,3 / 60,1, kostnad 9,08 / 2,07 / 7,76 dollar, tokens 97 841 / 17 828 / 122 768, fart 107,6 / 38,6 / 57,6, tid 15,2 / 7,7 / 35,5 minutter. Intelligens per dollar er indeks på high delt på kostnad på high: 61,9/9,08 = 6,8, 60,3/2,07 = 29,1, 60,1/7,76 = 7,7. Samme farge, ingen vinner. Fart og tid er snitt siste 5 dager. Fable er kjørt med Anthropics default fallback. Kostnad er listepris med AAs caching, ikke en faktura."
    },
    {
      id: "video",
      kind: "video",
      title: "Se forskjellen: samme prompt, to modeller",
      src: "../assets/media/teddyaisi-astra-vs-neon-barokkbibliotek.mp4",
      lines: [
        "Én beskrivelse, ren kode, ingen 3D-program. Øverst GPT-6.2 Astra, nederst Gemini 4 Neon.",
        "Astra: 1 t 5 min og 9,44 dollar. Neon: 1 t 19 min og 10,85 dollar (forfatterens egne tall).",
        "Prompten: en 20 sekunders vandring gjennom et barokkbibliotek, skrevet i Three.js. Det er vanlig nettside-kode.",
        "OpenAI fremhever selv 3D og spill som noe GPT-6.2 Astra har blitt bedre på."
      ],
      sources: "Video: @teddyaisi på X",
      notes: "Tid og kostnad i videoen er forfatterens egne tall. Prompten står i posten 22. november. At Astra er blitt bedre på 3D og spill, er OpenAIs egen omtale 17. november."
    },
    {
      id: "openrouter",
      kind: "chart",
      title: "For første gang i år: mer penger til Google enn til Claude",
      image: "../assets/openrouter-google-claude.png",
      alt: "OpenRouter-graf over andel av pengene til Google og Anthropic",
      bullets: [
        "På OpenRouter gikk 51,5 % av pengene til Google mot 48,5 % til Anthropic.",
        "Grafen klatrer for hver Gemini-lansering. Neon var den som tippet den.",
        "I oktober lå Google på 20–33 %. Uka før hadde Google også passert OpenAI i forbruk.",
        "Men det var én dag, i en amerikansk helligdagshelg. Målt i tokens er Claude Opus fortsatt mest brukt av toppmodellene."
      ],
      sources: "Kilde: OpenRouter (x.com/OpenRouterAI) · openrouter.ai/rankings",
      notes: "OpenRouter måler penger, ikke tokens. Det er første gang i år, og bare én kanal. 20–33 % i oktober er lest av grafen. At Google passerte OpenAI uka før, er OpenRouters egen melding 23. november."
    },
    {
      id: "ergo",
      kind: "story",
      title: "Amazon Ergo: en gratis gigant",
      bullets: [
        "1,1 billioner parametere, men bruker bare 55 milliarder om gangen. Det gjør den rask og billig å kjøre.",
        "Gratis å laste ned og bruke kommersielt under Amazons egen lisens. Kan kjøres på egne maskiner, så dataene ikke forlater huset.",
        "På kode slår den fjorårets toppmodeller, men ligger bak dagens (Amazons egne tester).",
        "Leies den hos Amazon, koster den 1/3 dollar per million tokens: en åttendedel av Fable 5.2 på input.",
        "Leser 1 million tokens om gangen, og virker rett inn i kodeverktøy som Claude Code og Codex."
      ],
      sources: "Kilde: aboutamazon.com · VentureBeat",
      notes: "Kodetestene er Amazons egne. «En åttendedel» er regnet her: 1 dollar mot 8 dollar per million input-tokens. Pris, kontekst og kodeverktøy er fra Amazon 1. desember."
    },
    {
      id: "opus-hydrogen",
      kind: "story",
      title: "Opus, Neon og Sol: smartest, best balanse, billigst",
      bullets: [
        "På beste nivå er Gemini 4 Neon smartest: 62 mot 59 for Claude Opus 5.5 og 57 for GPT-6.2 Sol.",
        "På samme innstilling (high) scorer Neon 60 til 3,74 dollar per oppgave. Opus scorer 52 til nesten samme pris.",
        "GPT-6.2 Sol koster 0,56 dollar per oppgave, en sjettedel av Opus, og scorer likevel høyere enn Opus på high.",
        "Opus skriver raskest (104 tokens/s), men Sol blir ferdig først fordi den bruker tre ganger færre tokens."
      ],
      sources: "Kilde: artificialanalysis.ai (nivå high for alle tre i kostnad, tokens, fart og tid)",
      viz: {
        kind: "aa",
        legend: true,
        source: "Kilde: artificialanalysis.ai, hentet 2.12",
        blocks: [
          {
            type: "trios",
            title: "Intelligens, høyeste nivå",
            rows: [
              { metric: "Indeks", items: [
                { name: "Neon", value: 62, label: "62", tone: "google" },
                { name: "Opus", value: 59, label: "59", tone: "anthropic" },
                { name: "Sol", value: 57, label: "57", tone: "openai" }
              ] }
            ]
          },
          {
            type: "trios",
            title: "Samme innstilling (high)",
            rows: [
              { metric: "Indeks", items: [
                { name: "Opus", value: 51.8, label: "51,8", tone: "anthropic" },
                { name: "Neon", value: 59.8, label: "59,8", tone: "google" },
                { name: "Sol", value: 54.8, label: "54,8", tone: "openai" }
              ] },
              { metric: "Kostnad $", items: [
                { name: "Opus", value: 3.46, label: "3,46", tone: "anthropic" },
                { name: "Neon", value: 3.74, label: "3,74", tone: "google" },
                { name: "Sol", value: 0.56, label: "0,56", tone: "openai" }
              ] },
              { metric: "Tokens", items: [
                { name: "Opus", value: 60071, label: "60 071", tone: "anthropic" },
                { name: "Neon", value: 90188, label: "90 188", tone: "google" },
                { name: "Sol", value: 20160, label: "20 160", tone: "openai" }
              ] },
              { metric: "Fart /s", items: [
                { name: "Opus", value: 103.9, label: "103,9", tone: "anthropic" },
                { name: "Neon", value: 95.2, label: "95,2", tone: "google" },
                { name: "Sol", value: 59.4, label: "59,4", tone: "openai" }
              ] },
              { metric: "Tid, min", items: [
                { name: "Opus", value: 9.6, label: "9,6", tone: "anthropic" },
                { name: "Neon", value: 15.8, label: "15,8", tone: "google" },
                { name: "Sol", value: 5.7, label: "5,7", tone: "openai" }
              ] }
            ]
          },
          {
            type: "trios",
            title: "Intelligens per dollar",
            caption: "Poeng per dollar, regnet ut fra AA. Samme farge, bare verdier.",
            neutral: true,
            rows: [
              { metric: "High", items: [
                { name: "Opus", value: 15.0, label: "15,0" },
                { name: "Neon", value: 16.0, label: "16,0" },
                { name: "Sol", value: 97.9, label: "97,9" }
              ] }
            ]
          }
        ]
      },
      notes: "Hentet 2.12 kl. 22:15. Neon xhigh 61,6 (vist 62) og Opus max 59,1 (vist 59) fra https://artificialanalysis.ai/models/comparisons/claude-opus-5-5-vs-gemini-4-neon. Sol max 57,3 (vist 57) fra https://artificialanalysis.ai/models/comparisons/gemini-4-neon-vs-gpt-6-2-sol. Graf 2 er high for alle: indeks 51,8 / 59,8 / 54,8, kostnad 3,46 / 3,74 / 0,56 dollar, tokens 60 071 / 90 188 / 20 160, fart 103,9 / 95,2 / 59,4, tid 9,6 / 15,8 / 5,7 minutter. Punktet sier 60 for Neon på high, det er 59,8 avrundet, og 52 for Opus, det er 51,8 avrundet, og 104 tokens/s er 103,9. Intelligens per dollar er indeks på high delt på kostnad på high: 51,8/3,46 = 15,0, 59,8/3,74 = 16,0, 54,8/0,56 = 97,9. Samme farge, ingen vinner. Fart og tid er snitt siste 5 dager. Opus er kjørt med Anthropics default fallback. Kostnad er listepris med AAs caching, ikke en faktura."
    },
    {
      id: "oppgave",
      kind: "story",
      title: "Hva koster én oppgave?",
      bullets: [
        "Artificial Analysis kjører de samme testoppgavene på alle modeller: koding, analyse, kunnskapsarbeid.",
        "Toppmodellen Claude Fable 5.2: 26,54 dollar per oppgave. Mellomklassen Sonnet 5.5: 10,02 dollar. Minste Haiku 5.5: 0,41 dollar.",
        "Rundt 65 ganger forskjell, men toppmodellen scorer også 65 mot 37.",
        "Tenking koster: modellenes «tenketokens» faktureres som output, den dyreste delen.",
        "Prisfallet er størst nederst: Claude Haiku 5.5 koster en tidel av forgjengeren."
      ],
      sources: "Kilde: artificialanalysis.ai · ai.google.dev · platform.claude.com",
      viz: {
        kind: "hlog",
        title: "Samme testoppgaver, tre klasser",
        note: "Logaritmisk skala. Dollar per oppgave, indeks ved siden av.",
        source: "Kilde: artificialanalysis.ai, hentet 2.12",
        rows: [
          { name: "Fable 5.2", value: 26.54, label: "26,54 $", score: "65" },
          { name: "Sonnet 5.5", value: 10.02, label: "10,02 $", score: "55" },
          { name: "Haiku 5.5", value: 0.41, label: "0,41 $", score: "37", win: true }
        ]
      },
      notes: "Hentet 2.12. Fable 26,54 dollar og indeks 64,8 (vist 65) fra https://artificialanalysis.ai/models/comparisons/claude-fable-5-2-vs-gemini-4-carbon. Sonnet 10,02 dollar og indeks 54,7 (vist 55), Haiku 0,41 dollar og indeks 36,5 (vist 37), fra https://artificialanalysis.ai/models/comparisons/claude-haiku-5-5-vs-claude-sonnet-5-5. Alle på max. AA-oppgavene er tunge agentoppgaver, så beløpene er høyere enn for en vanlig e-post eller et sammendrag. Si det muntlig. Kostnad er listepris med AAs caching, ikke en faktura. Fart og tid er snitt siste 5 dager. Kjørt med Anthropics default fallback."
    },
    {
      id: "norge",
      kind: "story",
      title: "Norge og din hverdag",
      bullets: [
        "Bare 5 % av norske virksomheter sier AI er fullt tatt i bruk (BearingPoint, 40 toppledere).",
        "Globalt er tallet 11 %, og 57 % av dem som har tatt AI i bruk, melder både høyere inntekter og lavere kostnader.",
        "Fem offentlige aktører har brukt 31 millioner kroner på AI, men ingen vet nøyaktig effekt. Nav har 4 000 brukere på Copilot.",
        "Regjeringen innfører en lisensordning for nye datasentre, for å styre kraftbruken."
      ],
      sources: "Kilde: BearingPoint · kode24 · regjeringen.no",
      notes: "Si «ifølge kode24» om Nav-tallet."
    },
    {
      id: "agenter",
      kind: "table",
      title: "Agentene som gjør jobben, ikke bare svarer",
      columns: ["Agent", "Fra", "Hva den gjør", "I Norge"],
      rows: [
        { cells: ["Dots", "OpenAI (ChatGPT Plus)", "Følger med på e-post, regninger og avtaler, spør før den handler"], here: true },
        { cells: ["Grok Bot", "SpaceXAI", "AI-kolleger med egen datamaskin i skyen som logger inn i verktøyene dine. Cursor velger modellen for hver jobb"], here: true },
        { cells: ["Tasks i Gemini", "Google", "Bytt fra Chat til Task, så gjør Gemini jobben i bakgrunnen. I USA ringer den også bedrifter og betaler"], here: false },
        { cells: ["Claude Duet", "Anthropic", "Egen app der Claude jobber i appene dine og spør før den sender, betaler eller sletter"], here: false },
        { cells: ["Muse", "Meta", "Personlig agent i egen app og WhatsApp. Booker, fyller ut skjemaer, forhandler"], here: false }
      ],
      line: "Agentene finnes, men flere av dem er ikke slått på for norske brukere ennå.",
      sources: "Kilde: openai.com · grok.com · blog.google · claude.com · about.fb.com",
      notes: "Bare Dots og Grok Bot er på i Norge nå. Tasks, Duet og Muse finnes, men er ikke slått på for norske brukere ennå."
    },
    {
      id: "tre-ting",
      kind: "close",
      title: "Tre ting du tar med deg",
      steps: [
        "Velg modell etter oppgave. Mellomklassen holder for det meste.",
        "Test én ekte arbeidsoppgave på to modeller i morgen og sammenlign.",
        "Vit hvor dataene deres går, og om åpne modeller er et alternativ."
      ],
      notes: "Les de tre punktene."
    },
    {
      id: "panel",
      kind: "panel",
      title: "Panelet",
      notes: "La denne ligge mens panelet sitter. Den viser bare logoen og «Hva kommer i 2027?»."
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
  var params = new URLSearchParams(location.search);
  var quiet = params.get("visning") === "lerret";
  var presenterView = params.get("visning") === "presentator" && poll.canControl;
  if (!presenterView) document.documentElement.classList.remove("is-presenter");
  var applyingRemote = false;
  var tabId = Math.random().toString(36).slice(2, 10);
  var lastShowAt = 0;
  var adoptedPeer = false;
  var showChannel = null;
  var SHOW_KEY = "aiaften-nytt-show";
  var timerZero = Date.now();
  var presenterWin = null;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function question(id) { return poll.question(id); }

  function titleHtml(slide) {
    if (!slide.joke) return esc(slide.title);
    return esc(slide.titleBefore) + '<span class="joke">' + esc(slide.joke) + '</span><span class="joke-rest">' + esc(slide.jokeRest) + '</span>' + esc(slide.titleAfter);
  }

  function foot(slide) {
    var take = slide.take ? '<p class="take"><strong>Lærdom</strong> ' + esc(slide.take) + '</p>' : "";
    var src = slide.sources ? '<p class="sources">' + esc(slide.sources) + '</p>' : "";
    return take + src;
  }

  function barGroup(group) {
    var rows = group.rows;
    var w = 400;
    var h = 164;
    var n = rows.length;
    var gap = 28;
    var barW = Math.min(108, (w - 24 - gap * (n - 1)) / n);
    var top = 28;
    var base = 124;
    var plotH = base - top;
    var max = Math.max.apply(null, rows.map(function (row) { return row.value; }));
    var logMin = 0.8;
    function heightOf(value) {
      if (!group.log) return plotH * (value / max);
      var t = (Math.log(value) - Math.log(logMin)) / (Math.log(max) - Math.log(logMin));
      return Math.max(8, plotH * t);
    }
    var total = n * barW + (n - 1) * gap;
    var x0 = (w - total) / 2;
    var bars = rows.map(function (row, i) {
      var bh = heightOf(row.value);
      var x = x0 + i * (barW + gap);
      var y = base - bh;
      var fill = row.win ? "#c6a15a" : "#f4efe6";
      return '<g>' +
        '<rect class="bar-grow" style="animation-delay:' + (0.08 + i * 0.1) + 's" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="6" fill="' + fill + '"></rect>' +
        '<text class="bar-value" x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 8).toFixed(1) + '" text-anchor="middle">' + esc(row.label) + '</text>' +
        '<text class="bar-name" x="' + (x + barW / 2).toFixed(1) + '" y="' + (base + 28) + '" text-anchor="middle">' + esc(row.name) + '</text>' +
        '</g>';
    }).join("");
    return '<svg class="mini-chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(group.title) + '">' + bars + '</svg>';
  }

  function lineChart(viz) {
    var vals = viz.values;
    var w = 460;
    var h = 188;
    var left = 58;
    var right = 64;
    var top = 36;
    var base = 150;
    var min = Math.min.apply(null, vals);
    var max = Math.max.apply(null, vals);
    var pad = (max - min) * 0.16;
    var y0 = min - pad;
    var y1 = max + pad;
    var innerW = w - left - right;
    var innerH = base - top;
    var pts = vals.map(function (value, i) {
      var x = left + innerW * (vals.length === 1 ? 0.5 : i / (vals.length - 1));
      var y = top + innerH * (1 - (value - y0) / (y1 - y0));
      return { x: x, y: y, value: value };
    });
    var poly = pts.map(function (p) { return p.x.toFixed(1) + "," + p.y.toFixed(1); }).join(" ");
    var minI = 0;
    vals.forEach(function (value, i) { if (value < vals[minI]) minI = i; });
    var lastI = vals.length - 1;
    var total = 0;
    var toMin = 0;
    for (var s = 1; s < pts.length; s++) {
      var dx = pts[s].x - pts[s - 1].x;
      var dySeg = pts[s].y - pts[s - 1].y;
      var len = Math.sqrt(dx * dx + dySeg * dySeg);
      total += len;
      if (s <= minI) toMin += len;
    }
    var minAt = total ? (toMin / total) * 50 : 37;
    var minIn = Math.min(49, minAt + 3.5);
    var marks = [0, minI, lastI];
    var labels = marks.map(function (i) {
      var p = pts[i];
      var anchor = i === 0 ? "start" : (i === lastI ? "end" : "middle");
      var dy = i === minI ? 22 : -12;
      var cls = i === 0 ? "spark-mark spark-mark-start" : (i === minI ? "spark-mark spark-mark-min" : "spark-mark spark-mark-end");
      return '<g class="' + cls + '">' +
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4.5" fill="#e4d2a8"></circle>' +
        '<text class="bar-value" x="' + p.x.toFixed(1) + '" y="' + (p.y + dy).toFixed(1) + '" text-anchor="' + anchor + '">' + esc(viz.labels[i]) + '</text>' +
        '</g>';
    }).join("");
    var motion = '<style>@keyframes spark-min{0%,' + minAt.toFixed(2) + '%{opacity:0}' + minIn.toFixed(2) + '%,100%{opacity:1}}@keyframes spark-end{0%,50%{opacity:0}53.5%,100%{opacity:1}}</style>';
    return motion + '<svg class="mini-chart spark-chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(viz.title) + '">' +
      '<polyline class="spark" pathLength="100" points="' + poly + '"></polyline>' +
      labels + '</svg>';
  }

  var GOLD = "#c6a15a";
  var CREAM = "#f4efe6";

  function pairBoard(board) {
    var rows = board.rows;
    var w = 700;
    var rowH = 58;
    var h = rows.length * rowH + 4;
    var nameW = 200;
    var barMax = 320;
    var body = rows.map(function (row, i) {
      var max = Math.max(row.a.value, row.b.value);
      var aWin = row.better === "low" ? row.a.value <= row.b.value : row.a.value >= row.b.value;
      var y = i * rowH + 16;
      function bar(item, win, yBar, delay) {
        var bw = Math.max(8, barMax * (item.value / max));
        var fill = win ? GOLD : CREAM;
        return '<text class="pair-name" x="108" y="' + (yBar + 13) + '">' + esc(item.name) + '</text>' +
          '<rect class="bar-grow-x" style="animation-delay:' + delay + 's" x="' + nameW + '" y="' + yBar + '" width="' + bw.toFixed(1) + '" height="16" rx="4" fill="' + fill + '"></rect>' +
          '<text class="pair-value" x="' + (nameW + bw + 8).toFixed(1) + '" y="' + (yBar + 13) + '">' + esc(item.label) + '</text>';
      }
      return '<text class="pair-metric" x="0" y="' + y + '">' + esc(row.metric) + '</text>' +
        bar(row.a, aWin, y + 6, 0.08 + i * 0.08) +
        bar(row.b, !aWin, y + 28, 0.12 + i * 0.08);
    }).join("");
    return '<svg class="mini-chart pair-chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(board.title) + '">' + body + '</svg>';
  }

  function hlogChart(viz) {
    var rows = viz.rows;
    var w = 680;
    var rowH = 64;
    var h = rows.length * rowH + 8;
    var nameW = 150;
    var barMax = 340;
    var floor = 0.2;
    var ceil = 40;
    var span = Math.log(ceil) - Math.log(floor);
    var body = rows.map(function (row, i) {
      var t = (Math.log(row.value) - Math.log(floor)) / span;
      var bw = Math.max(10, barMax * t);
      var y = i * rowH + 18;
      var fill = row.win ? GOLD : CREAM;
      return '<text class="pair-name" x="0" y="' + (y + 16) + '">' + esc(row.name) + '</text>' +
        '<rect class="bar-grow-x" style="animation-delay:' + (0.08 + i * 0.1) + 's" x="' + nameW + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="22" rx="5" fill="' + fill + '"></rect>' +
        '<text class="pair-value" x="' + (nameW + bw + 8).toFixed(1) + '" y="' + (y + 16) + '">' + esc(row.label) + ' · ' + esc(row.score) + '</text>';
    }).join("");
    return '<svg class="mini-chart pair-chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(viz.title) + '">' + body + '</svg>';
  }

  var VENDOR = { anthropic: "#c6a15a", google: "#7eb6d6", openai: "#f4efe6", neutral: "#e4d2a8" };

  function trioBoard(board) {
    var rows = board.rows;
    var w = 640;
    var rowH = 44;
    var h = rows.length * rowH + 6;
    var metricW = 108;
    var slot = (w - metricW) / 3;
    var body = rows.map(function (row, i) {
      var max = Math.max.apply(null, row.items.map(function (item) { return item.value; }));
      var y = i * rowH + 18;
      var bars = row.items.map(function (item, j) {
        var x = metricW + j * slot;
        var inner = slot - 14;
        var bw = Math.max(8, inner * (item.value / max));
        var fill = board.neutral ? VENDOR.neutral : VENDOR[item.tone];
        return '<text class="pair-name" x="' + (x + 2).toFixed(1) + '" y="' + y + '">' + esc(item.name) + '</text>' +
          '<text class="pair-value" x="' + (x + inner).toFixed(1) + '" y="' + y + '" text-anchor="end">' + esc(item.label) + '</text>' +
          '<rect class="bar-grow-x" style="animation-delay:' + (0.05 + (i * 3 + j) * 0.035) + 's" x="' + (x + 2).toFixed(1) + '" y="' + (y + 6) + '" width="' + bw.toFixed(1) + '" height="14" rx="3" fill="' + fill + '"></rect>';
      }).join("");
      var metric = row.metric ? '<text class="pair-metric" x="0" y="' + (y + 12) + '">' + esc(row.metric) + '</text>' : "";
      return metric + bars;
    }).join("");
    return '<svg class="mini-chart pair-chart" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(board.title) + '">' + body + '</svg>';
  }

  function renderViz(viz) {
    if (!viz) return "";
    if (viz.kind === "line") {
      return '<div class="mini-charts"><p class="chart-kicker">' + esc(viz.title) + '</p>' + lineChart(viz) + '</div>';
    }
    if (viz.kind === "aa") {
      var blocks = viz.blocks.map(function (block) {
        var caption = block.caption ? '<p class="chart-note">' + esc(block.caption) + '</p>' : "";
        var graphic = block.type === "trios" ? trioBoard(block) : (block.type === "pairs" ? pairBoard(block) : barGroup(block));
        return '<div class="mini-group"><p class="chart-kicker">' + esc(block.title) + '</p>' + graphic + caption + '</div>';
      }).join("");
      var source = viz.source ? '<p class="chart-note">' + esc(viz.source) + '</p>' : "";
      var legend = viz.legend
        ? '<ul class="tl-legend chart-legend"><li class="v-anthropic">Anthropic</li><li class="v-google">Google</li><li class="v-openai">OpenAI</li></ul>'
        : "";
      return '<div class="mini-charts">' + legend + blocks + source + '</div>';
    }
    if (viz.kind === "hlog") {
      var note = viz.note ? '<p class="chart-note">' + esc(viz.note) + '</p>' : "";
      var sourceLine = viz.source ? '<p class="chart-note">' + esc(viz.source) + '</p>' : "";
      return '<div class="mini-charts"><p class="chart-kicker">' + esc(viz.title) + '</p>' + hlogChart(viz) + note + sourceLine + '</div>';
    }
    var groups = viz.groups.map(function (group) {
      return '<div class="mini-group"><p class="chart-kicker">' + esc(group.title) + '</p>' + barGroup(group) + '</div>';
    }).join("");
    var extra = viz.note ? '<p class="chart-note">' + esc(viz.note) + '</p>' : "";
    return '<div class="mini-charts">' + groups + extra + '</div>';
  }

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
      var eye = slide.eyebrow ? '<p class="eyebrow">' + esc(slide.eyebrow) + '</p>' : "";
      var lead = slide.lead ? '<p class="take"><strong>' + esc(slide.lead) + '</strong></p>' : "";
      var stepsTitle = slide.stepsTitle ? '<p class="eyebrow" style="margin-top:2vh">' + esc(slide.stepsTitle) + '</p>' : "";
      var closing = slide.closing ? '<p class="closing-line">' + esc(slide.closing) + '</p>' : "";
      return '<div class="slide-inner">' + eye + '<h2>' + esc(slide.title) + '</h2>' + lead + stepsTitle + '<ol class="steps">' + steps + '</ol>' + closing + '</div>';
    }
    if (slide.kind === "chart") {
      var points = slide.bullets.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
      return '<div class="slide-inner chart-slide"><h2>' + titleHtml(slide) + '</h2><div><ul class="bullets">' + points + '</ul>' + foot(slide) + '</div><figure><img src="' + esc(slide.image) + '" alt="' + esc(slide.alt) + '"></figure></div>';
    }
    if (slide.kind === "video") {
      var lines = slide.lines.map(function (item) { return '<p class="story-line">' + esc(item) + '</p>'; }).join("");
      return '<div class="slide-inner video-slide"><h2>' + esc(slide.title) + '</h2><div class="video-copy">' + lines + foot(slide) + '</div><video src="' + esc(slide.src) + '" autoplay muted loop playsinline></video></div>';
    }
    if (slide.kind === "timeline") {
      var days = slide.days.map(function (day) {
        var marks = (day.items || []).map(function (item) {
          var tag = item.tag ? '<span class="tl-tag">' + esc(item.tag) + '</span>' : "";
          return '<p class="tl-item v-' + esc(item.vendor) + '"><strong>' + esc(item.name) + '</strong>' + tag + '</p>';
        }).join("");
        return '<div class="tl-day' + (marks ? "" : " is-empty") + '"><p class="tl-when">' + esc(day.label) + '</p>' + marks + '</div>';
      }).join("");
      var more = (slide.bullets || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
      var moreHtml = more ? '<ul class="bullets tl-notes">' + more + '</ul>' : "";
      return '<div class="slide-inner"><h2>' + esc(slide.title) + '</h2><ul class="tl-legend"><li class="v-anthropic">Anthropic</li><li class="v-google">Google</li><li class="v-openai">OpenAI</li></ul><div class="tl">' + days + '</div><p class="story-line">' + esc(slide.under) + '</p>' + moreHtml + foot(slide) + '</div>';
    }
    if (slide.kind === "table") {
      var head = slide.columns.map(function (col) { return "<th>" + esc(col) + "</th>"; }).join("");
      var rows = slide.rows.map(function (row) {
        var cells = row.cells.map(function (cell) { return "<td>" + esc(cell) + "</td>"; }).join("");
        var here = row.here
          ? '<td class="here here-yes">Ja, nå</td>'
          : '<td class="here here-no">Ikke ennå</td>';
        return "<tr>" + cells + here + "</tr>";
      }).join("");
      var line = slide.line ? '<p class="story-line">' + esc(slide.line) + '</p>' : "";
      return '<div class="slide-inner table-slide"><h2>' + esc(slide.title) + '</h2><table class="agent-table"><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table>' + line + foot(slide) + '</div>';
    }
    var items = slide.bullets.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
    var opener = slide.opener ? " opener" : "";
    var split = slide.viz ? " story-split" : "";
    return '<div class="slide-inner' + opener + split + '"><h2>' + titleHtml(slide) + '</h2><ul class="bullets">' + items + '</ul>' + renderViz(slide.viz) + foot(slide) + '</div>';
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

  var leaveTimer = 0;

  function show(n) {
    var next = Math.max(0, Math.min(SLIDES.length - 1, n));
    var prev = index;
    var prevEl = deck.children[prev];
    var wasOn = !!(prevEl && prevEl.classList.contains("is-on") && prev !== next);
    index = next;
    var current = SLIDES[index];
    document.body.classList.toggle("is-ambient", current.kind === "panel");
    document.body.classList.toggle("has-corner", current.kind !== "panel");
    Array.prototype.forEach.call(deck.children, function (el, i) {
      el.classList.toggle("is-leaving", wasOn && !REDUCED && i === prev);
      el.classList.toggle("is-on", i === next);
    });
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(function () {
      Array.prototype.forEach.call(deck.querySelectorAll(".slide.is-leaving"), function (el) {
        el.classList.remove("is-leaving");
      });
    }, REDUCED ? 0 : 560);
    counter.textContent = String(index + 1).padStart(2, "0") + " / " + String(SLIDES.length).padStart(2, "0");
    if (started) history.replaceState(null, "", "#" + String(index + 1));
    paintQr();
    if (current.kind === "results") current.polls.forEach(renderBars);
    else if (current.poll) renderBars(current.poll);
    var hint = document.querySelector(".slide.is-on [data-poll-hint]");
    if (hint) hint.textContent = statusText(poll.getState());
    if (!quiet) syncActive(current);
    fit(deck.children[index]);
    if (!presenterView) {
      Array.prototype.forEach.call(deck.querySelectorAll("video"), function (v) { v.pause(); });
      var liveVideo = deck.children[index].querySelector("video");
      if (liveVideo) {
        liveVideo.muted = true;
        var playPromise = liveVideo.play();
        if (playPromise && playPromise.catch) playPromise.catch(function () {});
      }
    }
    skySet(current.kind === "panel" || !started);
    if (!notesEl.hidden) fillNotes();
    if (!applyingRemote && !quiet) publishShow();
    if (presenterView) paintPresenter();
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
      if (!presenterView && !quiet && !applyingRemote && root.requestFullscreen) {
        root.requestFullscreen().catch(function () {});
      }
    }
    show(n);
  }

  function toArrival() {
    started = false;
    clearTimeout(openTimer);
    document.body.classList.remove("is-deck", "has-corner");
    document.body.classList.add("is-ambient");
    history.replaceState(null, "", location.pathname + location.search);
    if (!quiet && poll.canControl && lastActive !== "") poll.setActive("");
    lastActive = "";
    skySet(true);
    if (!applyingRemote && !quiet) publishShow();
    if (presenterView) paintPresenter();
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) {
      if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  document.getElementById("hit-next").addEventListener("click", function () { if (started) show(index + 1); });
  document.getElementById("hit-prev").addEventListener("click", function () { if (started) show(index - 1); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "p" || e.key === "P") {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      if (!presenterView && !quiet && poll.canControl) openPresenter();
      return;
    }
    if (e.key === "n" || e.key === "N") {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      if (!started || presenterView) return;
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
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      toggleFullscreen();
      return;
    }
    if (e.key === "h" || e.key === "H") {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      e.preventDefault();
      notesEl.hidden = true;
      overviewEl.hidden = true;
      if (started) toArrival();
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
    if (presenterView) on = false;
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

  function postShow(msg) {
    if (showChannel) {
      try { showChannel.postMessage(msg); } catch (err) {}
    }
    try { localStorage.setItem(SHOW_KEY, JSON.stringify(msg)); } catch (err) {}
  }

  function publishShow() {
    postShow({
      t: "show",
      from: tabId,
      at: Date.now(),
      view: started ? "slide" : "arrival",
      index: index
    });
  }

  function applyRemote(msg) {
    if (!msg || msg.from === tabId || quiet) return;
    if (msg.t === "hello") {
      publishShow();
      return;
    }
    if (msg.t !== "show") return;
    if (msg.at && msg.at === lastShowAt) return;
    lastShowAt = msg.at || 0;
    adoptedPeer = true;
    applyingRemote = true;
    if (!presenterView) {
      notesEl.hidden = true;
      overviewEl.hidden = true;
    }
    if (msg.view === "arrival") {
      if (started) toArrival();
      else if (presenterView) paintPresenter();
    } else if (!started) startAt(msg.index || 0);
    else show(msg.index || 0);
    applyingRemote = false;
  }

  function openPresenter() {
    if (presenterWin && !presenterWin.closed) {
      presenterWin.focus();
      return;
    }
    var q = new URLSearchParams();
    q.set("nokkel", (window.AIAFTEN_POLL && window.AIAFTEN_POLL.key) || "");
    q.set("visning", "presentator");
    if (poll.demo) q.set("demo", "1");
    var hash = started ? "#" + String(index + 1) : "";
    presenterWin = window.open(location.pathname + "?" + q.toString() + hash, "aiaften-presentator", "popup,width=1440,height=900");
  }

  function lerretSrc() {
    var q = new URLSearchParams();
    q.set("visning", "lerret");
    if (poll.demo) q.set("demo", "1");
    return location.pathname + "?" + q.toString();
  }

  function fitPresenterFrames() {
    Array.prototype.forEach.call(document.querySelectorAll("#presenter .presenter-frame"), function (box) {
      var frame = box.querySelector("iframe");
      if (!frame) return;
      var s = Math.min(box.clientWidth / 1920, box.clientHeight / 1080);
      frame.style.transform = "scale(" + (s || 0) + ")";
    });
  }

  function driveFrame(frame, mode, n, pause) {
    if (!frame || !frame.contentWindow) return;
    var api = frame.contentWindow.AiaftenDeck;
    if (!api) return;
    var sig = mode + ":" + n;
    if (frame.getAttribute("data-sig") !== sig) {
      frame.setAttribute("data-sig", sig);
      if (mode === "arrival") api.arrival();
      else api.go(n);
    }
    if (pause) api.pauseMedia();
  }

  function paintClock() {
    var clock = document.getElementById("presenter-clock");
    var timer = document.getElementById("presenter-timer");
    if (!clock || !timer) return;
    clock.textContent = new Date().toLocaleTimeString("nb-NO", { hour: "2-digit", minute: "2-digit" });
    var secs = Math.max(0, Math.floor((Date.now() - timerZero) / 1000));
    var hh = String(Math.floor(secs / 3600)).padStart(2, "0");
    var mm = String(Math.floor((secs % 3600) / 60)).padStart(2, "0");
    var ss = String(secs % 60).padStart(2, "0");
    timer.textContent = hh + ":" + mm + ":" + ss;
  }

  function paintPresenter() {
    var countEl = document.getElementById("presenter-count");
    var notesPane = document.getElementById("presenter-notes");
    var nextCap = document.getElementById("presenter-next-cap");
    var nextWrap = document.getElementById("presenter-next-wrap");
    var nowFrame = document.getElementById("presenter-now");
    var nextFrame = document.getElementById("presenter-next");
    if (!countEl || !nowFrame || !nextFrame) return;
    if (!started) {
      countEl.textContent = "Velkomst";
      notesPane.textContent = "Velkomstskjermen. Mellomrom eller klikk starter presentasjonen.";
      nextCap.textContent = "Neste · 1 / " + SLIDES.length;
      nextWrap.classList.remove("is-empty");
      driveFrame(nowFrame, "arrival", 0, true);
      driveFrame(nextFrame, "slide", 0, true);
    } else {
      countEl.textContent = (index + 1) + " / " + SLIDES.length;
      notesPane.textContent = SLIDES[index].notes || "";
      driveFrame(nowFrame, "slide", index, false);
      if (index + 1 < SLIDES.length) {
        nextCap.textContent = "Neste · " + (index + 2) + " / " + SLIDES.length;
        nextWrap.classList.remove("is-empty");
        driveFrame(nextFrame, "slide", index + 1, true);
      } else {
        nextCap.textContent = "Neste";
        nextWrap.classList.add("is-empty");
      }
    }
    fitPresenterFrames();
  }

  function bootPresenter() {
    var src = lerretSrc();
    var nowFrame = document.getElementById("presenter-now");
    var nextFrame = document.getElementById("presenter-next");
    var pending = 2;
    function ready() {
      pending -= 1;
      if (pending <= 0) paintPresenter();
    }
    nowFrame.addEventListener("load", ready);
    nextFrame.addEventListener("load", ready);
    nowFrame.src = src;
    nextFrame.src = src;
    paintClock();
    setInterval(paintClock, 1000);
    document.getElementById("presenter-timer-reset").addEventListener("click", function () {
      timerZero = Date.now();
      paintClock();
    });
    document.getElementById("presenter-stage").addEventListener("click", function (e) {
      var rect = e.currentTarget.getBoundingClientRect();
      var x = e.clientX - rect.left;
      if (!started) {
        startAt(0);
        return;
      }
      if (x < rect.width * 0.22) show(index - 1);
      else show(index + 1);
    });
    window.addEventListener("resize", fitPresenterFrames);
  }

  try { showChannel = new BroadcastChannel(SHOW_KEY); } catch (err) { showChannel = null; }
  if (showChannel) showChannel.onmessage = function (ev) { applyRemote(ev.data); };
  window.addEventListener("storage", function (ev) {
    if (ev.key !== SHOW_KEY || !ev.newValue) return;
    try { applyRemote(JSON.parse(ev.newValue)); } catch (err) {}
  });

  window.AiaftenDeck = {
    go: function (n) {
      applyingRemote = true;
      if (!started) startAt(n);
      else show(n);
      applyingRemote = false;
    },
    arrival: function () {
      applyingRemote = true;
      if (started) toArrival();
      applyingRemote = false;
    },
    pauseMedia: function () {
      Array.prototype.forEach.call(document.querySelectorAll("video"), function (v) { v.pause(); });
    }
  };

  if (presenterView) bootPresenter();

  var hash = location.hash.replace("#", "");
  var fromHash = parseInt(hash, 10);
  if (!isNaN(fromHash) && fromHash >= 1 && fromHash <= SLIDES.length) {
    applyingRemote = true;
    startAt(fromHash - 1);
    applyingRemote = false;
  } else {
    document.body.classList.add("is-ambient");
    skySet(true);
    if (!quiet && poll.canControl) poll.setActive("");
    if (presenterView) paintPresenter();
  }
  if (!quiet) {
    postShow({ t: "hello", from: tabId, at: Date.now(), view: started ? "slide" : "arrival", index: index });
    setTimeout(function () {
      if (!adoptedPeer) publishShow();
    }, 400);
  }
})();
