---
title: "Küchen-Display: Wetter und Termine aus Home Assistant, Gespräche mit Elektra"
description: "Seit dem 15. November zeigt der Ruhebildschirm des Küchen-Displays echtes Wetter und echte Termine. Dazu kamen die Schrift Hanken Grotesk, die Apps-Seite und Gespräche mit Elektra."
date: 2026-11-15
project: kuechen-display
---

Bis Mitte November zeigte der Ruhebildschirm Platzhalter. Echt waren nur Uhr und Datum.

![Der Ruhebildschirm: links eine Glaskarte mit Uhrzeit 17:42, Datum und zwei Terminen unter „Noch heute“, rechts eine Karte mit Ort, 7 Grad und „Regen“, dahinter eine gezeichnete Landschaft im Regen mit einem Fernsehturm](./kuechen-display-wetter-termine-stimme-heute.jpg "Die Seite „Heute“, am Mac aus der Kiosk-Seite gerendert, Stand 28. November. Termine und Wetter sind erfunden.")

Am 15. November kamen die Daten dazu. An dem Tag gingen 16 Pull Requests durch, neben Wetter, Terminen und Schrift auch Spotify und die Sprachsteuerung in den Apps. Ein Dienst auf dem Pi holt das Wetter alle zehn Minuten aus Home Assistant und die Termine alle zwei Minuten. Die Termine stammen aus dem Familienkalender bei Apple, den Home Assistant per CalDAV liest. Der Zugang zum Kalender liegt bei Home Assistant.

![Schema von oben nach unten: Kalender bei Apple und Wetter von einer DWD-Station führen zu Home Assistant, von dort gehen zwei Pfeile zum Dienst auf dem Pi (Wetter alle 10 Minuten, Termine alle 2 Minuten), und der Dienst schickt Ereignisse an die Seite im Kiosk](./kuechen-display-wetter-termine-stimme-datenweg.png "schmal: Der Weg der Daten bis auf den Bildschirm.")

Jede Wetterlage hat einen Text und eines von sechs Bildern. Steht die Sonne unter dem Horizont, ersetzt das Nachtbild die trockenen Bilder. Antwortet Home Assistant nicht, bleibt der letzte Stand stehen und wird nach einer Stunde blass.

![Sechsmal dieselbe gezeichnete Hügellandschaft mit Fernsehturm in zwei Reihen: bei Sonne, unter Wolken, in gedämpftem Licht, im Regen, im Schnee und bei Nacht](./kuechen-display-wetter-termine-stimme-wetterbilder.jpg "Die sechs Wetterbilder: sonnig, wolkig, gedämpft, Regen, Schnee und Nacht.")

Auch die Schrift ist von diesem Tag. Die Entwürfe nutzten die Systemschrift von Apple, die es auf dem Pi nicht gibt. Gewählt habe ich Hanken Grotesk, sie liegt als eine Datei mit 35 kB bei.

![Der Bildschirm eine Seite weiter: links eine Glaskarte „Morgen“ mit drei Terminen, rechts eine Karte „Die Woche“ mit den Tagen Dienstag bis Freitag und ihren Terminen](./kuechen-display-wetter-termine-stimme-morgen.jpg "Die Seite „Morgen“ mit der Woche, ebenso gerendert und mit erfundenen Terminen.")

Am 8. November sprach das Display zum ersten Mal mit Elektra, im Tischtest am Schreibtisch. Ein Tipp aufs Mikrofon startet das Gespräch, und die Figur zeigt, ob sie zuhört, nachdenkt oder spricht. Der Ton vom Mikrofon-Board geht an denselben Dienst im Haus, an dem auch Elektra hängt, und die Antwort kommt als Ton zurück. Elektra kann dabei die Seiten wechseln und seit dem 15. November Apps öffnen.

![Schema mit vier Kästen: Das Küchen-Display schickt Ton an die Bridge, einen Dienst im Haus, und bekommt Ton und Befehle zurück. Elektra, das Sprachgerät, hängt an derselben Bridge, und die Bridge spricht mit einem Sprachmodell](./kuechen-display-wetter-termine-stimme-stimme.png "schmal: Der Weg der Stimme.")

![Der Ruhebildschirm wie oben, unten rechts in einem hellen Kreis die gezeichnete Figur mit Pferdeschwanz, die lächelt, darunter ein leuchtendes Mikrofon](./kuechen-display-wetter-termine-stimme-zuhoeren.jpg "Elektra hört zu, ebenso gerendert.")

Die Apps liegen eine Seite weiter: Rezepte, News, Spotify, YouTube, Browser, Timer. Spotify öffnet den Web-Player.

![Sechs Kacheln in zwei Reihen vor der gezeichneten Landschaft bei Nacht: Rezepte in Orange, daneben News, Spotify, YouTube, Browser und Timer in dunklem Glas](./kuechen-display-wetter-termine-stimme-apps.jpg "Die Apps-Seite, aufgenommen am Gerät am 17. November.")
