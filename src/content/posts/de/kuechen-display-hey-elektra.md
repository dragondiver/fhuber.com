---
title: "Küchen-Display: „Hey Elektra“, vier Erkenner für das Aktivierungswort"
description: "Vom 22. bis 29. November habe ich vier Erkenner für das Wort „Elektra“ ausprobiert. Übrig blieb Hark mit „Hey Elektra“ auf Kanal 1 des Mikrofon-Boards, nachdem ein Fehler im Erkenner gefunden und umgangen war. Dazu: Die Kamera stellt im fünften Probestück scharf."
date: 2026-12-06
project: kuechen-display
---

Zuerst der offene Punkt aus dem [letzten Eintrag](/blog/kuechen-display-zielentwurf-und-probestuecke/): Die fünfte Fassung des Probestücks für die Kamera funktioniert. Am 29. November stellte die Kamera darin scharf, auch verschraubt. Das größere Loch (8,9 mm) und der Freistich dahinter lassen die Linse frei, die Schrauben M2 gehen in die Kegelstützen leicht hinein, und das Kabel läuft ohne Knick nach unten. Die Maße gelten jetzt fürs Gehäuse. Eine Abdeckung vor der Linse gibt es nicht. Daneben ist eine LED vorgesehen, die zeigt, wann die Kamera läuft.

## Das Wort

Ein Gespräch mit Elektra beginnt am Küchen-Display mit einem Tipp auf die Figur. Am 22. November habe ich festgelegt, dass das Display zusätzlich auf „Elektra“ hört. Ein eigenes Wort für die Küche gibt es nicht, und der Tipp bleibt.

Der Erkenner läuft auf dem Pi, der Ton verlässt das Gerät nicht. Er hört den ganzen Tag zu und soll selten falsch auslösen. Bevor etwas in den Dienst eingebaut wird, gab es eine Probe: Rufe am Mikrofon-Board aufnehmen und am Mac zählen. Die meisten Rufe sind aus etwa 1 und 3 m im Studio aufgenommen, wo der Tischaufbau steht.

| Erkenner | mein „Elektra“ | woran es hing |
|---|---|---|
| openWakeWord, eigenes Modell | 0 von 20 | trainiert nur mit Computerstimmen |
| Porcupine | nicht getestet | keine kostenlose Stufe mehr |
| Vosk | 20 von 20 | zu viele Fehlauslöser |
| Hark v0.3 | 0 von 20 | traf mein Wort nicht |

## openWakeWord

openWakeWord ist ein freier Erkenner. Für ein eigenes Wort trainiert man ein Modell in einem Colab-Notebook, mit Beispielen aus künstlichen Stimmen. Das offizielle Notebook lief am 25. November nicht mehr durch, an vier Stellen: ein Paket ließ sich nicht installieren, numpy wurde mehrfach getauscht, und zwei Downloads gaben 404 und 403 zurück. Mit dem überarbeiteten Notebook aus einem offenen Pull Request im openWakeWord-Repo dauerte das Training 41 Minuten auf einer T4.

Das Modell erkannte „Electra“ von sechs englischen Computerstimmen, sechs von sechs. Von meinen 20 Rufen erkannte es keinen, auch nicht, als ich das Wort englisch aussprach. Als Gegenprobe habe ich „Hey Jarvis“ gerufen, gegen das fertige Beispielmodell: vier von fünf, und der fünfte Ruf war eine stille Aufnahme. Am Tonweg lag es also nicht, das kleine Training reichte nur für Computerstimmen.

## Porcupine

Porcupine kann Deutsch. Picovoice hat die kostenlose Stufe aber zum 30. Juni 2026 eingestellt, und ohne gültigen Schlüssel startet die Bibliothek nicht, obwohl die Erkennung auf dem Gerät läuft. Für ein Gerät, das Jahre laufen soll, kam das nicht in Frage. Ein Konto habe ich nicht angelegt.

## Vosk

Vosk hört am Display schon „Weiter“ und „Zurück“, wenn ein Rezept offen ist. Das kleine deutsche Modell kennt „elektra“ nicht, wohl aber „electra“. Damit erkannte es alle 20 Rufe. Das Problem sind die Fehlauslöser. In zehn deutschen Sätzen einer Computerstimme hörte es siebenmal „electra“, bei Elektriker, Elektrik und Elektronik, aber auch bei „Lecker war das …“. Abgefangen hat das nur die Regel, dass das Wort allein stehen muss. Ein einzelnes fremdes Wort rutscht trotzdem durch: Zweimal von vier wurde aus „Hey Jarvis“ ein „electra“.

Dabei fiel noch etwas auf. Der vorhandene Lauscher hört mein „Elektra“ aus 1 m in fünf von zehn Fällen als „weiter“. Bei offenem Rezept würde das eine Seite umblättern. Das soll beim Einbau mit behoben werden.

## Hark

