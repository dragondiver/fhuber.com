---
title: "Elektra: Testlauf mit simuliertem Gerät"
description: "Ein Python-Skript spricht mit einer Test-Bridge, als wäre es Elektra. Damit prüfe ich Gespräche mit GPT-Live, und niemand muss ins Mikrofon sprechen."
date: 2026-12-16
project: elektra
---

Für das [Diktat der Einkaufsliste](/blog/elektra-einkaufsliste-diktieren/) gibt es seit dem 15. Dezember einen Testlauf. Das Skript `testlauf.py` spielt ein Gerät und spricht feste Sätze. Ich muss dafür nicht ins Mikrofon sprechen. Das Skript spricht mit einer Test-Bridge. Die Test-Bridge führt denselben Code aus wie die Bridge auf dem Pi und nutzt GPT-Live, Transkription und Textmodell.

## Warum ein eigener Testlauf

Die Bridge auf dem Pi hat über 1100 Unit-Tests. Diese Tests laufen ohne Netz und ohne Sprachmodell. Sie prüfen den Code, aber nicht das Verhalten von GPT-Live. Ob Live auf einen Satz das richtige Werkzeug aufruft, zeigt nur ein Gespräch mit dem echten Modell. Bis zum 15. Dezember musste ich dieses Gespräch selbst führen. Der Testlauf führt es jetzt mit einer synthetischen Stimme.

## Aufbau

Der Testlauf hat drei Teile:

- Eine Test-Bridge im Prozess des Skripts. Sie hört nur auf `127.0.0.1`, auf einem freien Port und mit eigenem Token.
- Ein simuliertes Gerät. Es meldet sich bei der Test-Bridge so an wie Elektra im runden Gehäuse und sendet Opus-Rahmen.
- Eine Ereignisliste. Sie sammelt jedes Ereignis, das die Test-Bridge meldet.

Die Bridge auf dem Pi bleibt unberührt. Das Skript liest keine `.env` und keine Variablen der Bridge, nur den Schlüssel für OpenAI.

### Die Test-Bridge

Das Skript baut die Test-Bridge mit den Standardwerten der Konfiguration. Sie hat nur ein einziges Werkzeug, eine Attrappe für die Einkaufsliste. Home Assistant, die Werkzeuge des Telefons und die Nachrichten fehlen in dieser Instanz. Die Attrappe schreibt nichts in mise-en-place. Sie hält jeden Aufruf als Ereignis fest und antwortet mit „ok“:

```python
def attrappen(aufz):
    async def add_shopping_item(args: dict) -> str:
        aufz.ereignis("eintrag", {"args": dict(args)})
        return json.dumps({"ok": True, "ack": f"{args.get('name')} gesetzt"})

    return [(add_shopping_item_schema(), add_shopping_item)]
```

Der Code der Bridge hat einen Haken für Ereignisse. Im Betrieb ist kein Haken gesetzt, und die Bridge schreibt kein zusätzliches Log. Im Testlauf meldet der Haken Werkzeugaufrufe mit Argumenten, geprüfte Posten, gesprochenen Text und Clips. Wirft der Haken eine Ausnahme, fängt die Bridge sie ab und arbeitet weiter:

```python
def _ereignis(self, art: str, /, **daten) -> None:
    if self._ereignis_haken is None:
        return
    try:
        self._ereignis_haken(art, daten)
    except Exception:
        log.exception("Ereignis-Haken %s", art)
```

### Das simulierte Gerät

Das simulierte Gerät spricht dasselbe Protokoll wie die Firmware: WebSocket, ein JSON-Handshake `hello`, danach Opus-Rahmen zu 60 ms mit 16 kHz. Die Anmeldung sieht so aus. Das Token für diesen Testlauf schickt das Gerät vorher im Header der Verbindung:

```python
await ws.send(json.dumps({
    "type": "hello",
    "version": 1,
    "transport": "websocket",
    "features": {"mcp": False},
    "audio_params": {"format": "opus", "sample_rate": 16000,
                     "channels": 1, "frame_duration": 60},
}))
```

Das simulierte Gerät meldet das Aktivierungswort mit zwei Nachrichten. Danach öffnet die Test-Bridge eine Sitzung mit Live:

```python
await ws.send(json.dumps({"type": "listen", "state": "detect", "text": "Elektra"}))
await ws.send(json.dumps({"type": "listen", "state": "start", "mode": "auto"}))
```

Die Sätze erzeugt Piper mit der Stimme `thorsten-medium`. Das Gerät sendet sie in Echtzeit, Rahmen für Rahmen im Takt von 60 ms. Zwischen den Sätzen sendet es Stille, denn ein echtes Mikrofon ist auch dauernd offen. Spricht Elektra, sendet das Gerät nichts. Elektra im runden Gehäuse arbeitet auch so, sie ist halbduplex.

```python
async def still_bis(self, bedingung, max_s: float) -> bool:
    while uhr() < ende:
        if bedingung():
            return True
        if self.spricht:          # Halbduplex: Elektra spricht
            await asyncio.sleep(0.05)
            continue
        await self._sende_rahmen(STILLE, takt)
    return bedingung()
```

Nach jedem Satz wartet das Skript, bis Elektra ausgesprochen hat und danach einige Sekunden lang kein Ereignis mehr kommt.

