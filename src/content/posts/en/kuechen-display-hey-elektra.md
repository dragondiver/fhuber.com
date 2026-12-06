---
title: "Kitchen display: “Hey Elektra”, four recognisers for the wake word"
description: "From 22 to 29 November I tried four recognisers for the word “Elektra”. What remained was Hark with “Hey Elektra” on channel 1 of the microphone board, after a fault in the recogniser had been found and worked around. Also: the camera focuses in the fifth test piece."
date: 2026-12-06
project: kuechen-display
---

First the open point from the [last entry](/en/blog/kuechen-display-zielentwurf-und-probestuecke/): the fifth version of the camera test piece works. On 29 November the camera focused in it, also with the screws in. The larger hole (8.9 mm) and the relief behind it leave the lens free, the M2 screws go into the cone-shaped posts easily, and the cable runs down without a kink. These dimensions now apply to the case. There is no cover in front of the lens. An LED next to it is planned to show when the camera is on.

## The word

A conversation with Elektra starts at the kitchen display with a tap on the figure. On 22 November I decided that the display also listens for “Elektra”. There is no separate word for the kitchen, and the tap stays.

The recogniser runs on the Pi, the audio does not leave the device. It listens all day and should rarely trigger by mistake. Before anything goes into the service there was a test: record calls at the microphone board and count them on the Mac. Most calls were recorded from about 1 and 3 m in the studio, where the desk setup stands.

| Recogniser | my “Elektra” | what stopped it |
|---|---|---|
| openWakeWord, own model | 0 of 20 | trained only on computer voices |
| Porcupine | not tested | no free tier any more |
| Vosk | 20 of 20 | too many false triggers |
| Hark v0.3 | 0 of 20 | did not match my word |

## openWakeWord

openWakeWord is a free recogniser. For your own word you train a model in a Colab notebook, with examples from synthetic voices. On 25 November the official notebook no longer ran through. It failed in four places: one package would not install, numpy was swapped several times, and two downloads returned 404 and 403. With the revised notebook from an open pull request in the openWakeWord repo, training took 41 minutes on a T4.

The model recognised “Electra” from six English computer voices, six of six. Of my 20 calls it recognised none, not even when I said the word the English way. As a cross-check I called “Hey Jarvis” against the ready-made example model: four of five, and the fifth call was a silent recording. So the audio path was fine. The small training was only enough for computer voices.

## Porcupine

Porcupine can do German. But Picovoice ended its free tier on 30 June 2026, and without a valid key the library does not start, even though recognition runs on the device. For a device that is meant to run for years, that was not an option. I did not create an account.

## Vosk

Vosk already listens for “Weiter” and “Zurück” (next and back) on the display when a recipe is open. The small German model does not know “elektra”, but it does know “electra”. With that spelling it recognised all 20 calls. The problem is false triggers. In ten German sentences from a computer voice it heard “electra” seven times: for Elektriker, Elektrik and Elektronik (electrician, wiring, electronics), but also for “Lecker war das …” (that was tasty). Only the rule that the word has to stand alone caught these. A single unrelated word still slips through: two of four times “Hey Jarvis” became “electra”.

Something else came up along the way. The existing listener hears my “Elektra” from 1 m as “weiter” in five of ten cases. With a recipe open, that would turn the page. This is to be fixed when the wake word is built in.

## Hark

[Hark](https://github.com/pioborgelt/hark) is new, public only since 13 November and still alpha. You type in the word, no training needed. With v0.3 it matched my “Elektra” on 27 November in none of 20 calls, but it did match a second voice from the family, as far as the output could be assigned.

On 29 November at 15:15 v0.4 came out, with a new checker in the second stage, a small Whisper model. v0.4 no longer recognises the bare “Elektra” at all, not even from computer voices. With “Hey Elektra” as the search phrase it does match. At the MacBook microphone I called “Hey Elektra” seven times, and all seven got through.

For comparison I called “Alexa” the same day, with the ready-made openWakeWord model. From 1 m ten of ten got through, from 3 m only three. So from a distance even a ready-made model was not enough.

## Six channels

The XVF3800 microphone board delivers six channels. According to Seeed, channel 0 is processed for conferencing, channel 1 for speech recognition, and channels 2 to 5 are the raw microphones. The display service and all tests before had read channel 0. Since 29 November a small tool records each call in all six channels at once.

Ten times “Hey Elektra” from 3 m, counted with Hark v0.4 as one continuous stream:

| Channel | hits of 10 |
|---|---|
| 0, conferencing | 3 |
| 1, speech recognition | 7 |
| 2 to 5, raw | 8 to 9 |

For the recogniser, channel 0 is the worst. The raw channels have no echo cancellation, so the display would hear itself there. So the candidate for the listener is channel 1, while the conversation with Elektra stays on channel 0.

## On the Pi

Hark v0.4 runs on the Pi 5 next to the service. At rest it uses 2 % of one core, with a call every four seconds 5 to 10 %. The biggest cost is memory, 600 MB. Loading at start takes 8.4 seconds. The hit counts on the Pi were the same as on the Mac, call for call.

Live at the microphone, from 3 m on channel 1, only five to seven of ten calls got through in the first four runs. The missed calls did not even produce a candidate. The tones from the device's own speaker were not the cause: with no tones at all it stayed at six.

In the fifth run I called faster, about every two seconds instead of every four to five. Ten of ten. With the recording of this run I reproduced the pauses: with pauses of 5 to 20 seconds, recognition of the same calls dropped from 9 or 10 to 4 to 7. Single values vary, but the direction is clear. It looks as if the state inside the recogniser degrades over time, even without a hit. As a workaround the listener resets the stream after every hit and every two seconds while it is quiet. In the sixth run, with eight seconds between calls, nine of ten got through. So far that is one run.

![Bar chart of six runs, each showing hits out of ten calls: 5, 7, 6, 6, 10 and 9. Runs 1 to 4 with four to five seconds between calls are grey, run 5 with two seconds is light orange, run 6 with eight seconds and reset when quiet is orange](../de/kuechen-display-hey-elektra-laeufe-en.png "schmal: The six live runs on 29 November, “Hey Elektra” from 3 m on channel 1.")

This looks like a bug in Hark v0.4. It has not been reported to the developer yet.

## Decided

On 29 November the decision was made: the wake word is “Hey Elektra”, recognised by Hark, probably on channel 1. I would have preferred the bare “Elektra”, but no recogniser manages it without many false triggers. Perhaps a later version of Hark can, and the existing recordings will be counted again then. Vosk stays for “Weiter” and “Zurück”.

On 6 December this was added: the word also works when the display is dark. It wakes the display and opens the conversation in one go. “Weiter” only wakes a dark display. Nobody says “Hey Elektra” by accident.

Nothing is built in yet. Still open are false triggers during conversation, especially for Elektriker, Elektrik and Elektronik, the second voice saying “Hey Elektra” at the board, whether channel 1 has echo cancellation, and whether you can call in while the display itself is speaking. As long as Elektra still stands in the kitchen, two devices there listen for the same word. For that the service needs a switch.
