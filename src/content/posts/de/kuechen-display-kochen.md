---
title: "Küchen-Display: Rezept wählen und Schritt für Schritt kochen"
description: "Vom 16. bis 18. November kamen Rezeptauswahl, Koch-Ansicht, Diktat und die Wörter „Weiter“ und „Zurück“ aufs Küchen-Display."
date: 2026-11-18
project: kuechen-display
---

Vom 16. bis 18. November kam das Kochen aufs Display. Die Seiten dafür gehören zur Rezepte-App mise-en-place. Das Display öffnet sie im Kiosk wie Spotify und meldet sich mit einem eigenen Konto „Küche“ an. Die Bilder hier stammen aus den Entwürfen, mit erfundenen Rezepten.

![Zweigeteilter heller Bildschirm: links unter „Heute Abend“ ein großes Platzhalterbild und der Titel Kürbisrisotto, rechts ein Suchfeld mit orangem Mikrofon-Knopf und darunter acht Favoriten in zwei Spalten](./kuechen-display-kochen-auswahl.jpg "Die Rezeptauswahl im Entwurf vom 17. November. Die Rezepte sind erfunden.")

Die Auswahl zeigt links, was heute im Wochenplan steht, und rechts die Favoriten der Familie. Der Mikrofon-Knopf diktiert ins Suchfeld, ohne Bildschirmtastatur. Das Diktat läuft über die Transkription von OpenAI.

![Derselbe Bildschirm, im Suchfeld steht „Kürbis“, darunter drei Treffer und eine Zeile „Neues Rezept mit Claude“ mit einem Pluszeichen](./kuechen-display-kochen-diktat.jpg "Nach dem Diktat „Kürbis“. Die Zeile „Neues Rezept mit Claude“ ist ein Vorschlag und noch nicht gebaut.")

Ein Tipp auf ein Rezept öffnet die Übersicht mit allen Zutaten zum Bereitstellen. Ändert man die Portionen, rechnet die Seite die Mengen um.

![Links das Rezeptbild, der Titel und ein Zähler mit 4 Portionen zwischen Minus und Plus, rechts die Zutaten in drei Gruppen Risotto, Ofenkürbis und Salbeibutter, unten rechts ein Knopf „Los“](./kuechen-display-kochen-uebersicht.jpg "Die Übersicht vor dem ersten Schritt, die Portionen von 2 auf 4 gestellt.")

Die Koch-Ansicht zeigt einen Schritt pro Bildschirm, lesbar aus einem Meter Abstand. Rechts tippen blättert vor, links zurück. Links stehen oben die Zutaten, die der Schritt braucht. Welche das sind, ordnet ein Sprachmodell zu, wenn ein Rezept angelegt oder geändert wird. Hat ein Rezept mehrere Teile, bekommt jeder einen Reiter und merkt sich seinen Schritt.

![Links die Zutatenliste, die ersten drei Zutaten mit orangem Punkt markiert, rechts groß die Ziffer 1 „von 4“ und der Satz „Zwiebel und Knoblauch fein würfeln und in Olivenöl glasig dünsten“, oben drei Reiter, unten eine Skala aus Strichen](./kuechen-display-kochen-schritt1.jpg "Schritt 1 in der Koch-Ansicht.")

![Dieselbe Ansicht bei Schritt 3: „Brühe kellenweise angießen und unter Rühren garen“, darunter ein Knopf „18 min starten“](./kuechen-display-kochen-schritt3.jpg "Schritt 3. Den Knopf für den Timer gibt es bisher nur im Entwurf.")

Seit dem 18. November hört das Display bei offenem Rezept auf zwei Wörter, „Weiter“ und „Zurück“. Der Ton wird auf dem Pi ausgewertet, mit Vosk und einem kleinen deutschen Modell, und verlässt das Gerät nicht. Es zählt nur das Wort für sich allein. „Wie geht es weiter“ löst nichts aus. Mit echter Stimme im Raum ist das noch nicht gemessen.

| Lage | „Weiter“ und „Zurück“ |
|---|---|
| Koch-Ansicht offen, Display an | blättert |
| Rezept offen, Display dunkel | weckt nur, blättert nicht |
| kein Rezept offen | nichts, der Ton wird nicht ausgewertet |
| ein Gespräch mit Elektra oder ein Diktat läuft | nichts |

Im Entwurf gibt es eine dunkle Fassung der Koch-Ansicht. Gebaut ist sie nicht, und ob und wann umgeschaltet wird, ist offen.

![Die Koch-Ansicht bei Schritt 3 mit heller Schrift auf fast schwarzem Grund](./kuechen-display-kochen-dunkel.jpg "Die Koch-Ansicht in Dunkel, im Entwurf.")
