---
title: "Es ist magisch: Elektra reagiert jetzt auf „Elektra“ (Küchen-Display mit Hark v0.6)"
description: "Das „Hey“ ist am Küchen-Display seit dem Abend des 1. Januar nicht mehr nötig. In meinen Aufnahmen aus 3 m erkennt Hark v0.6 das bloße „Elektra“ in der Voreinstellung sieben von zehn Mal, mit v0.5 waren es zwei. Mit zwei niedrigeren Schwellen sind es alle zehn, dafür gibt es mehr Fehlauslöser."
date: 2027-01-01
project: kuechen-display
---

Mir wäre das bloße „Elektra“ lieber als „Hey Elektra“. Im [Eintrag zu Hark v0.5](/blog/kuechen-display-hark-v05/) war es aus 3 m noch zu unsicher. Am 1. Januar um 16:57 Uhr erschien [Hark v0.6.0-alpha](https://github.com/pioborgelt/hark/releases/tag/v0.6.0-alpha). In den Versionshinweisen bedankt sich Pio Borgelt, der Entwickler von Hark, für den Test mit „Elektra“ aus diesem Blog. Einzelne Wörter und ähnliche Wörter wie Elektriker waren ein Schwerpunkt dieser Version.

## Neu gezählt

Gezählt habe ich am Mac, mit den Aufnahmen vom November und der Voreinstellung „balanced“. Alle zehn Rufe laufen hintereinander als ein Strom durch, wie in den letzten beiden Einträgen. Auch v0.5 habe ich noch einmal gezählt.

| Aufnahmen | Suchwort | v0.5 | v0.6 |
|---|---|---|---|
| „Elektra“, 3 m, Kanal 1 | „Elektra“ | 2 von 10 | 7 von 10 |
| „Elektra“, 3 m, Kanäle 2 bis 5 | „Elektra“ | 4 bis 5 von 10 | 9 bis 10 von 10 |
| „Hey Elektra“, 3 m, Kanal 1 | „Hey Elektra“ | 9 von 10 | 9 von 10 |

Auf Kanal 1, den das Display benutzt, ist das bloße Wort von zwei auf sieben gestiegen. Auf den rohen Mikrofonen kommt fast jeder Ruf an.

Kanal 0 ist für Hark weiter der schlechteste, das Display benutzt ihn dafür nicht. Das bloße „Elektra“ trifft dort mit v0.6 aus 3 m zweimal und aus 1 m fünfmal, „Hey Elektra“ ist von acht auf fünf gefallen.

## Wo die drei Rufe geblieben sind

Hark prüft in zwei Stufen. Die erste ist klein, hört dauernd zu und sucht Kandidaten. Die zweite ist größer und prüft nur diese Kandidaten.

Die drei fehlenden Rufe auf Kanal 1 kamen nie bei der zweiten Stufe an. Die erste lässt ab einem Wert von −0,6 durch, die drei lagen bei −0,84, −0,85 und −1,02. Lässt man sie trotzdem durch, gibt ihnen die zweite Stufe ähnliche Werte wie den erkannten Rufen. Die erste Stufe ist in v0.6 dieselbe wie in v0.5.

Also habe ich die Grenze der ersten Stufe gesenkt und danach auch die Schwelle für das Gesamtergebnis:

| Erste Stufe ab | Schwelle | „Elektra“, 3 m, Kanal 1 |
|---|---|---|
| −0,6 (Voreinstellung) | 2,0 (Voreinstellung) | 7 von 10 |
| −0,9 | 2,0 | 9 von 10 |
| −1,2 | 1,75 | 10 von 10 |

Auf der Kommandozeile ließ sich die Grenze der ersten Stufe schon einstellen, in der Python-Klasse, die das Display benutzt, noch nicht. Dafür habe ich bei Hark einen [Pull Request](https://github.com/pioborgelt/hark/pull/3) geöffnet, Pio hat ihn noch am selben Abend übernommen. Die Voreinstellung ändert er nicht, mit ihr bleibt es bei sieben von zehn. Die Messwerte stehen dabei, mit dem Vorschlag, für kurze Wörter eine niedrigere Grenze zu prüfen. In der README steht jetzt auch, dass eine niedrigere Grenze mehr Fehlauslöser bringen kann.

## Fehlauslöser

Eine niedrigere Grenze lässt auch mehr Falsches durch. Zum Gegenprüfen haben neun Computerstimmen acht Sätze mit Wörtern wie Elektriker, Elektrik und Elektronik gesprochen, zusammen 72 Aufnahmen. Gesucht wurde nur „Elektra“. Mit der Voreinstellung löst v0.6 bei keiner davon aus. Mit −1,2 und 1,75 sind es vier, alle bei „Ist das Elektroauto schon geladen?“. Dazu kommt einer meiner zwanzig „Alexa“-Rufe.

Dann haben dieselben Stimmen 43 Minuten lang Sätze aus diesem Blog vorgelesen, ohne die Sätze mit Elektra. Mit keiner der drei Einstellungen gab es einen Fehlauslöser. Der höchste Wert lag bei 0,91.

Die zweite Stufe hat mit der niedrigeren Grenze mehr zu tun. Bei ununterbrochenem Reden prüft sie etwa alle drei Sekunden einen Kandidaten, mit der Voreinstellung etwa alle sieben.

## Die Schwelle am Display

Mit v0.5 hörte das Display auf „Hey Elektra“ ab einer Schwelle von 3,0. Für v0.6 passt dieser Wert nicht mehr. Die Rufe „Hey Elektra“ liegen dort auf Kanal 1 im Median bei 3,3, mit v0.5 bei 6,6. Wer eine eigene Schwelle gesetzt hat, muss sie beim Wechsel neu messen. Ich habe 2,25 genommen: Damit erkennt v0.6 aus 3 m neun von zehn Rufen und löst bei 27 von 144 ähnlichen Sätzen der Computerstimmen falsch aus, genauso oft wie v0.5 mit 3,0. Alle 27 beginnen mit „Hey“, zum Beispiel „Hey Alexa, mach das Licht an“.

## Live am Board

Noch am selben Abend habe ich aus 3 m zehnmal „Elektra“ ins Mikrofon-Board gerufen, im Abstand von fünf Sekunden. v0.6 lief auf dem Pi mit −1,2 und 1,75 und hat alle zehn Rufe erkannt. Im Dezember waren es mit v0.5 drei von zehn.

Der Lauf ist mitgeschnitten, so konnte ich dieselben zehn Rufe auch mit den anderen Einstellungen zählen:

| Version | Erste Stufe ab | Schwelle | „Elektra“ live, Kanal 1 |
|---|---|---|---|
| v0.5 | Voreinstellung | Voreinstellung | 5 von 10 |
| v0.6 | −0,6 (Voreinstellung) | 2,0 (Voreinstellung) | 8 von 10 |
| v0.6 | −0,9 | 2,0 | 9 von 10 |
| v0.6 | −1,2 | 1,75 | 10 von 10 |

Der schwächste Ruf lag bei 1,80, knapp über der Schwelle. Die anderen neun lagen zwischen 2,30 und 2,99.

## Das „Hey“ fällt weg

Seit dem Abend des 1. Januar hört das Display mit v0.6 auf „Elektra“. „Hey Elektra“ gilt weiter und steht als zweites Suchwort daneben. Das muss sein: Sucht Hark nur „Elektra“, erkennt es aus 3 m nur zwei von zehn Rufen „Hey Elektra“. Mit beiden Wörtern braucht Hark auf dem Pi bei Rufen 13 bis 21 % eines Kerns.

Es ist magisch: Elektra reagiert jetzt auf „Elektra“ und ignoriert Gespräche über Elektriker, Elektroautos und Elektrotechniker. Im Journal des Displays stehen nach den ersten Minuten fünf Treffer, vier für „Elektra“ und einer für „Hey Elektra“, mit Werten von 2,73 bis 2,96. Ein Kandidat mit 1,50 blieb unter der Schwelle.

Bei den Computerstimmen klappt das nicht ganz so gut. Mit beiden Suchwörtern lösen 16 der 72 Aufnahmen mit Elektriker und Co. falsch aus. 13 davon beginnen mit „Hey“, zum Beispiel „Hey, der Elektriker ist da“, die anderen drei sind die Frage nach dem Elektroauto. Als ich „Hey, der Elektriker ist da“ selbst am Display gesagt habe, hat nichts ausgelöst. Im Journal steht dazu auch kein Kandidat, der Wert lag also unter 1,5.

## Offen

Alle Rufe in den Tabellen sind meine Stimme, zehn je Aufnahme. Eine zweite Stimme fehlt noch. Das Display steht noch im Studio. Bevor es in die Küche kommt, zähle ich ein paar Tage lang, wie oft es falsch auslöst.
