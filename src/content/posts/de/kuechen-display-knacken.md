---
title: "Küchen-Display: Das Knacken in Elektras Stimme"
description: "Seit dem 6. Dezember knackte Elektras Stimme am Küchen-Display. Mitten im Wort fehlten 60 ms Ton, meist in den ersten Sekunden einer Antwort. Geholfen hat, die Bridge vor jeder Antwort länger auf Ton warten zu lassen."
date: 2026-12-13
project: kuechen-display
---

Am Ende des [letzten Eintrags](/blog/kuechen-display-hark-v05/) stand, dass Elektras Stimme am Küchen-Display kratzt und knackt, zum ersten Mal am 6. Dezember. An Hark lag es nicht, und gesucht werden sollte es ein andermal.

## Wo es knackt

Am 12. Dezember habe ich den Ton mitgeschnitten, der vom Pi an den Lautsprecher geht, während ich mit Elektra sprach. Dazu lief eine kleine Webseite mit einem großen roten Knopf. Jeder Druck speichert die Uhrzeit auf die Millisekunde. Bei jedem Knacken habe ich gedrückt.

Danach habe ich dieselbe Aufnahme noch einmal abgespielt, ohne Gespräch. Sie knackte an denselben Stellen. Damit waren Lautsprecher, Verstärker und USB raus. Das Knacken steckt schon im Signal.

An den markierten Stellen bricht der Ton mitten im Wort hart auf null ab und setzt nach 58 ms mit vollem Pegel wieder ein, zweimal nach 118 ms. Der Küchen-Dienst schreibt Elektras Stimme in Stücken von 60 ms an den Lautsprecher. Ist zu diesem Zeitpunkt kein Stück da, schreibt er 60 ms Stille. Ein Stück, das ein paar Millisekunden zu spät kommt, wird so zu einem Loch im Wort. So ein Loch heißt im Folgenden Unterlauf.

## Erster Versuch: ein Puffer im Display

Der erste Gedanke war ein kleiner Puffer im Küchen-Dienst. Nach einem Unterlauf sollte er erst weiterspielen, wenn drei Stücke bereitliegen oder das erste zwei Takte gewartet hat. Dazu kam eine Zeile im Journal für jeden Unterlauf, damit ich nicht nur auf mein Gehör angewiesen bin.

Im Hörtest am 13. Dezember zählte das Journal 22 Unterläufe in knapp drei Minuten. Ich habe 13-mal gedrückt, fast jeder Druck lag 0,1 bis 0,9 Sekunden hinter einer Zeile im Journal. Die Zeile taugt also als Messung, der Puffer nicht. Die häufigste Länge war jetzt 180 ms statt 60. Nach einem Unterlauf kam nur ein Stück nach, der Puffer wartete auf das zweite und dritte, und aus einem kurzen Loch wurde ein längeres.

Den Puffer habe ich wieder abgeschaltet. Die Zeile im Journal ist geblieben.

## Das runde Display knackt nicht

Danach habe ich ein ähnliches Gespräch mit der Elektra mit dem ESP32 im runden Gehäuse geführt. Dort knackte nichts. Beide Geräte hängen an derselben Bridge, und beide bekommen Elektras Stimme im selben Takt.

Ein Ping im WLAN zeigte Spitzen bis 280 ms, auch vom Pi mit der Bridge zum Router. Das ist mehr als der Vorrat, den das Küchen-Display hat. Die Bridge schickt am Anfang jeder Antwort drei Stücke auf einmal, 180 ms, danach im Takt. Der ESP32 dagegen hat einen eigenen Puffer von 1,2 Sekunden.

## Zweiter Versuch: mehr Vorlauf

Also habe ich die Bridge fünf Stücke vorausschicken lassen, 300 ms. Das ist nur eine Einstellung.

Es wurde nicht besser. Elektra brauchte deutlich länger, bis sie stoppte, und das Knacken blieb. Mir fiel aber auf, wann es knackt: am Anfang einer Antwort. Je länger Elektra erzählt, desto flüssiger wird sie.

Das Journal sagt dasselbe. Von 47 Unterläufen lagen 32 in den ersten zwei Sekunden einer Antwort, nach acht Sekunden keiner mehr. Mehr Vorlauf kann da nicht helfen, denn die Bridge kann nur vorausschicken, was sie schon hat. Das Sprachmodell hinter Elektra liefert seinen Ton nie schneller als Echtzeit, und am Anfang einer Antwort offenbar langsamer.

## Was geholfen hat

Vor dem ersten Stück wartet die Bridge, bis sie einen Startpuffer beisammen hat. Der stand auf drei Stücken. Ich habe ihn auf acht gesetzt, 480 ms, und den Vorlauf wieder auf drei. Die Bridge schickt dann drei Stücke an das Display und hält fünf bei sich zurück, gegen den langsamen Anlauf.

Alle drei Hörtests vom 13. Dezember:

| Puffer im Display | Vorlauf | Startpuffer | Antworten | Unterläufe | je Antwort | Stille insgesamt | in den ersten 2 s |
|---|---|---|---|---|---|---|---|
| an | 3 | 3 | 9 | 22 | 2,4 | 3,8 s | 14 |
| aus | 5 | 3 | 14 | 47 | 3,4 | 5,3 s | 32 |
| aus | 3 | 8 | 9 | 14 | 1,6 | 1,3 s | 5 |

Elf der 14 Unterläufe im letzten Lauf waren nur 60 ms lang. Den Knopf habe ich in diesem Gespräch kein einziges Mal gedrückt. Ein Lauf mit allem auf den alten Werten und ohne Puffer im Display fehlt. Dafür wartet die Bridge jetzt vor jeder Antwort länger, auch für das runde Display.

## Was offen bleibt

Warum es erst seit dem 6. Dezember knackt, weiß ich nicht.

Als ich Elektra mit „Okay, stopp“ unterbrochen habe, dauerte es 2,4 Sekunden, bis sie schwieg. Davon gingen höchstens eine halbe Sekunde auf die Puffer, den Rest sprach das Sprachmodell weiter. Daran ändere ich vorerst nichts.

Sauberer wäre später ein eigener Puffer im Küchen-Display, wie ihn der ESP32 hat, oder ein Startpuffer für jedes Gerät einzeln. Bis dahin beobachte ich, ob das Knacken wiederkommt.
