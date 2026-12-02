# E-post etter samtykke

Stemmer går til ntfy. E-post lagres bare her, i et privat Google-regneark.

## Slik publiserer du

1. Åpne [script.google.com](https://script.google.com) på Google-kontoen som skal eie arket.
2. Nytt prosjekt. Lim inn `Code.gs`.
3. Kjør `sheet_` én gang og godkjenn tilgangen, så regnearket blir opprettet. Det heter «AI:Aften e-post 3.12.2026» i Disk.
4. Distribuer > Ny distribusjon > Web-app.
5. Kjør som: meg. Hvem har tilgang: Alle.
6. Kopier nettadressen som slutter på `/exec`.
7. Lim den inn i `assets/poll-config.js` som `epostUrl`. Tom streng skjuler feltet på telefonen.

Første lagring kan be om godkjenning på nytt hvis du ikke kjørte `sheet_` først.
