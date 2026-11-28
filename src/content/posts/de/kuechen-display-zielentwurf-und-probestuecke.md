---
title: "Küchen-Display: Zielentwurf festgelegt, Probestücke für die Kamera gedruckt"
description: "Am 22. November stand das Aussehen des Gehäuses fest. Seitdem entsteht die Aufnahme für die Kamera als Probestück in build123d, bis zum 28. November in fünf Fassungen."
date: 2026-11-28
project: kuechen-display
---

Am 22. November habe ich das Aussehen des Gehäuses festgelegt: Entwurf O mit Holzmantel, 8-Zoll-Display und einer Skala über den Knöpfen. Dazu habe ich gesagt: „Darüber müssen wir dann nicht nochmals reden, nur wenn die Maße nicht passen.“

![Das Gehäuse achtmal vor hellblauem Grund, einmal rundherum gedreht: vorn ein weißer Rahmen um den Bildschirm mit zwei Knöpfen, Seiten und Rücken in hellem Holz mit runden Lautsprechergittern und Lüftungsschlitzen](./kuechen-display-zielentwurf-und-probestuecke-zielentwurf.jpg "Der Zielentwurf aus acht Richtungen, vom drehbaren Modell der Projektseite.")

![Vier gerade Ansichten des Gehäuses nebeneinander: von vorn, von der Seite, von hinten und von oben](./kuechen-display-zielentwurf-und-probestuecke-ansichten.jpg "Vorn, Seite, hinten, oben.")

Drei Tage vorher hatte Claude einen ersten Anlauf in Code-CAD gezeichnet, einen kantigen Keil, der vom abgenommenen Entwurf abkam. Er ist gestrichen.

Das Blender-Skript von Entwurf O ist nur eine Hülle fürs Rendern. Teile, die passen müssen, entstehen jetzt in build123d, einer CAD-Bibliothek für Python. Beim Probestück rendert ein Skript das Teil vor dem Druck als Bild, damit ein Fehler schon dort auffällt.

Angefangen hat es mit der engsten Stelle, der Kamera oben in der Front.

![Die Kamera von der Seite vor heller Fläche: eine kleine grüne Platine, darauf ein schmaler schwarzer Sockel, ein breiteres silbernes Gehäuse und obenauf der schwarze Linsentubus](./kuechen-display-zielentwurf-und-probestuecke-foto-kamera.jpg "schmal: Die Kamera von der Seite: Platine, Sockel, silbernes Gehäuse, Linsentubus.")

| Maß | gemessen | Zeichnung |
|---|---|---|
| Linsenmitte bis Steckerkante | 9,3 mm | 9,46 mm |
| Linsenmitte bis Gegenkante | 14,5 mm | 14,4 mm |
| Platinenvorderseite bis Linsenfront | 8,2 mm | 8,3 mm |
| Linsentubus, Durchmesser | 7,1 mm | 6,95 mm |
| Glasdicke des Displays am Rand, mit Schutzfolie | 1,5 bis 1,6 mm | 1,1 mm |

Die Lage der Linse stimmt mit der Zeichnung, das Glas ist dicker. Bei der ersten Messung am 22. November war die Linsenmitte nur geschätzt und lag 0,7 mm daneben, nachgemessen habe ich am 25. Gefehlt hatte in der Rechnung der Aufbau der Kamera: Unter dem silbernen Gehäuse sitzt ein schwarzer Sockel, von der Platine bis zur Oberseite des Gehäuses sind es 5,5 mm. Außerdem sitzt die Kamera schräg auf ihrer Platine. Eine Rechnung mit ein paar Zehnteln Luft taugt damit nicht als Grundlage. Es braucht den Probedruck mit echtem Display und echter Kamera.

Das Probestück ist die obere Mitte der Front mit Glasstufe und Dach. In der ersten Fassung ließ sich die Kamera nicht einlegen. Die Wände reichten bis zur Platine, auf der neben der Kamera weitere Bauteile stehen. In der zweiten liegt das silberne Gehäuse auf der Frontplatte auf.

