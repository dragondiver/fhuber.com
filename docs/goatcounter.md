# Seitenaufrufe mit GoatCounter

Jede Seite bindet im Kopf das Skript von GoatCounter ein (`src/layouts/Base.astro`),
nur im Build, nicht in der Vorschau. Der Code des Kontos steht einmal in
`src/i18n.ts` als `goatcounter` und ist `fhuber`, die Statistik liegt dann unter
https://fhuber.goatcounter.com. Was gezählt wird, steht für Leser auf `/datenschutz/`.

## Konto anlegen (einmalig)

1. https://www.goatcounter.com/signup öffnen.
2. Als Code `fhuber` eintragen, dazu E-Mail und Passwort. Passwort in 1Password ablegen.
3. Ist `fhuber` vergeben: anderen Code wählen und in `src/i18n.ts` bei
   `export const goatcounter` eintragen. Die Datenschutzseiten lesen den Wert von dort.
4. In den Einstellungen des Kontos unter „Ignore IPs“ die eigene IP eintragen, wenn die
   eigenen Aufrufe nicht mitzählen sollen.

Aufrufe von `localhost` zählt GoatCounter ohnehin nicht, die lokale Vorschau
bindet das Skript gar nicht erst ein.

## Prüfen

Nach dem Merge, wenn GitHub Pages fertig ist:

```bash
curl -s https://fhuber.com | grep -o 'data-goatcounter="[^"]*"'
```

Muss `data-goatcounter="https://fhuber.goatcounter.com/count"` zeigen. Danach
fhuber.com im Browser öffnen (am Handy über Mobilfunk, nicht im WLAN) und nach ein
paar Sekunden auf https://fhuber.goatcounter.com nachsehen, ob der Aufruf da ist.

## Zahlen abfragen

Im Dashboard oder über die API (https://www.goatcounter.com/help/api). Den Key legt
man im Konto an (Benutzername oben im Menü → API) und speichert ihn in 1Password.
Höchstens 4 Anfragen pro Sekunde.

Aufrufe pro Seite seit einem Datum:

```bash
curl -s -H "Authorization: Bearer $GOATCOUNTER_TOKEN" \
  "https://fhuber.goatcounter.com/api/v0/stats/hits?start=2026-12-01T00:00:00Z&group=day"
```

Woher die Leser kommen:

```bash
curl -s -H "Authorization: Bearer $GOATCOUNTER_TOKEN" \
  "https://fhuber.goatcounter.com/api/v0/stats/toprefs?start=2026-12-01T00:00:00Z"
```
