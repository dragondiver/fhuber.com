---
title: "Einkaufsliste: Eine Funktion addiert die Mengen"
description: "Die Einkaufsliste von mise-en-place hat sich verrechnet, solange ein Sprachmodell die Mengen addierte. Seit dem 11. Mai rechnet eine Funktion."
date: 2026-05-11
project: mise-en-place
---

Die Einkaufsliste von mise-en-place entsteht aus dem Wochenplan. Die App nimmt die Zutaten aller geplanten Mahlzeiten, rechnet sie auf die Portionen um und fasst sie zusammen. Das Zusammenfassen machte in der ersten Fassung das Modell allein: Zutaten hinein, fertige Liste heraus.

Dabei gingen drei Dinge schief. 100 g und 0,5 kg ergaben nicht jedes Mal 600 g. Posten mit einer Einheit, die der Code nicht kannte, blieben in einem Filter hängen und fehlten ohne Meldung. „Tomate“ und „Tomaten“ standen als zwei Zeilen auf der Liste.

Seit dem 11. Mai hat die Liste zwei Stufen. Das Modell sieht nur noch die Namen, ohne Mengen. Es führt Singular, Plural und Synonyme zusammen und ordnet jede Zutat einer Kategorie zu. Danach rechnet eine reine Funktion, `convertAndAggregate`: Gramm mit Kilogramm, Milliliter mit Liter, ab 1000 in die größere Einheit. Eine unbekannte Einheit wird zu „Stück“ und bleibt auf der Liste. Die Funktion hat Unit-Tests, die ohne Attrappen auskommen.

Noch am selben Tag musste der Prompt lernen, dass Zutaten aus der Dose etwas anderes sind als frische.

Die Trennung gilt inzwischen in allen meinen Projekten. Das Modell urteilt und liest heraus, Code rechnet und führt den Zustand.
