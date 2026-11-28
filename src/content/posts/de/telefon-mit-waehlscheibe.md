---
title: "KI-Telefon: ein FeTAp 611 an der OpenAI Realtime API"
description: "Ein FeTAp 611 von Kleinanzeigen, die OpenAI Realtime API und am ersten Abend ein Werkzeug für die Einkaufsliste."
date: 2026-06-02
project: ki-telefon
---

Am 2. Juni begann das zweite Projekt, ein altes Wählscheibentelefon (FeTAp 611), an dem man mit einer KI spricht. Die Vorlage ist das KI-Telefon aus dem Make-Magazin 2/26: Hörer abheben, Freizeichen, eine Ziffer wählen, und es meldet sich eine von neun Rollen. Das Telefon habe ich bei Kleinanzeigen gefunden und gekauft.

![Das geöffnete FeTAp 611 auf dem Schreibtisch: Wecker, Wählscheibe und Platine im orangen Gehäuse, rechts die abgenommene Haube](./telefon-mit-waehlscheibe-offen.jpg "Das FeTAp 611 ohne Haube: Wählscheibe, Wecker, Platine.")

Am Vormittag entstanden Spec und Plan, danach baute Claude Code das Gerüst in einer Stunde. Es ist Python mit asyncio: eine WebSocket-Sitzung zur OpenAI Realtime API, Audio über sounddevice als PCM16 mono mit 24 kHz. Das ist das Format der API, es braucht also kein Resampling. Gabelschalter und Wählscheibe sind Protokolle mit je zwei Implementierungen. Auf dem Mac ist die Leertaste der Hörer und die Zifferntasten sind die Wählscheibe, auf dem Raspberry Pi kamen sechs Tage später GPIO 5 und GPIO 26 dazu.

Der Nachmittag ging für Fehler drauf, die erst beim Sprechen auffallen. Die Begrüßung hing hinter dem Rufton in der Warteschlange. Am Mac hörte das Mikrofon den Lautsprecher, und die KI unterbrach sich selbst. Dort läuft das Gespräch seitdem im Halbduplex, im Telefonhörer ist das nicht nötig.

![Die Wählscheibe des FeTAp 611 auf dem Unterteil, in der Mitte das alte Schild mit Notrufnummern](./telefon-mit-waehlscheibe-scheibe.jpg "schmal: Die Wählscheibe mit dem alten Notruf-Schild.")

Über die Vorlage hinaus geht ein Werkzeug namens `delegate_task`. Es schreibt eine Aufgabe in eine SQLite-Tabelle, die später Agenten abarbeiten sollen. Am Abend bekam mise-en-place eine Schnittstelle mit Bearer-Token und das Telefon ein zweites Werkzeug, `add_shopping_item`. Seitdem kann man am Telefon sagen, was auf die Einkaufsliste soll.
