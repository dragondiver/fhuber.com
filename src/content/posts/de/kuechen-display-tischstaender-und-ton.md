---
title: "Küchen-Display: ein gedruckter Tischständer und der erste Ton aus den Lautsprechern"
description: "Am 22. November standen Display, Kamera, Mikrofone und Lautsprecher in einem gedruckten Tischständer, und die Lautsprecher liefen zum ersten Mal am Mikrofon-Board."
date: 2026-11-22
project: kuechen-display
---

Für den Tischtest brauchten Display, Kamera, Mikrofonleiste und Lautsprecher einen Halter, in dem sie ungefähr so zueinander stehen wie später im Gehäuse. Er entstand als Blender-Skript und kam in zwei Teilen aus dem Bambu Lab A1.

![Der gedruckte Ständer auf dem Schreibtisch von oben: ein schwarzer Sockel mit dem schräg stehenden Display und zwei Lautsprechern dahinter, obenauf eine weiße Leiste mit der Kamera und der schwarzen Mikrofonleiste, beide mit Gummibändern gehalten, dahinter das Mikrofon-Board mit grüner LED und ein USB-Messgerät](./kuechen-display-tischstaender-und-ton-foto-oben.jpg "Der gedruckte Ständer im Tischtest. Kamera und Mikrofonleiste halten mit Gummibändern.")

![Zwei Render eines grauen Ständers vor dunklem Grund: links von vorn mit dem schräg stehenden schwarzen Display, rechts von hinten mit zwei runden Bechern auf der Bodenplatte und einer Leiste oben quer](./kuechen-display-tischstaender-und-ton-vorn-hinten.jpg "Der Tischständer in der Vorschau des Skripts, von vorn und von hinten.")

Der Sockel hat eine Rinne, in der das Display mit 75 Grad an zwei Stützen lehnt, und dahinter zwei Becher für die Lautsprecher, die Membran nach oben. Die Leiste steckt auf zwei Zapfen und trägt die Kamera und die Mikrofone. Gedruckt ist die Leiste in PLA Matte und der Sockel in PLA Basic. Die Anleitung sieht 0,2 mm Schichthöhe und 15 Prozent Füllung vor, ohne Stützen. Die Maße von Display, Mikrofonleiste und Lautsprechern sind am 19. November an den Teilen gemessen.

![Der Ständer von der Seite: eine schräge Stütze mit der Leiste obenauf, dahinter auf der Bodenplatte zwei niedrige runde Becher](./kuechen-display-tischstaender-und-ton-seite.jpg "schmal: Von der Seite: die Stütze mit 75 Grad und die Becher für die Lautsprecher.")

Die Lautsprecher strahlen im Ständer nach oben, im Gehäuse später zur Seite. Für die Echounterdrückung ist der Ständer damit der härtere Fall.

![Der Aufbau schräg von oben: das Display lehnt im schwarzen Sockel, auf der weißen Leiste sitzen die Kamera und die Mikrofonleiste, dahinter liegen die Lautsprecher mit der Membran nach oben, links daneben steht ein kleines rundes Gerät mit einer Strichfigur auf dem Display](./kuechen-display-tischstaender-und-ton-foto-seite.jpg "Der Aufbau von der anderen Seite. Links steht Elektra.")

Am 22. November hingen die zwei Lautsprecher zum ersten Mal am Mikrofon-Board, in Reihe und nur über USB versorgt. Offen war seit dem 7. November, ob der Verstärker ohne eigenes Netzteil läuft. Bei normaler Lautstärke läuft er.

![Ein kleiner runder Lautsprecher von hinten auf dem Schreibtisch: grauer Magnet mit dem Aufdruck „Visaton FRS 7, 4 Ohm“, darunter der schwarze quadratische Flansch und zwei Lötfahnen](./kuechen-display-tischstaender-und-ton-foto-lautsprecher.jpg "schmal: Einer der zwei Visaton FRS 7.")

| Lage | Strom am USB-Messgerät |
|---|---|
| Ruhe | rund 0,17 A |
| Dauerton, 20 Sekunden, mittlere Lautstärke | höchstens 0,20 A |
| Ton, vier Sekunden, voll aufgedreht | 0,635 A in der Spitze |
| gewählte Einstellung, zehn Dezibel darunter | nicht abgelesen |

Voll aufgedreht verzerrt der Ton hörbar. Ob das am Verstärker an 5 Volt liegt oder an den offen stehenden Lautsprechern, ist nicht geklärt. Die 0,635 A liegen über den 600 mA, die der Pi 5 für alle USB-Ports zusammen vorsieht. Abgeschaltet hat er in den vier Sekunden nicht. Zehn Dezibel darunter klingt der Ton sauber und ist laut genug für die Küche. Dort steht der Regler jetzt.

PipeWire rechnet seine Prozente kubisch um. 15 Prozent sind 49 Dezibel leiser und nicht zu hören, 60 Prozent sind 13 Dezibel leiser. Der Schieber am Display geht deshalb von 0 bis 100 und wird auf 35 bis 100 Prozent umgerechnet, 0 ist stumm.

![Diagramm: eine Kurve von minus 60 Dezibel bei 10 Prozent bis 0 Dezibel bei 100 Prozent, mit sieben Punkten von minus 49 Dezibel bei 15 Prozent bis 0 bei 100; der Bereich von 35 bis 100 Prozent ist als Bereich des Schiebers farbig hinterlegt](./kuechen-display-tischstaender-und-ton-kurve.png "schmal: Die Umrechnung von PipeWire-Prozent in Dezibel am Regler. Die Punkte sind die Stufen aus dem Test.")

![Das Display steht im schwarzen Ständer und zeigt den Ruhebildschirm: links 16:36 Uhr, Sonntag, 22. November, darunter ein Schloss und „Termine ausgeblendet“, rechts 4 Grad und „Bedeckt“, am rechten Rand ein senkrechter Schieber](./kuechen-display-tischstaender-und-ton-foto-display.jpg "Das Display im Ständer am 22. November. Am rechten Rand sitzt der Schieber, die Termine sind gesperrt.")

Danach ein Gespräch mit Elektra über die Lautsprecher. Sie hat mich vom Tisch, aus zwei bis drei und aus vier bis fünf Metern verstanden und sich selbst nicht gehört. Mit Musik im Raum verstand sie ebenfalls alle Sätze. Auf die Frage, ob sie Musik höre, antwortete sie: „Nein, ich höre hier keine Musik.“

Mit einem Podcast im Raum ging es schief. Sprache aus dem Podcast wurde als meine mitgeschrieben, Elektra antwortete zuerst darauf, und zwei meiner Fragen blieben ohne Antwort. Nicht geprüft ist außerdem das Unterbrechen mitten in einer Antwort.
