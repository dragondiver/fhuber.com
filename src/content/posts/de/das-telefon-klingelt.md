---
title: "Klingel fürs KI-Telefon: H-Brücke und 25 Hz"
description: "Der Wecker im FeTAp 611 braucht 25 Hertz Wechselspannung. Seit dem 29. Juli bekommt er sie vom Raspberry Pi."
date: 2026-07-29
project: ki-telefon
---

Sprechen konnte das Telefon seit Juni, klingeln nicht. Der Wecker im FeTAp 611 ist polarisiert: In der Spule sitzt ein Permanentmagnet, der Klöppel bewegt sich nur, wenn die Spannung die Richtung wechselt. Gleichstrom gibt ein einzelnes Klicken.

Die Schaltung dafür ist eine H-Brücke L298N an drei GPIO-Pins und ein Step-up-Wandler MT3608, der aus den 5 V des Raspberry Pi etwa 27 V macht. Die Brücke polt die Spule 25-mal in der Sekunde um. 25 Hz war die Rufwechselspannung der Post, und auf die ist der Wecker mechanisch abgestimmt. Mit den 10 Hz der Vorlage klingt er schlechter.

Lange blieb er trotzdem stumm, obwohl das Messgerät 26 V anzeigte. Die Brücke lief mit 50 Prozent PWM, davon bleiben effektiv rund 13 V, und durch die 1654 Ohm der Spule fließen dann nur 8 mA. Bei vollem Tastgrad sind es 16 mA, und der Wecker schlägt an. Davor war der Pi beim Messen am Aufbau mehrmals hart abgestürzt, weil im Leistungspfad zwischen Wandler und Brücke ein Kurzschluss entstand. Seitdem trenne ich den Leistungspfad vom Pi, bevor ich messe.

Dazwischen lag ein Umweg. Ein Compute Module 5 auf einem Waveshare-Board sollte den Pi 5 ersetzen, weil es besser ins Gehäuse passt. Es war defekt und ging am 26. Juli zurück.

Seit dem 29. Juli klingelt das Telefon beim Start und kann von sich aus anrufen. Am 2. August kam ein systemd-Dienst dazu, der es nach dem Booten startet. Die Ziffer 0 fährt den Pi herunter.
