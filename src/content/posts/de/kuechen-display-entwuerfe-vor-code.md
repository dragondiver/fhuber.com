---
title: "Küchen-Display: eigenes Repo, Entwürfe für Figur und Wetterbilder"
description: "Am 19. Oktober bekam das Küchen-Display ein eigenes Repo. Am ersten Tag entstanden Entwürfe, eine Figur und sechs Wetterbilder, aber nichts, was auf dem Gerät läuft."
date: 2026-10-19
project: kuechen-display
---

Am 19. Oktober bekam das Küchen-Display ein eigenes Repo. Bis dahin lag die Idee als Issue im Repo von Elektra: ein 8-Zoll-Touchdisplay mit einem Raspberry Pi 5, das in der Küche zeigt, was heute ansteht.

Auf dem Gerät lief an diesem Tag noch nichts. Am Abend davor hatten Claude und ich den Ruhebildschirm besprochen. Claude zeigte drei Richtungen als HTML-Entwurf, ich wählte C: zwei Karten aus mattiertem Glas vor einem Wetterbild. Nach 80 Minuten standen 19 Kommentare im Issue, jede Festlegung einzeln.

Am 19. kamen die Bilder dazu. Für das Gesicht, das erscheint, wenn Elektra zuhört, zeigte Claude drei abstrakte Entwürfe. Meine Idee war eine gezeichnete Figur, und ich brachte eine Vorlage mit Pferdeschwanz mit, die ich mit ChatGPT erzeugt hatte. Claude zeichnete sie erst selbst nach. Dann erzeugte ein Skript aus der Vorlage über eine Bild-API vier Zustände: zuhören, nachdenken und sprechen mit halb und ganz offenem Mund. Diese Fassung habe ich genommen, weil sie auch farblich gut zum Ruhebildschirm passt.

![Viermal dieselbe gezeichnete Figur mit braunem Pferdeschwanz, orangem Oberteil und einem Ohrhörer mit orangem Ring: lächelnd, mit Blick zur Seite, mit halb offenem und mit offenem Mund](./kuechen-display-entwuerfe-vor-code-figur.jpg "Die vier Zustände der Figur: zuhören, nachdenken, sprechen.")

Danach kamen die Hintergründe: sechs Wetterlagen im selben Stil. Die Landschaft bleibt, Himmel und Licht wechseln mit dem Wetter.

![Gezeichnete Hügellandschaft mit Häusern und einem Fernsehturm in der Mitte unter dunklen Regenwolken](./kuechen-display-entwuerfe-vor-code-wetter.jpg "Die Wetterlage Regen.")

Zwischen 22:17 und 23:09 Uhr gingen elf Pull Requests durch. Die Regel, dass eine Oberfläche erst als Entwurf besprochen wird, steht seit dem ersten Commit im Repo. Auf dem Display lief der Entwurf zum ersten Mal am 29. Oktober.
