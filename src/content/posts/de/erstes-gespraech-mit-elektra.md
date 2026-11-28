---
title: "Elektra: Sprachgerät mit ESP32-S3 und rundem Display"
description: "Ein ESP32-S3 mit rundem Display wird zum Sprachgerät fürs Wohnzimmer. Am 5. September hat es zum ersten Mal geantwortet."
date: 2026-09-05
project: elektra
---

Das dritte Gerät ist ein kleiner Zylinder mit rundem Bildschirm, ein Waveshare ESP32-S3 mit Mikrofon und Lautsprecher. Es soll im Wohnzimmer stehen und das können, was das Telefon kann, ohne dass man einen Hörer abhebt.

Auf dem Gerät läuft die offene Firmware xiaozhi-esp32. Sie spricht ein eigenes Protokoll über WebSocket und schickt Audio als Opus. Der Server dafür ist bei mir eine eigene Bridge in Python auf dem Raspberry Pi. Sie nimmt die Opus-Pakete des Geräts an, wandelt sie in PCM und reicht sie an die OpenAI Realtime API weiter, die Antwort geht denselben Weg zurück.

Am 4. September hing das Gerät an der Bridge und gab als Echo zurück, was man sagte. Am 5. September antwortete zum ersten Mal das Modell. Davor lagen Rückkopplungen. Das Gerät hörte seinen eigenen Lautsprecher und fiel sich ins Wort. Geholfen haben ein Noise-Gate, eine Sperre während des Nachhalls und eine höhere Schwelle für die Spracherkennung.

![Das Gerät am 5. September 2026 auf dem Laptop, am USB-Kabel, auf dem Bildschirm ein kleines gelbes Gesicht](./erstes-gespraech-mit-elektra-schreibtisch.jpg "5. September 2026. Das Gerät wartet, auf dem Bildschirm ein gelbes Gesicht.")

Noch am selben Tag wurde aus dem Versuch ein Paket mit Tests, in denen ein falsches Gerät mit einem falschen OpenAI spricht, und das erste Werkzeug kam dazu: Home Assistant, um Geräte im Haus aufzulisten und zu schalten.

Einen Tag später baute ich die Firmware selbst, mit eigenem Wake-Word. Seit dem 12. September hört das Gerät auf „Elektra“, sagt „Hi“ und zeigt seinen Zustand als Ring. Wenn es schläft, steht dort der Mond.

![Der Bildschirm am 12. September 2026: ein heller Ring am Rand und der Vollmond in der Mitte](./erstes-gespraech-mit-elektra-mond.jpg "12. September 2026. Ring für den Zustand, Mond für den Schlaf.")
