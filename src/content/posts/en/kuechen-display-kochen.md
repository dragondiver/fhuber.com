---
title: "Kitchen display: choosing a recipe and cooking step by step"
description: "From 16 to 18 November the recipe picker, the cooking view, dictation and the words “Weiter” and “Zurück” came to the kitchen display."
date: 2026-11-18
project: kuechen-display
---

From 16 to 18 November cooking came to the display. The pages for it belong to the recipe app mise-en-place. The display opens them in the kiosk the way it opens Spotify and signs in with its own account, “Küche”. The pictures here come from the drafts, with made-up recipes.

![A bright screen in two parts: on the left under “Heute Abend” a large placeholder picture and the title Kürbisrisotto, on the right a search field with an orange microphone button and eight favourites in two columns below](../de/kuechen-display-kochen-auswahl.jpg "The recipe picker in the draft from 17 November. The recipes are made up.")

On the left the picker shows what is in the weekly plan for today, and on the right the family's favourites. The microphone button dictates into the search field, without an on-screen keyboard. Dictation runs through OpenAI's transcription.

![The same screen with “Kürbis” in the search field, three hits below it and a row “Neues Rezept mit Claude” with a plus sign](../de/kuechen-display-kochen-diktat.jpg "After dictating “Kürbis” (pumpkin). The row “Neues Rezept mit Claude”, a new recipe with Claude, is a proposal and not built yet.")

A tap on a recipe opens the overview with all ingredients to get ready. If you change the servings, the page recalculates the quantities.

![On the left the recipe picture, the title and a counter showing 4 servings between minus and plus, on the right the ingredients in three groups Risotto, Ofenkürbis and Salbeibutter, at the bottom right a button “Los”](../de/kuechen-display-kochen-uebersicht.jpg "The overview before the first step, with the servings changed from 2 to 4.")

The cooking view shows one step per screen, readable from a metre away. A tap on the right goes forward, on the left back. At the top left are the ingredients the step needs. Which ones those are is assigned by a language model when a recipe is created or changed. If a recipe has several parts, each one gets a tab and remembers its step.

![On the left the list of ingredients with the first three marked by an orange dot, on the right a large digit 1 “von 4” and the sentence “Zwiebel und Knoblauch fein würfeln und in Olivenöl glasig dünsten”, three tabs at the top and a scale of tick marks at the bottom](../de/kuechen-display-kochen-schritt1.jpg "Step 1 in the cooking view.")

![The same view at step 3: “Brühe kellenweise angießen und unter Rühren garen”, below it a button “18 min starten”](../de/kuechen-display-kochen-schritt3.jpg "Step 3. The timer button exists only in the draft so far.")

Since 18 November the display listens for two words while a recipe is open, “Weiter” (next) and “Zurück” (back). The audio is evaluated on the Pi, with Vosk and a small German model, and does not leave the device. Only the word on its own counts. “Wie geht es weiter”, how does it go on, triggers nothing. This has not been measured with a real voice in the room yet.

| Situation | “Weiter” and “Zurück” |
|---|---|
| Cooking view open, display on | turns the page |
| Recipe open, display dark | only wakes it, does not turn the page |
| No recipe open | nothing, the audio is not evaluated |
| a conversation with Elektra or a dictation is running | nothing |

The draft has a dark version of the cooking view. It is not built, and whether and when it switches is open.

![The cooking view at step 3 with light text on an almost black background](../de/kuechen-display-kochen-dunkel.jpg "The cooking view in dark, in the draft.")
