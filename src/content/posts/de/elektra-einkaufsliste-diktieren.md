---
title: "Elektra: Einkaufsliste diktieren"
description: "Seit dem 15. Dezember nimmt Elektra eine ganze Einkaufsliste am Stück auf, liest sie vor und trägt sie nach einem „Ja“ in mise-en-place ein. Die Artikel erkennt ein Sprachmodell, Mengen und Einheiten prüft der Code."
date: 2026-12-16
project: elektra
---

Bisher ging bei Elektra ein Artikel nach dem anderen: „Setz Milch auf die Einkaufsliste.“ Für den Wocheneinkauf ist das zu langsam. Seit dem 15. Dezember gibt es deshalb einen Diktiermodus, am runden Gerät im Studio und am Küchen-Display gleich.

## So läuft ein Diktat

„Elektra, Einkaufsliste“ startet ihn. Auch „Einkaufsliste machen“, „Ich sag dir, was fehlt“ und „Lass uns eine Einkaufsliste erstellen“ gehen. Diese festen Sätze erkennt die Bridge selbst, ohne Sprachmodell. Sie vergleicht den Text ohne Groß- und Kleinschreibung und ohne Satzzeichen. Eine Frage wie „Was steht auf der Einkaufsliste?“ startet kein Diktat, ein einzelner Artikel auch nicht.

Elektra sagt „Ich höre zu.“ und schweigt dann. Ich zähle auf, was fehlt, in ganzen Sätzen und gern durcheinander: „Zwei Pfund Kartoffeln, Milch, nein, Hafermilch, und sechs Eier.“ Nebengespräche in der Küche dürfen dabei sein. Am Ende sage ich „fertig“.

Elektra antwortet sofort mit „Moment, ich schau, was ich habe.“ und liest nach ein paar Sekunden vor:

> Ich trage ein: 1 Kilo Kartoffeln, Hafermilch, 6 Eier. Soll ich das eintragen?

Auf „Ja“ landen die Artikel in der aktiven Einkaufsliste von mise-en-place, auf „Nein“ wird nichts eingetragen. Danach schläft Elektra wieder ein. Ändern geht auch: „ohne Milch“, „nur zwei Joghurt“, „dazu Brot“. Dann liest sie die neue Liste vor und fragt noch einmal.

Das Diktat endet außerdem nach 30 Sekunden ohne erkannte Sprache, nach fünf Minuten oder mit einem Tipp aufs Display.

## Am Küchen-Display wächst die Liste mit

Am Küchen-Display steht die Liste schon während des Diktats auf dem Bildschirm. Nach jedem Stück Aufnahme rechnet die Bridge die Artikel aus allem, was bisher gesagt wurde, neu aus und schickt sie ans Display. Deshalb gilt „Milch, nein, Hafermilch“ auch dann, wenn die Korrektur erst im nächsten Stück kommt. Während Elektra vorliest, wartet die Liste dort auf mein „Ja“ oder „Nein“. Danach verschwindet sie.

## Wer was macht

![Ablauf als Kästen von oben nach unten: Mikrofon am Gerät, Bridge schneidet Stücke bis 7 s, gpt-transcribe, Textmodell mit Name, Menge und Einheit, Code prüft Einheit, Menge und Pfund, Vorlesen per TTS in Elektras Stimme, nach „Ja“ mise-en-place. Vom Code geht ein Pfeil zur Seite zum Küchen-Display, wo die Liste nach jedem Stück mitwächst](./elektra-einkaufsliste-diktieren-weg.png "schmal: Der Weg eines Diktats. Orange ist, was erst nach der Prüfung im Code passiert.")

Während ich diktiere, ist GPT-Live, das Sprachmodell hinter Elektras Stimme, gar nicht dabei. Die Bridge schließt die Sitzung, sobald „Ich höre zu.“ gesprochen ist, und öffnet sie erst zum Vorlesen wieder. Dann hört Live auf meine Antwort und auf Änderungen. Live rechnet nach Minuten ab, 0,05 $ je Minute, und eine Sitzung, die fünf Minuten offen zuhört, kostete 0,25 $. Das ist mehr als das Zehnfache der Transkription.