## Testfälle als JSON

Jeder Testfall ist ein Eintrag in einer JSON-Datei. Ein Schritt ist entweder `sage` oder `diktat`. Bei `sage` spricht das Gerät einen Satz und wartet auf Elektras Antwort. Bei `diktat` diktiert es nach dem Start des Diktats und sagt am Ende „Fertig.“. An jedem Schritt stehen Prüfungen. Dieser Testfall prüft die Umrechnung von Pfund:

```json
{
  "id": "pfund_im_diktat",
  "beschreibung": "„zwei Pfund Kartoffeln“ im Diktat wird 1 kg",
  "schritte": [
    { "sage": "Einkaufsliste.",
      "pruefe": [{ "diktat_gestartet": true }] },
    { "diktat": "Zwei Pfund Kartoffeln und Milch. Fertig.",
      "pruefe": [{ "posten": { "name": "Kartoffel", "menge": 1, "einheit": "kg" } }] }
  ]
}
```

Dieser Testfall prüft ein „Ja“ auf die vorgelesene Liste. Er erlaubt Einträge, wie drei andere Testfälle auch. Außerdem prüft er, dass Elektra danach einschläft:

```json
{
  "id": "ja_traegt_ein",
  "eintraege_erlaubt": true,
  "schritte": [
    { "sage": "Einkaufsliste.", "pruefe": [{ "diktat_gestartet": true }] },
    { "diktat": "Milch und Eier. Fertig." },
    { "sage": "Ja.",
      "pruefe": [
        { "entscheidung": "bestaetigen" },
        { "eintrag": "Milch" },
        { "eintrag": "Eier" },
        { "clip": "stehen auf der Einkaufsliste" },
        { "geraet_schlaeft": true }
      ] }
  ]
}
```

Es gibt 16 Testfälle und 16 Arten von Prüfungen. Beispiele sind `werkzeug` mit Argumenten, `kein_diktat`, `posten`, `weggelassen`, `gesagt` mit einem regulären Ausdruck und `zeit` mit einer Höchstdauer. Jeder Testfall prüft außerdem, dass die Attrappe nie aufgerufen wurde, außer bei `"eintraege_erlaubt": true`. Steht am Ende noch eine Liste offen, sagt das Skript „Nein.“ und erwartet, dass die Test-Bridge die Liste verwirft.

Für einen neuen Testfall schreibe ich nur einen neuen Eintrag in die Datei.

## Ausgabe

Das Skript startet so:

```bash
uv run python scripts/testlauf.py --wiederholungen 5
uv run python scripts/testlauf.py --fall pfund_im_diktat --ausfuehrlich
uv run python scripts/testlauf.py --trocken    # zeigt die Fälle, ohne Lauf
```

Mit `--trocken` zeigt das Skript die Testfälle, ohne einen Schlüssel und ohne Kosten. Ein Auszug:

```text
ausloeser_einkaufsliste: 1 Schritte, „Einkaufsliste“ startet das Diktat
ausloeser_liste_erstellen: 1 Schritte, „Lass uns eine Einkaufsliste erstellen“ startet das Diktat
frage_startet_kein_diktat: 1 Schritte, Eine Frage zur Einkaufsliste startet kein Diktat
pfund_im_diktat: 2 Schritte, „zwei Pfund Kartoffeln“ im Diktat wird 1 kg
keller_rotwein: 2 Schritte, „aus dem Keller eine Flasche Rotwein“ ist ein Posten oder steht unter „Nicht aufgenommen“
ja_traegt_ein: 3 Schritte, „Ja“ auf die vorgelesene Liste entscheidet die Bridge: Milch und Eier werden eingetragen, das Ergebnis spricht die Bridge, danach schläft Elektra
…
16 Durchläufe geplant
```

Für jeden Durchlauf schreibt das Skript „bestanden“ oder „NICHT bestanden“ mit dem Grund. Am Ende steht die Trefferquote je Testfall und die geschätzten Kosten. Ein Sprachmodell antwortet nicht jedes Mal gleich, darum sagt ein einzelner Durchlauf wenig. Bei einer Änderung am Diktat läuft der Testlauf deshalb vorher und nachher mit derselben Zahl von Wiederholungen, und die Quoten kommen in den Pull Request.

## Kosten und Einschränkungen

Live rechnet nach Minuten ab, 0,05 $ je Minute. Ein Testfall mit Diktat öffnet zwei Sitzungen. Das Skript schätzt die Kosten während des Laufs. Erreicht die Schätzung die Kostenobergrenze, bricht es ab. Die Kostenobergrenze steht im Standard auf 2 $.

Der Testlauf läuft nicht in der CI. Die CI meiner Repos braucht kein einziges Secret, und jeder Durchlauf kostet Geld. Ich starte ihn von Hand am Mac.

Der Testlauf ersetzt keinen Test in der Küche. Eine Piper-Stimme ist sauberer als Sprache neben einer Dunstabzugshaube. Es gibt kein echtes Mikrofon, keinen Raumklang und keine Firmware. Das Halbduplex habe ich im Skript nachgebaut. Ob das Skript sich dabei genauso verhält wie das Gerät, habe ich nicht gemessen. Ein Tipp aufs Display kommt im Testlauf nicht vor.
