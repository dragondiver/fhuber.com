---
title: "Elektra: Dictating a shopping list"
description: "Since 15 December, Elektra takes a whole shopping list in one go, reads it back and, after a “Ja” (yes), adds it to mise-en-place. A language model picks out the items; the code checks amounts and units."
date: 2026-12-16
project: elektra
---

Until now Elektra took one item at a time: “Put milk on the shopping list.” For the weekly shop that is too slow. So since 15 December there is a dictation mode, on the round device in the studio and on the kitchen display alike.

## How a dictation goes

“Elektra, Einkaufsliste” (shopping list) starts it. “Einkaufsliste machen”, “Ich sag dir, was fehlt” (I'll tell you what's missing) and “Lass uns eine Einkaufsliste erstellen” (let's make a shopping list) work too. The bridge recognises these fixed phrases itself, without a language model. It compares the text ignoring case and punctuation. A question like “Was steht auf der Einkaufsliste?” (what is on the shopping list?) does not start a dictation, and neither does a single item.

Elektra says “Ich höre zu.” (I'm listening) and then goes quiet. I list what is missing, in whole sentences and in any order: “Zwei Pfund Kartoffeln, Milch, nein, Hafermilch, und sechs Eier” (two pounds of potatoes, milk, no, oat milk, and six eggs). Side conversations in the kitchen are fine. At the end I say “fertig” (done).

Elektra answers right away with “Moment, ich schau, was ich habe.” (one moment, I'll see what I have) and after a few seconds reads out:

> Ich trage ein: 1 Kilo Kartoffeln, Hafermilch, 6 Eier. Soll ich das eintragen?

(I'll add: 1 kilo of potatoes, oat milk, 6 eggs. Shall I add that?)

On “Ja” the items go into the active shopping list in mise-en-place; on “Nein” nothing is added. After that Elektra goes back to sleep. Changes work as well: “ohne Milch” (without milk), “nur zwei Joghurt” (only two yoghurts), “dazu Brot” (plus bread). She then reads out the new list and asks again.

The dictation also ends after 30 seconds without recognised speech, after five minutes, or with a tap on the display.

## On the kitchen display the list grows along

On the kitchen display the list is on screen during the dictation. After each chunk of recording, the bridge recalculates the items from everything said so far and sends them to the display. That is why “Milch, nein, Hafermilch” counts even when the correction only comes in the next chunk. While Elektra reads the list out, it waits there for my “Ja” or “Nein”. After that it disappears.

## Who does what

![Flow as boxes from top to bottom: microphone on the device, bridge cuts chunks of up to 7 s, gpt-transcribe, text model with name, quantity and unit, code checks unit, quantity and pounds, read-back via TTS in Elektra's voice, after “Ja” mise-en-place. From the code an arrow goes sideways to the kitchen display, where the list grows after each chunk](../de/elektra-einkaufsliste-diktieren-weg-en.png "schmal: The path of a dictation. Orange is what happens only after the check in code.")

While I dictate, GPT-Live, the language model behind Elektra's voice, is not involved at all. The bridge closes the session as soon as “Ich höre zu.” has been spoken and opens it again only for the read-back. Then Live listens for my answer and for changes. Live is billed by the minute, $0.05 per minute, and a session that listens for five minutes would have cost $0.25. That is more than ten times the cost of transcription.

Instead the bridge collects the sound from the microphone and cuts it into chunks of at most seven seconds. The cut falls in the quietest gap between five and seven seconds. If a pause of 1.2 seconds follows at least 2.5 seconds of speech, it cuts right there, so that a “fertig” is recognised quickly. Each chunk goes to `gpt-transcribe`. Chunks that are completely silent are not sent at all.

A small text model pulls the items out of the transcript, with name, amount and unit. It also says what it left out on purpose. “Aus dem Keller eine Flasche Rotwein” (a bottle of red wine from the cellar) is about fetching, not buying. Before her question, Elektra then says “Nicht aufgenommen: Rotwein aus dem Keller.” (not included: red wine from the cellar). If I want it after all, I say “dazu Rotwein” (plus red wine).

Everything that looks like arithmetic is then done by the code:

- The unit must be one the shopping list knows.
- The amount must be a number above 0 and at most 10,000.
- The code converts “Pfund” (pound): 1 Pfund is 500 g, and from 1000 g it becomes kilos. “Zwei Pfund Kartoffeln” becomes “1 Kilo Kartoffeln”.
- If amount or unit do not fit, Elektra reads the item out as “Kartoffeln, Menge unklar” (potatoes, amount unclear). Without a correction, “1 Stück” (1 piece) goes into the list.
- She does not accept more than 30 items.

So the model only passes amount and unit on raw, also when something is changed. The shopping list has had the same split since May, and [a function adds up the amounts there](/en/blog/modell-benennt-code-rechnet/).

The bridge reads the list out itself, with OpenAI TTS and the same voice as Live, so that it sounds like Elektra. If the TTS does not answer within eight seconds, the local Piper on the Pi speaks.

## The code decides on Ja and Nein

A plain “Ja” or “Nein” to the waiting list is not put to a model. The bridge has two fixed word lists. Yes is, for example, “ja”, “ja bitte”, “genau” (exactly), “passt” (fine) and “trag ein” (add it). No is “nein”, “nee”, “nö”, “nicht eintragen” (don't add) and “vergiss es” (forget it). “Okay” and “gut” (good) do not count, they are too ambiguous. It has to be the whole utterance: “Ja, aber ohne Milch” (yes, but without milk) is a change and goes to Live.

After the word, the bridge waits one second to see whether more follows. The transcript splits sentences after an 800 ms pause, and “Ja.” and “Aber ohne Milch.” would otherwise become two lines. If a second line comes, Live decides.

Items are added with `add_shopping_item`, the same tool the AI phone uses to put items on the list. If mise-en-place has no active shopping list at the moment, Elektra says so and adds nothing.

## What a dictation costs

A three-minute dictation costs about $0.07: the transcription at around $0.0045 per minute, one minute of Live while the list is read out and waits for my answer, and one short call to the text model. On the kitchen display one more call per chunk is added, because the list grows along. For three minutes that is roughly 30 calls and about $0.006, estimated, not measured.
