---
title: "Shopping list: a function adds up the quantities"
description: "The mise-en-place shopping list got its sums wrong as long as a language model added up the quantities. Since 11 May a function does it."
date: 2026-05-11
project: mise-en-place
---

The shopping list in mise-en-place comes from the weekly plan. The app takes the ingredients of all planned meals, scales them to the servings and merges them. In the first version the model did the merging alone: ingredients in, finished list out.

Three things went wrong. 100 g and 0.5 kg did not add up to 600 g every time. Items with a unit the code did not know got caught in a filter and went missing without a message. "Tomate" and "Tomaten", singular and plural of tomato, showed up as two lines.

Since 11 May the list has two stages. The model now sees only the names, without quantities. It merges singular, plural and synonyms and assigns each ingredient a category. Then a pure function, `convertAndAggregate`, does the arithmetic: grams with kilograms, millilitres with litres, switching to the larger unit from 1000 up. An unknown unit becomes "piece" and stays on the list. The function has unit tests that need no mocks.

That same day the prompt had to learn that canned ingredients are something different from fresh ones.

I now keep this split in all my projects. The model judges and extracts, code calculates and keeps the state.
