---
title: "Küchen-Display: Opus 5.6 animiert den Aufbau"
description: "Eine 3D-Animation zeigt in 32 Schritten, in welcher Reihenfolge das Gehäuse des Küchen-Displays gedruckt und zusammengebaut werden soll. Dazu eine Liste, was vor dem Druck noch offen ist."
date: 2026-12-22
project: kuechen-display
---

Heute hatte ich kurz den Überblick verloren, was noch offen ist und wie der finale Aufbau aussehen soll. Ich bat Claude um eine 3D-Animation aus unseren Plänen, Messungen und Anleitungen: in welcher Reihenfolge wir drucken und wie das Gehäuse zusammengebaut wird. Das ist das Ergebnis:

![Seite „Küchen-Display Aufbau“: das Gehäuse in seine Teile zerlegt, vorn der weiße Rahmen und das Display, links und rechts die Seiten in Holzoptik, dahinter Lautsprecherkammern, der Raspberry Pi mit Akku auf einem roten Chassis und der Rückdeckel; unten eine warm leuchtende Skala als Zeitleiste, rechts die Liste der Schritte](./kuechen-display-aufbau-animation-teile.jpg "Der erste Schritt: alle Teile auseinandergezogen.")

[Zur Animation](https://dragondiver.github.io/kuechen-display/entwuerfe/aufbau/)

Sie läuft knapp vier Minuten und hat 32 Schritte. Erst wachsen die Teile auf dem Druckbett, dann kommt der Zusammenbau, am Ende steht das Display neben dem Herd. Die Zeitleiste sieht aus wie die Skala, die ans Gehäuse kommt. Man kann zu jedem Schritt springen, das Modell drehen und mit dem Röntgenblick hineinsehen.

## Was schon feststeht

An jedem Schritt steht, ob er gedruckt, festgelegt, ein Vorschlag oder noch offen ist. Fest sind die Außenform, die [Aufnahme für die Kamera](/blog/kuechen-display-zielentwurf-und-probestuecke/) und der Platz in der Küche. Die Aufteilung in 15 Druckteile und die Verschraubung hat Claude vorgeschlagen, entschieden habe ich darüber noch nicht.

## Die Kollisionsprüfung

Die Teile baut ein Python-Skript mit build123d. Es schiebt jedes Teil auf seinem Weg ins Gehäuse und prüft an 25 Stellen, ob es irgendwo anstößt. Daraus ergibt sich zum Beispiel, dass das Display vor der Kamera in die Front muss und die Lautsprecherkammern erst hineinkommen, wenn die Oberseite verschraubt ist.

![Das offene Gehäuse liegt mit der Front nach unten auf einer grünen Arbeitsmatte; von oben gleitet das rote Chassis mit den blauen Akkuzellen und dem Raspberry Pi zwischen die beiden schwarzen Lautsprecherkammern](./kuechen-display-aufbau-animation-chassis.jpg "Das Chassis mit Pi und Akku gleitet von hinten ins Gehäuse.")

## Was noch offen ist

Unter der Animation steht eine Liste mit neun Punkten, jeder mit Link zum Issue. Als Nächstes kommt das Probestück für die Mikrofonleiste. Vor dem Chassis messe ich, wie hoch der Pi mit Akku und Kühler ist. Bisher sind 88 mm vom Foto geschätzt, und bei etwa 93 mm wäre der Platz hinter dem Display aufgebraucht.

Die Teile in der Animation sind noch keine Druckdateien. Die entstehen nach den Proben.
