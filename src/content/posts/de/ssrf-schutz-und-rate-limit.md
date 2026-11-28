---
title: "mise-en-place: SSRF-Schutz und Rate-Limit für die KI-Endpunkte"
description: "Ende Juni bekam die Rezepte-App Updates für 13 Lücken in Next.js, einen Schutz gegen SSRF im Rezept-Import und ein Rate-Limit auf fünf teuren KI-Endpunkten."
date: 2026-06-30
project: mise-en-place
---

Ende Juni ging eine Claude-Sitzung die Rezepte-App auf Sicherheit durch. Am 16. und 18. Juni hatte es schon zwei Runden mit Updates der Abhängigkeiten gegeben. Danach blieben sieben Meldungen übrig, die sich nicht ohne Bruch beheben ließen.

Am 29. Juni kamen zwei Dinge. Next.js ging von 16.2.4 auf 16.2.9, das schloss 13 Lücken, und das SDK von Anthropic wurde angehoben. Außerdem bekam der Rezept-Import einen Schutz gegen SSRF. Bevor die App eine Adresse abruft, liest sie sie: Adressen auf dem eigenen Rechner und im privaten Netz lehnt sie ab, ebenso alles außer http und https. Dass sie auch prüft, wohin ein Name auflöst und wohin eine Weiterleitung führt, kam erst am 13. September dazu.

Am 30. Juni folgte ein Rate-Limit. Zwei teure KI-Endpunkte hatten schon eines, fünf weitere nicht: der Import aus Text, aus PDF und von Webseiten, die Übersetzung und ein Scan für die Einkaufsliste. Ein angemeldeter Nutzer hätte sie in einer Schleife aufrufen und damit unbegrenzte Kosten bei Anthropic erzeugen können. Seitdem gelten für jeden dieser Endpunkte fünf Anfragen pro Minute und Nutzer.

Beim Durchsehen fielen 91 Meldungen des Linters auf, die mit Sicherheit nichts zu tun hatten. Sie wurden am selben Tag bereinigt.

Am 29. Juni blieben zwei Meldungen offen, weil es für sie noch keinen Fix gab.
