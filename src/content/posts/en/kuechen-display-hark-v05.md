---
title: "Kitchen display: Hark v0.5, the bare “Elektra” and “Hey Elektra” on the display"
description: "Hark v0.5 came out on 6 December. It now recognises the bare “Elektra” up close, but not reliably from 3 m. “Hey Elektra” matches better than with v0.4, and on the Pi Hark now needs just over a quarter of the memory. “Hey Elektra” stays. The word now runs on the display, and Elektra greets after the call."
date: 2026-12-06
project: kuechen-display
---

The [last entry](/en/blog/kuechen-display-hey-elektra/) said that I would count the recordings again as soon as a new version of Hark came out. That happened faster than expected: [Hark v0.5.0-alpha](https://github.com/pioborgelt/hark/releases/tag/v0.5.0-alpha) was released the same day, on 6 December at 14:54.

Hark no longer needs PyTorch; it now runs with ONNX Runtime and NumPy. There is also a demo page where Hark runs in the browser. I tried the bare “Elektra” there, at the MacBook microphone from about 1 m. Ten of ten calls got through. In the November recordings, v0.4 had not recognised the bare word once.

## Counted again

I counted on the Mac again, with the same recordings as in November. The setting is “balanced”, Hark's default.

| Recordings | Search phrase | v0.4 | v0.5 |
|---|---|---|---|
| “Elektra”, 1 m, channel 0 | “Elektra” | 0 of 10 | 6 of 10 |
| “Elektra”, 3 m, channel 1 | “Elektra” | 0 of 10 | 2 of 10 |
| “Elektra”, 3 m, channels 2 to 5 | “Elektra” | 0 of 10 | 3 to 5 of 10 |
| “Hey Elektra”, 3 m, channel 0 | “Hey Elektra” | 3 of 10 | 8 of 10 |
| “Hey Elektra”, 3 m, channel 1 | “Hey Elektra” | 7 of 10 | 9 of 10 |

As in the last entry, counting here means one continuous stream, all ten calls one after the other.

v0.5 recognises the bare “Elektra” decently up close. The 6 of 10 from 1 m are worse than on the demo page, probably because these recordings come from channel 0, the worst channel of the microphone board for recognisers. From 3 m on channel 1 it is not enough. With the “sensitive” setting it becomes five of ten there, but then Hark also triggers more often on my “Alexa” calls from November.

“Hey Elektra” matches better than with v0.4. The fault from the last entry, where Hark overheard calls after a while, is hardly visible in the recordings any more. On channel 0, eight calls get through in the stream instead of three.

Little has changed with false triggers. In ten German sentences from a computer voice, “Hey Elektra” triggers on “Der Elektriker kommt morgen um zehn” (the electrician comes tomorrow at ten) and “Die Elektrik im Keller ist alt” (the wiring in the cellar is old) when each sentence is checked on its own. The bare “Elektra” triggers on “Die Elektronik ist teuer geworden” (electronics have become expensive).

## On the Pi

Without PyTorch, Hark has become much smaller on the Pi.

| | v0.4 | v0.5 |
|---|---|---|
| Python environment | 1.1 GB | 300 MB |
| Weights | 107 MB | 47 MB |
| Memory of the process | 602 MB | 168 MB |
| Loading at start | 8.4 s | 1.0 s |
| Load during calls | 5 to 10 % of one core | 8 to 11 % of one core |

The hit counts on the Pi are the same as on the Mac. One thing is new: with v0.4, the search phrase “Hey Elektra” also triggered on a bare “Elektra”, in nine of ten calls counted one by one. With v0.5 it no longer triggers on that. So if you take “Hey Elektra” as the word, you have to say the “Hey” too.

## Live at the board

After that I called into the microphone board live from 3 m, ten times each at five-second intervals, channel 1, Pi in the studio. For v0.5 each count is a single run, for v0.4 the runs from 29 November.

| Search phrase | v0.4 on 29 November | v0.5 |
|---|---|---|
| “Hey Elektra” | 5 to 7 of 10 | 9 of 10 |
| “Elektra” | – | 3 of 10 |

For “Elektra”, Hark found most of the missed calls as candidates, and the second stage then rejected them. The three hits were just above the threshold.

## Decided

“Hey Elektra” stays. I would have preferred the bare “Elektra”, but from 3 m it is still too uncertain.

## On the display

Since 6 December at 16:37 the display has been listening for “Hey Elektra”. Hark runs in the kitchen service on the Pi, reads channel 1 and computes in a thread of its own. A hit does the same as a tap on the figure: Elektra listens. If the display is dark, it switches on first. The call never ends a running conversation, and while Elektra is speaking, Hark does not listen. A switch in the unit turns the word off.

The first two calls got through, and the display was dark for the first. Afterwards I noticed that a short “Hi” or “Hallo” is missing after the call. With the tap it is not needed, with the call it is. The model should not speak the greeting, because the voice model behind Elektra needs several seconds after an instruction before the first sound. So the display plays a finished recording, just like the Elektra with the ESP32 plays its “Hi” from the firmware.

The recordings come from Elektra herself. In a conversation I had her say “Hi”, “Hey”, “Hallo”, “Ja” and “Ja, bitte”, and the Pi recorded what went to the speaker. From that came three short clips, each under a second long. After every call the display plays one of them at random. While the greeting plays and for 0.4 seconds afterwards, the display sends silence instead of the microphone, so that Elektra does not mistake her own greeting for a question. The greeting has been running since 17:44. The greeting sounds good, and a question right after the call arrived in full in my tries.

In conversation, Elektra's voice crackled and clicked, for the first time that day. Hark was not the cause: with the wake word switched off and a tap, it clicked just the same. The recording shows a clean signal, with no overload and no gaps. Where the clicking comes from is still open. It will be looked for another time.

Still open are the false triggers during conversation, especially for Elektriker, Elektrik and Elektronik, and a second voice saying “Hey Elektra” at the board.