![Das schwarze gedruckte Probestück von oben, darin liegt die grüne Kameraplatine, auf ihr ein gerändelter Metallstift, dahinter das orange Flachbandkabel des Displays](./kuechen-display-zielentwurf-und-probestuecke-foto-probe-oben.jpg "schmal: Die zweite Fassung am 25. November mit eingelegter Kamera. Der Metallstift beschwert sie, damit sie nicht aus der Fassung rutscht.")

![Das Probestück von der Seite als schwarzer Winkel, daran die Kameraplatine mit dem Metallstift obenauf, rechts daneben die Kante des Displays](./kuechen-display-zielentwurf-und-probestuecke-foto-probe-seite.jpg "Von der Seite: das Probestück als Winkel, die Kamera und die Kante des Displays.")

Die dritte Fassung vom 25. November hat zwei Stützen mit Schrauben M2, die Kamera sitzt darin noch quer. Die vierte vom 27. hat vier Stützen und die Kamera normal eingebaut. Gedruckt wurde sie am 28. November. Mit ihr war das Kamerabild unscharf, und beim Herausdrehen einer Schraube brach eine Stütze ab. Frei in der Hand stellte die Kamera scharf. Das Loch oder die Auflage ums Loch hielt die Linse fest. Die fünfte Fassung vom selben Tag hat ein größeres Loch, einen Freistich dahinter und Stützen als Kegel. Gedruckt ist sie, die Probe mit der Kamera steht noch aus.

![Das gedruckte schwarze Probestück liegt auf hellem Grund: eine Platte mit einer hochstehenden Wand, in der Mitte ein rundes Loch in einem quadratischen Rahmen, darum vier kurze Stützen mit breitem Fuß](./kuechen-display-zielentwurf-und-probestuecke-foto-fuenfte.jpg "schmal: Die fünfte Fassung, gedruckt am 28. November.")

![Vier Render des Probestücks auf weißem Grund: ein Schnitt durch die Mitte mit Kamera und Glas, der Blick von innen mit der grünen Kameraplatine, das Teil allein mit vier Stützen um ein rundes Loch, und die glatte Front mit dem Loch für die Linse](./kuechen-display-zielentwurf-und-probestuecke-probe-render.jpg "Die fünfte Fassung im CAD: Schnitt, von innen mit Kamera, das Teil allein, von vorn.")

Am 27. November änderte sich auch die Einbaulage. Geplant war die Kamera quer, damit das Gehäuse außen bleibt wie im Zielentwurf. Das Display steht aber rund 30 cm rechts vom Herd. Wer in der Herdmitte steht, ist 41 Grad seitlich. Quer sieht die Kamera 33,5 Grad nach jeder Seite, normal eingebaut 51 Grad. Sie sitzt jetzt normal, und das Dach ist 2 mm höher.

![Schema von oben: von der Kamera gehen zwei Fächer aus, ein schmaler mit 33,5 Grad je Seite und ein breiter mit 51 Grad je Seite, dazu zwei Linien bei 41 und 54 Grad nach links für die Herdmitte und das linke Herdende](./kuechen-display-zielentwurf-und-probestuecke-sichtfeld.png "schmal: Das Sichtfeld der Kamera in beiden Einbaulagen.")

![Zwei Render des Gehäuses nebeneinander, links 143 mm hoch, rechts 145 mm hoch, der Unterschied ist kaum zu sehen](./kuechen-display-zielentwurf-und-probestuecke-dach.jpg "Links das Gehäuse mit 143 mm Höhe, rechts mit 145 mm.")

Offen ist noch die Mikrofonleiste. Ihre Buchse und das Kabel sitzen auf der Bauteilseite, in die 4 mm dicke Oberseite des Entwurfs passt sie so nicht.
