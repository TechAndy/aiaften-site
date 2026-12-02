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
      polls: ["b1", "rolle", "kveld"],
      notes: "Les høyt fordelingen og ikke døm. Dere som svarte E på hvor mye dere bruker AI: vi tar en prat i pausen."
    },
    {
      id: "tittel",
      kind: "title",
      title: "Månedens AI-nytt",
      date: "1. november – 2. desember 2026",
      note: "Kilder på hver slide.",
      notes: "Nå tar vi det som har skjedd den siste måneden. Jeg har plukket ut det som betyr noe for dere, uansett om dere jobber i bank, regnskap, industri eller det offentlige."
    },
    {
      id: "dots",
      kind: "story",
      eyebrow: "2. desember",
      title: "Dots kommer til ChatGPT Plus",
      bullets: [
        "2.12: OpenAI tar «dots» med i ChatGPT Plus ($20 i måneden). Før var de i Pro (fra $100) og dyrere planer.",
        "Dots er proaktive assistenter med egen datamaskin i skyen. De kobles til e-post, kalender og Disk, jobber videre mellom samtalene og sier fra før du spør. Viktige handlinger må du godkjenne.",
        "Norge og resten av EØS, Storbritannia og Sveits får dem samtidig. I ChatGPT Enterprise er de slått på som standard."
      ],
      take: "Spør IT i morgen hva som er slått på hos dere.",
      sources: "Kilder: OpenAI, 2.12.2026 · The Verge, 2.12.2026",
      notes: "Denne kom i dag, så dere hører den først her. OpenAI har noe som heter dots. Det er en assistent som ikke bare svarer når du spør, men som får sin egen datamaskin i skyen, kobler seg til e-posten, kalenderen og filene dine, og jobber videre selv. Den kan følge opp ting du har lovet, si fra når en sak har gått stille, og lage et utkast. Viktige ting må du godkjenne først. Nytt i dag: prisen. Dette kostet fra rundt hundre dollar i måneden. Nå er det med i Plus til tjue, og Norge og EØS er med fra start. Og så noe for ledere og IT: OpenAI skriver at dots er slått på som standard i ChatGPT Enterprise. De som har det, kan prøve uten ekstra kostnad til 13. januar, så begynner fakturering 14. januar. Spørsmålet er ikke bare om vi skal bruke dette, men hvem hos oss som allerede har det, og hva det får lov til å koble seg til. Husk: utrullingen er gradvis, så ikke lov at salen har det i kveld. Stian tar historien."
    },
    {
      id: "b2",
      kind: "poll",
      poll: "b2",
      eyebrow: "Barometer",
      title: "B2",
      cut: "Kutt nr. 5",
      notes: "Kutt nr. 5. Se der. Den dagen vi svarer D, har noe endret seg. Husk fordelingen. Vi tar den opp i panelet."
    },
    {
      id: "modeller",
      kind: "story",
      eyebrow: "November",
      title: "Modellene i november",
      cut: "Kan forkortes",
      bullets: [
        "9.11 · Anthropic Claude Fable 5.2 / Mythos 5.2. Opptil 30 % raskere enn 5.1 (ifølge Anthropic) og 20 % billigere (ifølge CNBC). $8 / $40 per million tokens.",
        "17.11 · OpenAI GPT-6.2 Astra og Sol. Astra-prisen i API er 20 % lavere enn forrige Astra (OpenAI). Regnskapsselskapet Basis sier tiden på langvarig regnskapsarbeid falt 50 % (kundeutsagn på OpenAIs side).",
        "18.11 · Google Gemini 4 Neon. 1 million tokens kontekst, $3 / $15. Google sier selv at den ligger øverst på tester for skatt og juridisk research."
      ],
      take: "Prisen per oppgave faller hver måned. Bygg rutinene slik at du kan bytte modell.",
      sources: "Kilder: Anthropic, 9.11.2026 · CNBC, 9.11.2026 · OpenAI, 17.11.2026 · Google, 18.11.2026",
      notes: "Kutt nr. 6 er å forkorte denne til ett minutt. Modellene, kort. Tre lanseringer på ti dager. 9. november kom Anthropic med en ny versjon av sin sterkeste modell, Fable 5.2. 17. november kom OpenAI med GPT-6.2, og 18. november kom Google med Gemini 4 Neon. Alle tre ble solgt på det samme: mer for pengene. OpenAI sier at Astra ble tjue prosent billigere, og CNBC skriver tjue prosent billigere for Anthropics nye modell. Og siden vi har folk fra regnskap her: OpenAI siterer et regnskapsselskap som sier at tiden på langvarig regnskapsarbeid falt femti prosent. Det er kundens eget utsagn, så ta det med en klype salt. Poenget er at modellene byttes ut hver måned, og prisen går ned. Ikke bygg rutinene deres rundt én modell."
    },
    {
      id: "agenter",
      kind: "story",
      eyebrow: "November",
      title: "Agentene begynner å handle og betale",
      cut: "Kutt nr. 3",
      bullets: [
        "13.11 · ChatGPT Wallet: agenten betaler uten å se kortnummeret. Du godkjenner hvert kjøp med Face ID eller fingeravtrykk. Bygget sammen med American Express, Chase, Mastercard og Visa. Foreløpig kun Pro-brukere i USA.",
        "27.11 · Black Friday: den travleste dagen så langt for KI-agenter som handler. Stripe: +36 % transaksjonsvolum over forrige rekord, og én av tre brukte en agent for første gang. Stripe oppgir ikke absolutte tall, så volumet er trolig fortsatt lavt."
      ],
      take: "Kunden din kan snart være en agent. Betalingssystemer må lære å skille ekte agentkjøp fra svindel.",
      sources: "Kilder: OpenAI, 13.11.2026 · The Decoder, 29.11.2026",
      notes: "Kutt nr. 3, hele sliden. Hvis en agent kan jobbe på egen hånd, kan den også handle på egen hånd. 13. november lanserte OpenAI en lommebok for agenter. Agenten betaler uten å se kortnummeret ditt, og du godkjenner hvert kjøp med ansiktet eller fingeravtrykket. Bygget sammen med Amex, Mastercard og Visa. Foreløpig bare i USA. På Black Friday var det ifølge Stripe den travleste dagen så langt for agenthandel: trettiseks prosent over forrige rekord, og én av tre brukte en agent for første gang. Men Stripe oppgir ingen absolutte tall, så dette er sannsynligvis fortsatt lite. OpenAI skriver selv at nettsteder og betalingssystemer må passe på at de ikke blokkerer ekte agentkjøp ved en feil. For dere som jobber med betaling: hvordan skiller du en agent som handler for en kunde fra en bot som svindler?"
    },
    {
      id: "chatgpt",
      kind: "story",
      eyebrow: "November",
      title: "Finnes dere i ChatGPT?",
      cut: "Kutt nr. 4",
      bullets: [
        "10.11 · OpenAI «Businesses in ChatGPT» (beta): bedrifter kan kreve sin egen profil, rette informasjon og se hvor ofte de nevnes og får klikk.",
        "19.11: utvidet til virksomheter utenfor USA. Eventuelle «Business Agents» som svarer kunder gjelder nettbutikker og nettjenester.",
        "OpenAI sier ChatGPT brukes av 1,2 milliarder mennesker i uken. Ifølge OpenAI (via The Neuron, 4.11) tilsvarer ChatGPTs søkespørsmål nå ca. 20 % av Googles søkevolum."
      ],
      take: "Søk deres egen virksomhet opp i ChatGPT i kveld. Stemmer det som står der?",
      sources: "Kilder: OpenAI, 10.11.2026 (oppdatert 19.11) · The Neuron, 4.11.2026",
      notes: "Kutt nr. 4. En enkel ting dere kan gjøre i kveld. OpenAI har åpnet en egen tjeneste der bedrifter kan kreve sin profil i ChatGPT, rette opp feil og se hvor ofte de blir nevnt. Fra 19. november gjelder det virksomheter utenfor USA. Poenget er at kundene deres kanskje allerede spør ChatGPT om dere. OpenAI skriver at 1,2 milliarder bruker det hver uke. Ta mobilen og spør om deres egen virksomhet. Stemmer det som står?"
    },
    {
      id: "norge",
      kind: "story",
      eyebrow: "Norge",
      title: "Norge: bruker mye, måler lite",
      bullets: [
        "17.11 · BearingPoint: Bare 5 % av norske virksomheter sier KI er fullt integrert (globalt 11 %). Men 57 % av dem som har tatt det i bruk, melder om både høyere inntekter og lavere kostnader. 65 % anslår at KI allerede har frigjort kapasitet tilsvarende minst 10 % av arbeidsstyrken. (40 norske toppledere svarte.)",
        "19.11 · kode24: 31 millioner kroner har ansatte i fem offentlige aktører brukt på KI hittil i år. Nav har 4 000 ansatte på M365 Copilot, og i en pilot sier 70 % at de sparer minst én time i uka (egne anslag). Ingen av etatene har tall på samlet effekt.",
        "25.11 · Staten: 86 % av statlige virksomheter bruker generativ KI i HR-arbeidet (75 % våren 2025). Åtte av ti har startet opplæring."
      ],
      take: "Vi bruker KI mye. Vi måler det lite.",
      sources: "Kilder: BearingPoint, 17.11.2026 · kode24, 19.11.2026 · Regjeringen, 25.11.2026",
      notes: "Si «ifølge kode24» om Nav-tallene, ikke «Nav har», og la ham fra NAV kommentere hvis han vil. Så til oss. BearingPoint la frem en undersøkelse 17. november. Bare fem prosent av norske virksomheter sier at KI er fullt integrert i driften, mot elleve globalt. Men blant dem som har tatt det i bruk, sier 57 prosent at de både har fått høyere inntekter og lavere kostnader. Vær oppmerksom på at bare førti norske toppledere svarte, og at BearingPoint har laget undersøkelsen selv. kode24 spurte fem offentlige aktører, og de har til sammen brukt 31 millioner kroner på KI i år. Nav har 4 000 ansatte på Copilot, og i en pilot sier sytti prosent at de sparer minst én time i uka. Det er deres egne anslag, og kode24 skriver at ingen av etatene har tall på samlet effekt. Staten ellers: 86 prosent bruker KI i HR-arbeidet. Poenget er ikke at noen gjør noe galt. Poenget er at vi bruker det mye og måler det lite. Så jeg vil gjerne spørre dere."
    },
    {
      id: "b3",
      kind: "poll",
      poll: "b3",
      eyebrow: "Barometer",
      title: "B3",
      notes: "Se på den. Hvis flertallet svarer B eller C, er dere i godt selskap med flere store offentlige etater."
    },
    {
      id: "penger",
      kind: "story",
      eyebrow: "November",
      title: "Pengene bak AI",
      cut: "Kutt nr. 2",
      bullets: [
        "18.–19.11 · Anthropic børsnotert: 980 millioner aksjer til $83 (ca. $81 mrd), handel på Nasdaq fra 19.11 (Anthropics pressemelding). Innen en uke var aksjen under tegningskurs (ifølge Fladgate).",
        "26.11 · Bank of England: Det skal utstedes mer enn $305 mrd i hyperscaler-obligasjoner i 2026 (ca. 8 % av global investment grade-utstedelse). Finansieringen er «stadig mer kompleks, sirkulær og ugjennomsiktig», og samlet eksponering er «litt over $4 billioner»."
      ],
      take: "Verktøyene vi bruker, er bygget med enorme summer. Prisene du betaler i dag, er ikke gitt.",
      sources: "Kilder: Anthropic, 18.11.2026 · Fladgate · Bank of England, 26.11.2026",
      notes: "Kutt nr. 2, hele sliden, sammen med B4. For dem som er opptatt av tall: Anthropic, selskapet bak Claude, gikk på børs 19. november. Tegningskurs 83 dollar, omtrent 81 milliarder dollar, og ifølge et britisk advokatfirma lå aksjen under tegningskursen innen en uke. 26. november skrev Bank of England i sin stabilitetsrapport at finansieringen av AI er blitt stadig mer kompleks, sirkulær og ugjennomsiktig, og at det samlede omfanget for hyperscalerne er litt over fire billioner dollar. Det betyr ikke at noe skal gå galt. Det betyr at prisene vi ser i dag, er satt av noen som bruker svært store summer, og at de kan endre seg. Bruk «omtrent 81 milliarder». Kursen under tegningskurs bør sjekkes rett før hvis den sies."
    },
    {
      id: "b4",
      kind: "poll",
      poll: "b4",
      eyebrow: "Barometer",
      title: "B4",
      cut: "Valgfri",
      notes: "Valgfri, omtrent 0:45, og ikke med i tidsbudsjettet. Hører til pengesliden. Kutt nr. 2 sammen med den."
    },
    {
      id: "riemann",
      kind: "story",
      eyebrow: "20.–21. november",
      title: "Kul sak: et 167 år gammelt matematikkproblem",
      cut: "Kutt nr. 1",
      bullets: [
        "20.11: Anthropic-matematikeren Levent Alpöge sier at han, med hjelp fra Claude, har bevist Riemann-hypotesen (fra 1859, om hvordan primtallene er fordelt).",
        "21.11: Beviset er 17 millioner linjer kode i språket Lean. Lean FRO og Mathlib Initiative har sjekket det og har «full tillit» til at det er riktig.",
        "NTNU-professor Kristian Seip (NRK): «Jeg tror det er vanskelig å se for seg at en matematisk nyhet har vært større enn dette de siste 150 årene.»"
      ],
      take: "Det som gjorde det troverdig, var at en maskin kunne sjekke det. Gi KI noe den kan sjekkes mot.",
      sources: "Kilder: Lean-fellesskapet, 21.11.2026 · The Guardian, 21.11.2026 · NRK, 20.11.2026",
      notes: "Kutt nr. 1, sammen med brillesliden. En kul sak. 20. november sa en matematiker hos Anthropic at han med hjelp fra Claude har bevist Riemann-hypotesen, et av de mest kjente uløste problemene i matematikken. Beviset er skrevet i et språk en datamaskin kan sjekke, og to uavhengige miljøer sier de har full tillit til at det er riktig. Seip ved NTNU sa til NRK at det er vanskelig å se for seg at en matematisk nyhet har vært større de siste hundre og femti årene. Det jeg liker, er hvorfor det er troverdig: ikke fordi en KI sa det, men fordi andre kunne sjekke det. Si «sjekket av Lean-miljøene». Bruk 150 år, ikke 200."
    },
    {
      id: "briller",
      kind: "story",
      eyebrow: "20. november · Tønsberg",
      title: "Lokalt: KI-briller forbudt i Tønsberg-skolene",
      cut: "Kutt nr. 1",
      bullets: [
        "20.11: Tønsberg kommunes utvalg for oppvekst og læring forbyr, enstemmig og midlertidig, KI-briller (briller med kamera, mikrofon og KI) i skoler og barnehager.",
        "Forbudet gjelder også ansatte, foresatte og andre som er der, og har trådt i kraft. Nytt reglement våren 2027."
      ],
      take: "Har dere en regel for briller og opptak i møter og kundesamtaler?",
      sources: "Kilde: Tønsberg kommune, 20.11.2026",
      notes: "Kutt nr. 1, sammen med Riemann. Og en lokal sak. Tønsberg kommune har innført et midlertidig forbud mot KI-briller i skoler og barnehager. Utvalgsleder sa at barn og unge skal kunne være trygge på at de ikke blir filmet uten å vite om det. Vedtaket var enstemmig og gjelder også ansatte og foresatte. Spørsmålet til dere: har dere en regel for hva som skjer hvis noen kommer til et møte med briller som kan ta opp alt?"
    },
    {
      id: "slutt",
      kind: "close",
      eyebrow: "Avslutning",
      title: "Måneden i én setning",
      lead: "Assistentene fikk egen datamaskin, ble billigere og lærte å betale.",
      stepsTitle: "Tre ting å gjøre i morgen",
      steps: [
        "Spør IT hva som er slått på av KI-assistenter hos dere.",
        "Søk opp virksomheten deres i ChatGPT.",
        "Bestem hvordan dere måler hva KI gir dere tilbake."
      ],
      closing: "Pause til 19:45. Så Stian Mundal: AI-året 2026.",
      notes: "Hvis jeg skal samle måneden: kraftigere og billigere. Stian tar den tredje delen etter pausen. Tre ting dere kan gjøre i morgen: spør IT hva som er slått på, søk opp virksomheten deres i ChatGPT, og bestem hvordan dere måler hva det gir tilbake."
    },
    {
      id: "b5",
      kind: "poll",
      poll: "b5",
      eyebrow: "Barometer",
      title: "B5",
      notes: "Og siden vi har fått kjent dere litt: se hva dere svarte nå. Det tar vi med oss inn i panelet. Dere ser det igjen kl. 20:30. Pause til 19.45. Sitt senest 19.43. Lagre skjermbilde av resultatene til panelet (B1, B2, B3, B5)."
    },
    {
      id: "b6",
      kind: "poll",
      poll: "b6",
      eyebrow: "Barometer",
      title: "B6",
      cut: "Reserve",
      notes: "Reserve til panelet kl. 20.30. Ikke del av segmentet 19.15. Neste slide er bakgrunnen som kan ligge ute mens panelet sitter."
    },
    {
      id: "panel",
      kind: "panel",
      title: "Panelet",
      notes: "La denne ligge mens panelet sitter. Den viser bare logoen og «Hva kommer i 2027?». B6 er sliden før, om dere vil spørre salen."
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
      return '<div class="slide-inner title-block"><img class="logo-wide" src="../ai-aften-cover.svg" alt="AI:Aften Tønsberg" width="1920" height="1080"><h2>' + esc(slide.title) + '</h2><p class="title-date">' + esc(slide.date) + '</p><p class="title-note">' + esc(slide.note) + '</p></div>';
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
      return '<div class="slide-inner"><p class="eyebrow">' + esc(slide.eyebrow) + '</p><h2>' + esc(q.q) + '</h2><div class="poll"><div class="qr-card"><canvas class="qr" width="320" height="320" aria-label="QR-kode til avstemning"></canvas><p>aiaften.no/stem</p></div><div class="bars" data-poll="' + esc(slide.poll) + '"></div></div><p class="hint" data-poll-hint></p></div>';
    }
    if (slide.kind === "close") {
      var steps = slide.steps.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
      return '<div class="slide-inner"><p class="eyebrow">' + esc(slide.eyebrow) + '</p><h2>' + esc(slide.title) + '</h2><p class="take"><strong>' + esc(slide.lead) + '</strong></p><p class="eyebrow" style="margin-top:2vh">' + esc(slide.stepsTitle) + '</p><ol class="steps">' + steps + '</ol><p class="closing-line">' + esc(slide.closing) + '</p></div>';
    }
    var items = slide.bullets.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("");
    return '<div class="slide-inner"><p class="eyebrow">' + esc(slide.eyebrow) + '</p><h2>' + esc(slide.title) + '</h2><ul class="bullets">' + items + '</ul><p class="take"><strong>Hva betyr det for deg</strong> ' + esc(slide.take) + '</p><p class="sources">' + esc(slide.sources) + '</p></div>';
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
    document.body.classList.toggle("has-corner", current.kind !== "title" && current.kind !== "panel");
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
