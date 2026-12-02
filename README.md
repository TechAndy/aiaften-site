# AI:Aften Tønsberg

Statisk landingsside for AI:Aften Tønsberg, tenkt for [aiaften.no](https://aiaften.no/).

Siden er ren HTML og CSS. Ingen byggesteg. Den kan ligge på GitHub Pages, Netlify eller Vercel.

## Kjør lokalt

```bash
python3 -m http.server 41731
```

Åpne [http://127.0.0.1:41731](http://127.0.0.1:41731).

## Bytt dato og program

Alt innhold for kvelden ligger i `index.html`. Søk etter `3. desember 2026` og `2026-12-03`, og oppdater:

1. `<title>` og meta-beskrivelsen
2. Datoen i toppen (`.when`). Synlig tekst skal være «Torsdag 3. desember 2026», ukedag først, og den skal ikke gjentas i skjult tekst.
3. Listen under `<!-- PROGRAM -->`
4. Feltet Praktisk
5. JSON-LD i `<head>` (`startDate` er dørene 18.30, `endDate`, `doorTime`, `subEvent`)

Programmet er en vanlig liste. Ett `<li>` er ett punkt, med klokkeslett i `<time>` og teksten i `<p>`.

Påmeldingsknappen peker til arrangementssiden hos Tønsberg og Færder Næringsforening:

https://www.tfnf.no/liste-arrangementer?aiaften-28335

## Logo

- `assets/ai-aften-merke.png` og `assets/ai-aften-cover.png` er originalene
- `assets/ai-aften-merke-web.png`, `assets/ai-aften-cover-960.png`, `assets/ai-aften-cover-1600.png` og `assets/ai-aften-cover-og.png` er web-utgaver
- `og:image` bruker cover-bildet i 1200×675

## Månedens AI-nytt

`/nytt/` er presentasjonen for storskjerm. `/stem/` er siden publikum stemmer på. Begge er merket `noindex` og er ikke med i menyen eller `sitemap.xml`.

Tellingen går via [ntfy.sh](https://ntfy.sh), uten konto. På denne maskinen (localhost) er det demomodus: stemmer deles bare mellom faner. På aiaften.no lytter bare storskjermen. Telefonen sender én stemme og åpner ikke en strøm. Spørsmålet ligger i QR-koden.

ntfy teller 250 sendte meldinger per døgn per IP-adresse. Å lytte teller ikke med i de 250. Felles wifi er én IP, så omtrent 50 personer kan svare på de fire faste spørsmålene (200 stemmer). Svarer alle på alle seks, kan kvoten ryke.

Presentatørlenke, med nøkkel så avstemningen følger sliden og kan nullstilles:

`https://aiaften.no/nytt/?nokkel=kveld3des-7f3a`

Nøkkelen ligger i `assets/poll-config.js` som `key`. E-postfeltet på telefonen vises bare når `epostUrl` i samme fil er satt. Slik du publiserer regnearket står i `backend/apps-script/README.md`.

Pil høyre starter fra velkomstskjermen. `F` veksler fullskjerm, også på velkomstskjermen. `H` hopper til velkomstskjermen. `N` er notater, `O` er slideoversikt, `R` nullstiller stemmer.

## Publisering

Roten i repoet er nettstedet. `CNAME` er satt til `aiaften.no` for GitHub Pages. Pek domenet til GitHub Pages, Netlify eller Vercel, og publiser uten byggesteg (publiseringsmappe `/`).