[Hark](https://github.com/pioborgelt/hark) ist neu, erst seit dem 13. November öffentlich und noch Alpha. Man tippt das Wort ein, ein Training braucht es nicht. Mit v0.3 traf es mein „Elektra“ am 27. November in keinem von 20 Rufen, wohl aber eine zweite Stimme aus der Familie, soweit sich das aus der Ausgabe zuordnen ließ.

Am 29. November um 15:15 Uhr erschien v0.4 mit einem neuen Prüfer in der zweiten Stufe, einem kleinen Whisper-Modell. Das bloße „Elektra“ erkennt v0.4 gar nicht mehr, auch nicht von Computerstimmen. Mit „Hey Elektra“ als Suchwort trifft es dagegen. Am Mikrofon des MacBook habe ich siebenmal „Hey Elektra“ gerufen, und alle sieben kamen an.

Zum Vergleich habe ich am selben Tag „Alexa“ gerufen, mit dem fertigen Modell von openWakeWord. Aus 1 m kamen zehn von zehn an, aus 3 m nur drei. Aus der Entfernung reichte es also auch mit einem fertigen Modell nicht.

## Sechs Kanäle

Das Mikrofon-Board XVF3800 liefert sechs Kanäle. Laut Seeed ist Kanal 0 für Konferenzen aufbereitet, Kanal 1 für Spracherkennung, die Kanäle 2 bis 5 sind die rohen Mikrofone. Der Dienst am Display und alle Proben davor lasen Kanal 0. Ein kleines Werkzeug nimmt seit dem 29. November jeden Ruf in allen sechs Kanälen gleichzeitig auf.

Zehnmal „Hey Elektra“ aus 3 m, gezählt mit Hark v0.4, als durchgehender Strom:

| Kanal | Treffer von 10 |
|---|---|
| 0, Konferenz | 3 |
| 1, Spracherkennung | 7 |
| 2 bis 5, roh | 8 bis 9 |

Kanal 0 ist für den Erkenner der schlechteste. Die rohen Kanäle haben keine Echounterdrückung, das Display würde sich dort selbst hören. Kandidat für den Lauscher ist deshalb Kanal 1, das Gespräch mit Elektra bleibt auf Kanal 0.

## Auf dem Pi

Hark v0.4 läuft auf dem Pi 5 neben dem Dienst. In Ruhe braucht es 2 % eines Kerns, mit einem Ruf alle vier Sekunden 5 bis 10 %. Der größte Posten ist der Speicher mit 600 MB. Das Laden beim Start dauert 8,4 Sekunden. Die Trefferzahlen auf dem Pi waren dieselben wie auf dem Mac, Ruf für Ruf.

Live am Mikrofon, aus 3 m auf Kanal 1, kamen in den ersten vier Läufen nur fünf bis sieben von zehn Rufen an. Die verfehlten Rufe erzeugten nicht einmal einen Kandidaten. Die Töne aus dem eigenen Lautsprecher waren es nicht, auch ganz ohne Töne blieb es bei sechs.

Im fünften Lauf habe ich schneller gerufen, etwa alle zwei Sekunden statt alle vier bis fünf. Zehn von zehn. Am Mitschnitt dieses Laufs habe ich die Pausen nachgestellt: Mit Pausen von 5 bis 20 Sekunden sank die Erkennung derselben Rufe von 9 oder 10 auf 4 bis 7. Einzelne Werte schwanken, die Richtung ist aber klar. Es sieht so aus, als verschlechtere sich der Zustand im Erkenner mit der Zeit, auch ohne Treffer. Als Abhilfe setzt der Lauscher den Strom nach jedem Treffer und in Ruhe alle zwei Sekunden zurück. Im sechsten Lauf, mit acht Sekunden zwischen den Rufen, kamen damit neun von zehn an. Das ist bisher ein Lauf.

![Säulendiagramm mit sechs Läufen, jeweils Treffer von zehn Rufen: 5, 7, 6, 6, 10 und 9. Die Läufe 1 bis 4 mit vier bis fünf Sekunden Abstand sind grau, Lauf 5 mit zwei Sekunden Abstand ist hellorange, Lauf 6 mit acht Sekunden Abstand und Zurücksetzen in Ruhe ist orange](./kuechen-display-hey-elektra-laeufe.png "schmal: Die sechs Live-Läufe am 29. November, „Hey Elektra“ aus 3 m auf Kanal 1.")

Das sieht nach einem Fehler in Hark v0.4 aus. Beim Entwickler gemeldet ist er noch nicht.

## Festgelegt

Am 29. November fiel die Entscheidung: Das Aktivierungswort ist „Hey Elektra“, erkannt mit Hark, voraussichtlich auf Kanal 1. Lieber wäre mir das bloße „Elektra“ gewesen, das schafft aber kein Erkenner ohne viele Fehlauslöser. Vielleicht kann es eine spätere Version von Hark, die vorhandenen Aufnahmen werden dann neu gezählt. Vosk bleibt für „Weiter“ und „Zurück“.

Am 6. Dezember kam dazu: Das Wort gilt auch bei dunklem Display. Es weckt das Display und öffnet das Gespräch in einem Zug. „Weiter“ weckt bei dunklem Display nur. „Hey Elektra“ sagt man nicht aus Versehen.

Eingebaut ist noch nichts. Offen sind die Fehlauslöser im Gespräch, gerade bei Elektriker, Elektrik und Elektronik, die zweite Stimme mit „Hey Elektra“ am Board, ob Kanal 1 eine Echounterdrückung hat und ob man hineinrufen kann, während das Display selbst spricht. Solange Elektra noch in der Küche steht, hören dort zwei Geräte auf dasselbe Wort. Dafür braucht der Dienst einen Schalter.
