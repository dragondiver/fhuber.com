---
title: "Elektra: test run with a simulated device"
description: "A Python script talks to a test bridge as if it were Elektra. With it, I check conversations with GPT-Live. Nobody has to speak into the microphone."
date: 2026-12-16
project: elektra
---

Since 15 December, the [dictation of the shopping list](/en/blog/elektra-einkaufsliste-diktieren/) has a test run. The script `testlauf.py` acts as a device and speaks fixed sentences. I do not have to speak into the microphone. The script talks to a test bridge. The test bridge runs the same code as the bridge on the Pi. It uses GPT-Live, transcription and the text model.

## Why a separate test run

The bridge on the Pi has more than 1100 unit tests. These tests run without a network and without a language model. They test the code. They do not test the behaviour of GPT-Live. Only a conversation with the real model shows whether Live calls the correct tool for a sentence. Until 15 December, I had to talk with the model myself. Now the test run does it with a synthetic voice.

## Structure

The test run has three parts:

- A test bridge in the process of the script. It listens only on `127.0.0.1`, on a free port, and with its own token.
- A simulated device. It logs in to the test bridge in the same way as Elektra in the round case and sends Opus frames.
- An event list. It collects each event that the test bridge reports.

The bridge on the Pi stays unchanged. The script reads no `.env` and no variables of the bridge. It reads only the key for OpenAI.

### The test bridge

The script creates the test bridge with the default values of the configuration. The test bridge has only one tool, a stub for the shopping list. The instance has no Home Assistant, no tools of the phone and no messages. The stub writes nothing to mise-en-place. It records each call as an event and answers with “ok”:

```python
def attrappen(aufz):
    async def add_shopping_item(args: dict) -> str:
        aufz.ereignis("eintrag", {"args": dict(args)})
        return json.dumps({"ok": True, "ack": f"{args.get('name')} gesetzt"})

    return [(add_shopping_item_schema(), add_shopping_item)]
```

The bridge code has a hook for events. In operation, no hook is set, and the bridge writes no extra log. In the test run, the hook reports tool calls with arguments, items after the check in code, spoken text and clips. If the hook raises an exception, the bridge catches it and continues to work:

```python
def _ereignis(self, art: str, /, **daten) -> None:
    if self._ereignis_haken is None:
        return
    try:
        self._ereignis_haken(art, daten)
    except Exception:
        log.exception("Ereignis-Haken %s", art)
```

### The simulated device

The simulated device uses the same protocol as the firmware: WebSocket, a JSON handshake `hello`, then Opus frames of 60 ms at 16 kHz. The login looks like this. The device sends the token for this test run before that, in the header of the connection:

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

The simulated device reports the wake word with two messages. After that, the test bridge opens a session with Live:

```python
await ws.send(json.dumps({"type": "listen", "state": "detect", "text": "Elektra"}))
await ws.send(json.dumps({"type": "listen", "state": "start", "mode": "auto"}))
```

Piper makes the sentences with the voice `thorsten-medium`. The device sends them in real time, frame by frame, at an interval of 60 ms. Between the sentences it sends silence, because a real microphone is also always open. When Elektra speaks, the device sends nothing. Elektra in the round case works in the same way. It is half duplex.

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

After each sentence, the script waits until Elektra stops speaking and no event comes for some seconds.

## Test cases as JSON

Each test case is an entry in a JSON file. A step is `sage` or `diktat`. With `sage`, the device speaks one sentence and waits for the answer of Elektra. With `diktat`, the device dictates after the start of the dictation and says “Fertig.” at the end. Each step has checks. This test case checks the conversion of “Pfund” (500 g):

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

This test case checks a “Ja” on the read-out list. It allows entries, as three other test cases do. It also checks that Elektra sleeps after that:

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

There are 16 test cases and 16 types of check. These are examples: `werkzeug` with arguments, `kein_diktat`, `posten`, `weggelassen`, `gesagt` with a regular expression and `zeit` with a maximum duration. Each test case also checks that the stub received no call, except with `"eintraege_erlaubt": true`. If a list is still open at the end, the script says “Nein.” and expects the test bridge to discard the list.

For a new test case, I only write a new entry in the file.

## Output

These commands start the script:

```bash
uv run python scripts/testlauf.py --wiederholungen 5
uv run python scripts/testlauf.py --fall pfund_im_diktat --ausfuehrlich
uv run python scripts/testlauf.py --trocken    # zeigt die Fälle, ohne Lauf
```

With `--trocken`, the script shows the test cases. It needs no key and costs nothing. An extract:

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

For each attempt, the script writes “bestanden” or “NICHT bestanden” with the reason. At the end, it shows the pass rate for each test case and the estimated cost. A language model does not give the same answer each time, thus one attempt alone shows little. Before and after a change to the dictation, I start the test run with the same number of repetitions. I put the pass rates in the pull request.

## Cost and limits

Live charges by the minute, at $0.05 per minute. A test case with dictation opens two sessions. The script estimates the cost during the test run. If the estimate reaches the cost cap, the script stops. The default cost cap is $2.

The test run does not run in the CI. The CI of my repos needs no secret at all, and each attempt costs money. I start it by hand on the Mac.

The test run does not replace a test in the kitchen. A Piper voice is cleaner than speech next to an extractor hood. There is no real microphone, no room sound and no firmware. I built the half duplex in the script. I did not measure if the script works in the same way as the device. A tap on the display does not occur in the test run.
