---
title: "Recipe suggestions on the phone for mise-en-place"
description: "On 4 June the interface was added through which the recipe app accepts recipes that Claude suggested during a conversation on the phone."
date: 2026-06-04
project: mise-en-place
---

On the evening of 4 June a second interface for the phone was added to the code of the recipe app. For two days the first one had been adding items to the shopping list, and the new one accepts whole recipes.

On the handset it sounds like this today: “Schlag mir was für Pasta mit Spinat vor”, suggest something for pasta with spinach. The phone has Claude write a complete recipe and reads out a summary. On “Mit Knoblauch”, with garlic, the recipe is revised, and on “Ja, speicher”, yes, save it, it is in mise-en-place.

Two models work behind this. The Realtime API from OpenAI holds the conversation, and Claude writes the recipe and delivers it as a structured object that follows a fixed schema. On 4 June there were three tools: suggest, confirm, discard. In August a fourth one for revising was added.

In the app a recipe from the phone takes the same path as one that was typed in. Tags and ingredients are created, and the nutritional values are estimated afterwards.
