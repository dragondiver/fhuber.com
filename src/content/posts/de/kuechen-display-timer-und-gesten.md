---
title: "Küchen-Display: Timer, flache Hand und Wischen"
description: "Seit dem 16. Dezember stellt Elektra Timer, und das Küchen-Display läutet selbst. Ausmachen geht per Tipp, mit der flachen Hand vor der Kamera oder mit „Timer aus“. Durch die Schritte eines Rezepts blättert man mit einer Wischbewegung."
date: 2026-12-16
project: kuechen-display
---

Seit dem 16. Dezember stellt Elektra am Küchen-Display Timer. Am selben Tag hat die Kamera über dem Display eine feste Aufgabe bekommen.

## Timer stellen

„Hey Elektra, stell einen Timer auf zwei Minuten für die Nudeln.“ Elektra ruft dafür das Werkzeug `timer_stellen` auf, mit der Dauer und einem Namen. Das Sprachmodell reicht nur die Zahlen durch, das Ende rechnet der Code aus. Auf „Wie lange noch?“ fragt Elektra den Stand mit `timer_abfragen` ab, und mit `timer_loeschen` löscht sie einen Timer.

Die Timer führt die Bridge, die auf einem zweiten Raspberry Pi läuft, in einer kleinen SQLite-Datenbank. Sie überstehen einen Neustart. Ein Timer gehört dem Gerät, an dem er gestellt wurde, und läutet nur dort. Ein Nudel-Timer aus der Küche klingelt also nicht im Studio. Je Gerät gehen höchstens acht Timer, jeder bis 24 Stunden. Ein Timer mit gleichem Namen ersetzt den laufenden.

Auf der Seite „Heute“ erscheint eine kleine Karte unter dem Wetter. Sie zählt in ganzen Minuten, „noch 12 min“, in der letzten Minute in Sekunden. Die Anzeige springt nur, wenn sich die Zahl ändert. Dauernde Bewegung wollte ich in der Küche nicht haben.

![Seite „Heute“ am Küchen-Display: links Uhrzeit 17:47, Mittwoch, 16. Dezember, keine Termine mehr; rechts oben das Wetter, darunter eine Karte „Timer“ mit der Zeile „Nudeln, noch 13 min“](./kuechen-display-timer-und-gesten-karte.jpg "Ein Timer auf der Seite „Heute“, 16. Dezember.")

## Wenn er abläuft

Ist die Zeit um, läutet das Display einen Weckerton. Den spielt der Pi selbst, er läutet also auch, wenn die Bridge gerade nicht erreichbar ist. Die Karte bekommt einen weißen Rand und zeigt „fertig“. Elektra sagt einmal an: „Der Timer Nudeln ist abgelaufen.“ Der Ton läuft höchstens zwei Minuten.

Ausmachen geht auf drei Wegen:

- ein Tipp auf die Karte
- die flache Hand vor der Kamera
- „Timer aus“, ohne „Hey Elektra“ davor

Für „Timer aus“ hört ein zweiter Vosk-Erkenner auf dem Pi zu, aber nur, solange der Wecker läutet. Er hat eine eigene, sehr kleine Grammatik. Es zählt nur „Timer aus“ oder „aus“ für sich allein. „Aus“ mitten in einem Satz löst nichts aus. Spricht Elektra gerade, hört er nicht zu. Der Ton bleibt dabei auf dem Pi, wie schon bei „Weiter“ und „Zurück“.

Die Elektra im runden Gehäuse im Studio hat kein Display zum Antippen. Dort spielt die Bridge einen kurzen Piepton und die Ansage, danach ist der Timer erledigt.

## Die Kamera läuft jetzt immer

Bisher lief der Kameradienst nur zum Testen. Seit dem 16. Dezember startet er mit dem Pi und läuft dauerhaft. Die Bilder verlassen den Pi nicht. MediaPipe wertet sie im selben Prozess aus, gespeichert oder verschickt wird nichts. Weiter geht nur, welche Geste erkannt wurde, an den Küchen-Dienst auf demselben Pi.

Die flache Hand erkennt eine eigene Regel aus den 21 Punkten, die MediaPipe für eine Hand liefert. MediaPipes eigene Geste „Open_Palm“ hat eine seitlich gehaltene flache Hand im Test nur in 7 von 47 Bildern erkannt. Die Finger müssen gestreckt sein und nach oben zeigen, und die Hand muss 0,6 Sekunden ruhig bleiben. Eine Hand, die flach auf dem Tisch liegt, zählt nicht. Läutet ein Timer, beendet die flache Hand zuerst den Alarm. Spricht Elektra, unterbricht sie sie.

## Wischen blättert im Rezept

Eine zügige Bewegung quer vor der Kamera ist ein Wischer: 0,28 Bildbreiten in höchstens einer Viertelsekunde. Das Ausholen davor ist langsamer und zählt nicht. Auf den Kiosk-Seiten blättert ein Wischer zwischen „Heute“, „Morgen“ und den Apps. Ist ein Rezept in der [Koch-Ansicht](/blog/kuechen-display-kochen/) offen, blättert er dort die Schritte, nach links gewischt vor, nach rechts zurück. Das ist derselbe Weg wie bei „Weiter“ und „Zurück“: Der Küchen-Dienst stellt einen Befehl bereit, die Browser-Erweiterung im Kiosk holt ihn und schickt der Koch-Ansicht einen Pfeil nach rechts oder links.

Damit nicht jede Handbewegung in der Küche blättert, gibt es zwei Regeln:

- Nur eine nahe Hand zählt. Gemessen wird der mittlere Abstand vom Handgelenk zu den vier Fingeransätzen, in Bildhöhen. Hände an Maus und Tastatur lagen bei 0,07 bis 0,13, eine Hand nah vor der Kamera bei 0,17 bis 0,28. Die Grenze steht auf 0,15.
- Zwei Sekunden nach einem Wischer gibt es keinen Stopp. Eine Hand, die zwischen zwei Wischern kurz flach innehält, hält also nichts an.
