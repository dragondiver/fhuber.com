---
title: "Küchen-Display: Pi, Display und Mikrofonleiste auf dem Tisch"
description: "Vom 17. Oktober bis zum 7. November kam die Hardware des Küchen-Displays zusammen: Raspberry Pi 5 mit Akku-Wächter, das 8-Zoll-Display, der erste Lauf des Ruhebildschirms und die Mikrofonleiste."
date: 2026-10-29
project: kuechen-display
---

Am 17. Oktober war die Hardware bestellt: ein Raspberry Pi 5 mit Lüfter, ein 8-Zoll-Display von Waveshare, eine Kamera mit Weitwinkel, das Mikrofon-Board reSpeaker Flex XVF3800 mit loser Leiste, zwei Lautsprecher Visaton FRS 7 und ein Akku-Aufsatz mit vier 21700-Zellen.

![Schema mit sieben Kästen: in der Mitte der Raspberry Pi 5, darunter aufgesteckt der Akku-Aufsatz, links das Display mit zwei Verbindungen (Flachband für Bild und Touch, 5 Volt über eine Stiftleiste), oben die Kamera, rechts das Mikrofon-Board an USB-A mit der Mikrofonleiste darüber und den noch nicht angeschlossenen Lautsprechern darunter](./kuechen-display-hardware-auf-dem-tisch-schema.png "Das Küchen-Display mit seinen Verbindungen.")

Der Pi lief am 21. Oktober. Am selben Tag bekam er einen Akku-Wächter. Ohne ihn läuft der Pi, bis die Zellen leer sind, und geht dann hart aus. Der Wächter liest alle zwei Sekunden die Zellspannungen und fährt den Pi herunter, wenn eine Zelle unter 3150 mV fällt und nach 60 Sekunden kein Ladegerät steckt.

![Ein Raspberry Pi 5 mit silbernem Kühlkörper und Lüfter auf einem Aufsatz mit Akkuzellen, über ihn laufen zwei orange Flachbandkabel](./kuechen-display-hardware-auf-dem-tisch-pi-stapel.jpg "schmal: Der Pi 5 mit Lüfter auf dem Akku-Aufsatz, 29. Oktober.")

Das Display lief am 29. Oktober. Erst blieb es schwarz: Es braucht zusätzlich zum Flachbandkabel 5 Volt über eine vierpolige Stiftleiste.

![Die blaue Platine auf der Rückseite des Displays, in ihr steckt ein oranges Flachbandkabel, daneben führen vier einzelne Adern in Gelb, Blau, Grün und Violett zum Pi](./kuechen-display-hardware-auf-dem-tisch-display-rueckseite.jpg "schmal: Die Rückseite des Displays mit dem Flachbandkabel und den einzelnen Adern zum Pi.")

Am selben Tag lief der Ruhebildschirm aus dem Entwurf zum ersten Mal im Kiosk-Chromium. Offen war seit dem 18. Oktober, ob der Glaseffekt auf dem Pi flüssig läuft. Gemessen wurden 56 Bilder pro Sekunde beim Blättern und 59 in Ruhe, auch während die Kamera Gesten erkennt. Die Gesten wertet der Pi selbst aus, Bilder verlassen das Gerät nicht.

![Das Display steht auf dem Schreibtisch und zeigt die gezeichnete Landschaft mit einer Glaskarte, davor der Pi-Stapel auf vier blauen Akkuzellen mit leuchtenden LEDs und links das schwarze Mikrofon-Board](./kuechen-display-hardware-auf-dem-tisch-in-betrieb.jpg "Das Display in Betrieb, davor der Pi auf den vier Akkuzellen und das Mikrofon-Board. Aufgenommen am 19. November.")

Das Mikrofon-Board kam am 7. November.


![Auf einem Schreibtisch liegt das Display flach und zeigt eine Fehlerseite des Browsers, dahinter hält ein Ständer die schmale Mikrofonleiste, daneben steht der Pi-Stapel mit der Kamera](./kuechen-display-hardware-auf-dem-tisch-display.jpg "Der Aufbau am 7. November. Das Display zeigt gerade eine Fehlerseite des Browsers.")

![Ausgepackte Teile auf einem weißen Tisch: eine schmale schwarze Leiste, eine schwarze Platine, ein Tütchen mit Stiftleisten und ein langes weißes Flachbandkabel](./kuechen-display-hardware-auf-dem-tisch-teile.jpg "schmal: Mikrofonleiste, Hauptboard, Stiftleisten und Flachbandkabel.")

![Schwarze Platine von oben mit den Beschriftungen USB-C, SPEAKER, MIC und PWR 12V, einer grünen Schraubklemme und einer leuchtenden grünen LED](./kuechen-display-hardware-auf-dem-tisch-board.jpg "schmal: Das Hauptboard des XVF3800 mit seinen Anschlüssen.")

Der Pi sieht es nur an einem USB-A-Port. An USB-C leuchtet die LED, aber es meldet sich kein Gerät. Für den Test wurde mit dem Fingernagel der Reihe nach an die vier Mikrofone geklopft. Jeder Klopfer ist auf einem anderen Kanal am lautesten, alle vier gehen also durch.

![Die schmale schwarze Mikrofonleiste zwischen zwei Fingern, von der Bauteilseite: zwei kleine goldene Mikrofone und in der Mitte die Buchse mit dem weißen Flachbandkabel](./kuechen-display-hardware-auf-dem-tisch-mikrofonleiste.jpg "schmal: Die Mikrofonleiste von der Bauteilseite, mit zwei der vier Mikrofone und der Buchse für das Flachbandkabel.")

| Klopfer | Kanal 2 | Kanal 3 | Kanal 4 | Kanal 5 |
|---|---|---|---|---|
| 1. Mikrofon | −22 | −21 | −18 | **−12** |
| 2. Mikrofon | −18 | −21 | **−15** | −18 |
| 3. Mikrofon | −19 | **−11** | −21 | −18 |
| 4. Mikrofon | **−14** | −20 | −17 | −23 |

Die Werte sind Spitzenpegel in dBFS.

![Der Aufbau schräg von oben: Pi-Stapel mit Lüfter, das Hauptboard des XVF3800 und die blaue Rückseite des Displays, verbunden mit Flachbandkabeln und Litzen, im Hintergrund der Fuß eines Halters](./kuechen-display-hardware-auf-dem-tisch-aufbau.jpg "Die Kabelwege zwischen Hauptboard, Display und Pi.")

Die Lautsprecher waren da noch nicht angeschlossen. Ihre Buchse hat 2 mm Stiftabstand, und das passende Kabel fehlte noch.
