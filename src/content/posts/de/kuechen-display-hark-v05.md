---
title: "Küchen-Display: Hark v0.5, das bloße „Elektra“ und „Hey Elektra“ im Dienst"
description: "Am 6. Dezember kam Hark v0.5 heraus. Das bloße „Elektra“ erkennt es jetzt aus der Nähe, aus 3 m aber noch nicht zuverlässig. „Hey Elektra“ trifft besser als mit v0.4, und auf dem Pi braucht Hark nur noch gut ein Viertel des Speichers. Es bleibt bei „Hey Elektra“. Das Wort ist jetzt im Dienst, und Elektra grüßt nach dem Ruf."
date: 2026-12-06
project: kuechen-display
---

Im [letzten Eintrag](/blog/kuechen-display-hey-elektra/) stand, dass ich die Aufnahmen neu zähle, sobald eine neue Version von Hark erscheint. Das ging schneller als gedacht: [Hark v0.5.0-alpha](https://github.com/pioborgelt/hark/releases/tag/v0.5.0-alpha) erschien am selben Tag, am 6. Dezember um 14:54 Uhr.

Hark braucht kein PyTorch mehr, es läuft jetzt mit ONNX Runtime und NumPy. Dazu gibt es eine Demo-Seite, auf der Hark im Browser läuft. Dort habe ich das bloße „Elektra“ ausprobiert, am Mikrofon des MacBook aus etwa 1 m. Zehn von zehn Rufen kamen an. In den Aufnahmen vom November hatte v0.4 das bloße Wort kein einziges Mal erkannt.

## Neu gezählt

Gezählt habe ich wieder am Mac, mit denselben Aufnahmen wie im November. Die Einstellung ist „balanced“, die Voreinstellung von Hark.

| Aufnahmen | Suchwort | v0.4 | v0.5 |
|---|---|---|---|
| „Elektra“, 1 m, Kanal 0 | „Elektra“ | 0 von 10 | 6 von 10 |
| „Elektra“, 3 m, Kanal 1 | „Elektra“ | 0 von 10 | 2 von 10 |
| „Elektra“, 3 m, Kanäle 2 bis 5 | „Elektra“ | 0 von 10 | 3 bis 5 von 10 |
| „Hey Elektra“, 3 m, Kanal 0 | „Hey Elektra“ | 3 von 10 | 8 von 10 |
| „Hey Elektra“, 3 m, Kanal 1 | „Hey Elektra“ | 7 von 10 | 9 von 10 |

Gezählt ist hier wie im letzten Eintrag als durchgehender Strom, alle zehn Rufe hintereinander.

Das bloße „Elektra“ erkennt v0.5 aus der Nähe ordentlich. Die 6 von 10 aus 1 m sind schlechter als auf der Demo-Seite, vermutlich, weil diese Aufnahmen von Kanal 0 kommen, dem für Erkenner schlechtesten Kanal des Mikrofon-Boards. Aus 3 m auf Kanal 1 reicht es nicht. Mit der Einstellung „sensitive“ werden es dort fünf von zehn, dafür springt Hark dann auch öfter auf meine „Alexa“-Rufe aus dem November an.

„Hey Elektra“ trifft besser als mit v0.4. Der Fehler aus dem letzten Eintrag, bei dem Hark nach einiger Zeit Rufe überhörte, ist in den Aufnahmen kaum noch zu sehen. Auf Kanal 0 kommen im Strom acht statt drei Rufe an.

Bei den Fehlauslösern hat sich wenig geändert. In zehn deutschen Sätzen einer Computerstimme springt „Hey Elektra“ bei „Der Elektriker kommt morgen um zehn“ und „Die Elektrik im Keller ist alt“ an, wenn jeder Satz einzeln geprüft wird. Das bloße „Elektra“ springt bei „Die Elektronik ist teuer geworden“ an.

## Auf dem Pi

Ohne PyTorch ist Hark auf dem Pi deutlich kleiner geworden.

| | v0.4 | v0.5 |
|---|---|---|
| Python-Umgebung | 1,1 GB | 300 MB |
| Gewichte | 107 MB | 47 MB |
| Speicher des Prozesses | 602 MB | 168 MB |
| Laden beim Start | 8,4 s | 1,0 s |
| Rechenlast bei Rufen | 5 bis 10 % eines Kerns | 8 bis 11 % eines Kerns |

Die Trefferzahlen auf dem Pi sind dieselben wie auf dem Mac. Eine Sache ist neu: Mit v0.4 löste das Suchwort „Hey Elektra“ auch bei einem bloßen „Elektra“ aus, einzeln gezählt in neun von zehn Rufen. Mit v0.5 löst es dabei nicht mehr aus. Wer „Hey Elektra“ als Wort nimmt, muss das „Hey“ also auch sagen.

## Live am Board

Danach habe ich aus 3 m live ins Mikrofon-Board gerufen, je zehnmal im Abstand von fünf Sekunden, Kanal 1, Pi im Studio. Für v0.5 ist je ein Lauf gezählt, für v0.4 die Läufe vom 29. November.

| Suchwort | v0.4 am 29. November | v0.5 |
|---|---|---|
| „Hey Elektra“ | 5 bis 7 von 10 | 9 von 10 |
| „Elektra“ | – | 3 von 10 |

Bei „Elektra“ hat Hark die meisten verfehlten Rufe als Kandidaten gefunden, die zweite Stufe hat sie dann verworfen. Die drei Treffer lagen knapp über der Schwelle.

## Festgelegt

Es bleibt bei „Hey Elektra“. Das bloße „Elektra“ wäre mir lieber gewesen, aus 3 m ist es aber noch zu unsicher.

## Im Dienst

Seit dem 6. Dezember um 16:37 Uhr hört das Display auf „Hey Elektra“. Hark läuft im Küchen-Dienst auf dem Pi, liest Kanal 1 und rechnet in einem eigenen Faden. Ein Treffer macht dasselbe wie ein Tipp auf die Figur: Elektra hört zu. Ist das Display dunkel, geht es vorher an. Ein laufendes Gespräch beendet der Ruf nie, und solange Elektra spricht, hört Hark nicht zu. Mit einem Schalter in der Unit lässt sich das Wort abschalten.

Die ersten beiden Rufe kamen an, beim ersten war das Display dunkel. Danach fiel mir auf, dass nach dem Ruf ein kurzes „Hi“ oder „Hallo“ fehlt. Beim Tipp braucht es das nicht, beim Ruf schon. Den Gruß soll das Modell nicht sprechen, denn das Sprachmodell hinter Elektra braucht nach einer Anweisung mehrere Sekunden bis zum ersten Ton. Das Display spielt deshalb eine fertige Aufnahme ab, so wie die Elektra mit dem ESP32 ihr „Hi“ aus der Firmware.

Die Aufnahmen stammen von Elektra selbst. Ich habe sie im Gespräch „Hi“, „Hey“, „Hallo“, „Ja“ und „Ja, bitte“ sagen lassen, und der Pi hat mitgeschnitten, was an den Lautsprecher ging. Daraus sind drei kurze Ausschnitte geworden, unter einer Sekunde lang. Nach jedem Ruf spielt das Display zufällig einen davon. Solange der Gruß läuft und 0,4 Sekunden danach, schickt das Display Stille statt Mikrofon, damit Elektra ihren eigenen Gruß nicht für eine Frage hält. Seit 17:44 Uhr läuft der Gruß. Der Gruß klingt gut, und eine Frage direkt nach dem Ruf kam bei meinen Versuchen vollständig an.

Im Gespräch kratzte und knackte Elektras Stimme, zum ersten Mal an diesem Tag. An Hark lag es nicht: Mit abgeschaltetem Aktivierungswort und Tipp knackte es genauso. Der Mitschnitt zeigt ein sauberes Signal, ohne Übersteuerung und ohne Lücken. Wo das Knacken entsteht, ist offen. Gesucht wird es ein andermal.

Offen bleiben die Fehlauslöser im Gespräch, gerade bei Elektriker, Elektrik und Elektronik, und eine zweite Stimme mit „Hey Elektra“ am Board.