Stattdessen sammelt die Bridge den Ton vom Mikrofon und schneidet ihn in Stücke von höchstens sieben Sekunden. Der Schnitt liegt in der leisesten Lücke zwischen fünf und sieben Sekunden. Folgt nach mindestens 2,5 Sekunden Sprache eine Pause von 1,2 Sekunden, schneidet sie gleich dort, damit ein „fertig“ schnell erkannt wird. Jedes Stück geht an `gpt-transcribe`. Stücke, die ganz still sind, schickt sie gar nicht erst weg.

Aus dem Text zieht ein kleines Textmodell die Artikel heraus, mit Name, Menge und Einheit. Es nennt außerdem, was es bewusst weggelassen hat. Bei „aus dem Keller eine Flasche Rotwein“ geht es ums Holen, nicht ums Kaufen. Elektra sagt dann vor ihrer Frage: „Nicht aufgenommen: Rotwein aus dem Keller.“ Wer ihn doch will, sagt „dazu Rotwein“.

Alles, was nach Rechnen aussieht, macht danach der Code:

- Die Einheit muss eine der Einheiten sein, die die Einkaufsliste kennt.
- Die Menge muss eine Zahl über 0 und höchstens 10 000 sein.
- „Pfund“ rechnet der Code um, 1 Pfund sind 500 g, ab 1000 g in Kilo. Aus „zwei Pfund Kartoffeln“ wird „1 Kilo Kartoffeln“.
- Passt Menge oder Einheit nicht, liest Elektra den Artikel als „Kartoffeln, Menge unklar“ vor. Ohne Korrektur kommt „1 Stück“ in die Liste.
- Mehr als 30 Artikel nimmt sie nicht.

Das Modell gibt Menge und Einheit also nur roh weiter, auch bei einer Änderung. Dieselbe Aufteilung hat die Einkaufsliste schon seit Mai, [dort addiert eine Funktion die Mengen](/blog/modell-benennt-code-rechnet/).

Die Liste liest die Bridge selbst vor, mit OpenAI-TTS und derselben Stimme wie Live, damit es nach Elektra klingt. Antwortet das TTS nicht innerhalb von acht Sekunden, spricht der lokale Piper auf dem Pi.

## Ja und Nein entscheidet der Code

Ein reines „Ja“ oder „Nein“ auf die wartende Liste fragt kein Modell. Die Bridge hat zwei feste Wortlisten. Ja sind etwa „ja“, „ja bitte“, „genau“, „passt“ und „trag ein“. Nein sind „nein“, „nee“, „nö“, „nicht eintragen“ und „vergiss es“. „Okay“ und „gut“ zählen nicht, sie sind zu mehrdeutig. Es muss die ganze Äußerung sein: „Ja, aber ohne Milch“ ist eine Änderung und geht an Live.

Nach dem Wort wartet die Bridge eine Sekunde, ob noch etwas kommt. Die Mitschrift teilt Sätze nach 800 ms Pause, und aus „Ja.“ und „Aber ohne Milch.“ würden sonst zwei Zeilen. Kommt eine zweite Zeile, entscheidet Live.

Eingetragen wird mit `add_shopping_item`, demselben Werkzeug, mit dem auch das KI-Telefon Artikel auf die Liste setzt. Gibt es in mise-en-place gerade keine aktive Einkaufsliste, sagt Elektra das und trägt nichts ein.

## Was ein Diktat kostet

Ein Diktat von drei Minuten kostet etwa 0,07 $: die Transkription mit rund 0,0045 $ je Minute, eine Minute Live, solange die Liste vorgelesen wird und auf meine Antwort wartet sowie ein kurzer Aufruf des Textmodells. Am Küchen-Display kommt je Stück ein weiterer Aufruf dazu, weil die Liste mitwächst. Das sind bei drei Minuten grob 30 Aufrufe und rund 0,006 $, geschätzt und nicht gemessen.
