---
title: "KI-Telefon: Inbetriebnahme auf dem Raspberry Pi 5"
description: "Vom 6. bis 8. Juni zog das Telefon vom Mac auf einen Raspberry Pi 5: USB-Soundkarte, das alte Kohlemikrofon, eine kalte Lötstelle und ein prellender Gabelschalter."
date: 2026-06-08
project: ki-telefon
---

Vom 6. bis 8. Juni zog das Telefon vom Mac auf einen Raspberry Pi 5.

Für den Ton hängt eine USB-Soundkarte am Pi. Vier Adern vom Hörer gehen auf zwei 3,5-mm-Klinkenstecker, einer fürs Mikrofon und einer für die Hörkapsel. Ich bin davon ausgegangen, dass Hörer und Kohlemikrofon bleiben können, so beschreibt es der Artikel im Make-Magazin. Claude war skeptisch und rechnete damit, dass das Mikrofon ersetzt werden muss. Es blieb drin. Der Mikrofoneingang der Soundkarte liefert genug Spannung, und das Kohlemikrofon läuft direkt.

![Schaltplan mit den Anschlüssen La, Lb, W und G, dem Gabelumschalter GU, dem Nummernschalter, dem Mikrofon M, dem Fernhörer F und dem Wecker W](./ki-telefon-auf-dem-raspberry-pi-schaltplan.png "schmal: Vereinfachter Schaltplan des FeAp 611. Bild: Uwe Schwöbel, CC BY-SA 3.0.")

Den Schaltplan hat Uwe Schwöbel auf [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schaltplan_FeAp611.png) veröffentlicht. GU ist der Gabelumschalter, M das Mikrofon, W der Wecker.

Der erste Test blieb still. Mit einem normalen Kopfhörer war die Soundkarte laut und klar, über den Hörer kam nichts. Die Ursache war eine kalte Lötstelle am Klinkenstecker.

Gabelschalter und Wählscheibe hängen an GPIO 5 und GPIO 26. Der Gabelschalter prellt. Nach jedem Abheben und Auflegen kamen fünf bis zehn Signale in einer Sekunde, und das Programm startete Gespräche in einer Endlosschleife. Eine Entprellzeit von 200 Millisekunden hat das behoben.

![Das geöffnete Telefon von oben: die Glocke des Weckers, der Gabelschalter unter einer durchsichtigen Haube, bunte Adern und zwei von Hand rot eingekreiste Stellen auf der Platine](./ki-telefon-auf-dem-raspberry-pi-innenleben.jpg "schmal: Das Innenleben des FeTAp 611 mit Wecker, Gabelschalter und Anschlussleiste.")

Am 8. Juni um 21:02 Uhr lief das erste Gespräch über den Hörer. Im Protokoll steht es so:

```
21:02:14 INFO ▶ hookswitch lifted
21:02:14 INFO call state: idle -> dialing
21:02:18 DEBUG digit received: 1
21:02:18 INFO selected role: Hamburger
21:02:18 INFO call state: dialing -> ringback
21:02:24 INFO call state: ringback -> in_call
```

Die Eins ist Hein, der Hamburger Fischhändler, eine der neun Rollen. Er meldete sich mit „Moin moin, hier ist Hein“.

![Das orange Wählscheibentelefon FeTAp 611 mit aufgelegtem Hörer schräg von oben, in der Wählscheibe ein Schild mit den Notrufnummern 112 und 110 und einer handschriftlichen Nummer](./ki-telefon-auf-dem-raspberry-pi-fertig.jpg "schmal: Das Telefon im November, wieder zugeschraubt.")
