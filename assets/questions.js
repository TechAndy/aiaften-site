/* Åpningsspørsmål k3a, k2b, k3c. k3c er nytt, så eldre teststemmer på k2c ikke teller. */
window.AIAFTEN_SURVEY = ["k3a", "k2b", "k3c"];
window.AIAFTEN_QUESTIONS = [
  {
    id: "k3a",
    q: "Hvor er du med AI i dag?",
    options: [
      { id: "A", label: "Ikke startet ennå" },
      { id: "B", label: "Tester litt" },
      { id: "C", label: "Bruker det noen ganger i uka" },
      { id: "D", label: "Bruker det daglig" },
      { id: "E", label: "Kunne ikke klart meg uten" }
    ]
  },
  {
    id: "k2b",
    q: "Hvilken AI-modell bruker du mest i hverdagen?",
    options: [
      { id: "A", label: "ChatGPT" },
      { id: "B", label: "Copilot" },
      { id: "C", label: "Gemini" },
      { id: "D", label: "Claude" },
      { id: "E", label: "Grok" },
      { id: "F", label: "Muse" },
      { id: "G", label: "Open source-modeller" },
      { id: "H", label: "Ingen ennå" }
    ]
  },
  {
    id: "k3c",
    q: "Skulle du ønske du kunne mer om AI? Hva holder deg tilbake?",
    options: [
      { id: "A", label: "Tid" },
      { id: "B", label: "Vet ikke hvor jeg skal begynne" },
      { id: "C", label: "Usikker på sikkerhet og data" },
      { id: "D", label: "Ledelsen er ikke med" },
      { id: "E", label: "Ingenting, jeg er i gang og utforsker hver dag" }
    ]
  },
  {
    id: "b2",
    q: "Vil du la en AI-assistent lese e-posten og kalenderen din og jobbe på egen hånd?",
    options: [
      { id: "A", label: "Aldri" },
      { id: "B", label: "Bare hvis jeg godkjenner alt" },
      { id: "C", label: "Ja, på noen oppgaver" },
      { id: "D", label: "Ja, la den kjøre" }
    ]
  },
  {
    id: "b3",
    q: "Vi vet hva AI koster oss. Vet vi hva vi får igjen?",
    options: [
      { id: "A", label: "Ja, vi måler det" },
      { id: "B", label: "Vi tror det, men måler ikke" },
      { id: "C", label: "Nei, ingen anelse" },
      { id: "D", label: "Vi bruker det knapt" }
    ]
  },
  {
    id: "b4",
    q: "AI-investeringene i dag er en boble.",
    options: [
      { id: "A", label: "Helt enig" },
      { id: "B", label: "Delvis enig" },
      { id: "C", label: "Uenig" },
      { id: "D", label: "Vet ikke" }
    ]
  },
  {
    id: "b5",
    q: "Hva blir mest annerledes på jobben din i 2027?",
    options: [
      { id: "A", label: "Hva jeg bruker tiden på" },
      { id: "B", label: "Hvor mange vi er" },
      { id: "C", label: "Hvem som tar beslutningene" },
      { id: "D", label: "Hvem kunden snakker med" },
      { id: "E", label: "Nesten ingenting" }
    ]
  },
  {
    id: "b6",
    q: "Hva bremser oss mest?",
    options: [
      { id: "A", label: "Tid" },
      { id: "B", label: "Kompetanse" },
      { id: "C", label: "Kostnad" },
      { id: "D", label: "Ledelse og kultur" },
      { id: "E", label: "Vet ikke hvor vi skal begynne" }
    ]
  }
];
