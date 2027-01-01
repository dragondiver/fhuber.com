---
title: "It is magic: Elektra now responds to “Elektra” (kitchen display with Hark v0.6)"
description: "Since the evening of 1 January the kitchen display no longer needs the “Hey”. In my recordings from 3 m, Hark v0.6 recognises the bare “Elektra” seven out of ten times with the default setting; with v0.5 it was two. With two lower thresholds it is all ten, but there are more false triggers."
date: 2027-01-01
project: kuechen-display
---

I would rather say the bare “Elektra” than “Hey Elektra”. In the [entry on Hark v0.5](/en/blog/kuechen-display-hark-v05/) it was still too uncertain from 3 m. On 1 January at 16:57 [Hark v0.6.0-alpha](https://github.com/pioborgelt/hark/releases/tag/v0.6.0-alpha) came out. In the release notes Pio Borgelt, the developer of Hark, says thanks for the “Elektra” test from this blog. Single words, and similar words like Elektriker (electrician), were a focus of this version.

## Counted again

I counted on the Mac, with the recordings from November and the default setting “balanced”. All ten calls run through one after the other as one stream, as in the last two entries. I counted v0.5 once more as well.

| Recordings | Search phrase | v0.5 | v0.6 |
|---|---|---|---|
| “Elektra”, 3 m, channel 1 | “Elektra” | 2 of 10 | 7 of 10 |
| “Elektra”, 3 m, channels 2 to 5 | “Elektra” | 4 to 5 of 10 | 9 to 10 of 10 |
| “Hey Elektra”, 3 m, channel 1 | “Hey Elektra” | 9 of 10 | 9 of 10 |

On channel 1, the one the display uses, the bare word went from two to seven. On the raw microphones almost every call gets through.

Channel 0 is still the worst one for Hark, and the display does not use it for that. With v0.6 the bare “Elektra” matches there twice from 3 m and five times from 1 m, and “Hey Elektra” has dropped from eight to five.

## Where the three calls went

Hark checks in two stages. The first is small, listens all the time and looks for candidates. The second is larger and only checks those candidates.

The three missing calls on channel 1 never reached the second stage. The first lets a call through from a score of −0.6, and these three were at −0.84, −0.85 and −1.02. If they are let through anyway, the second stage scores them about as high as the calls it recognised. The first stage in v0.6 is the same as in v0.5.

So I lowered the limit of the first stage, and after that the threshold for the overall result too:

| First stage from | Threshold | “Elektra”, 3 m, channel 1 |
|---|---|---|
| −0.6 (default) | 2.0 (default) | 7 of 10 |
| −0.9 | 2.0 | 9 of 10 |
| −1.2 | 1.75 | 10 of 10 |

On the command line the limit of the first stage could already be set, but not in the Python class the display uses. I opened a [pull request](https://github.com/pioborgelt/hark/pull/3) for that in the Hark repo, and Pio merged it the same evening. It does not change the default, which stays at seven out of ten. The measurements are in there too, with the suggestion to try a lower limit for short words. The README now also says that a lower limit can cause more false triggers.

## False triggers

A lower limit also lets more wrong things through. As a cross-check, nine computer voices spoke eight German sentences with words like Elektriker, Elektrik and Elektronik (electrician, wiring, electronics), 72 recordings in total. The only search phrase was “Elektra”. With the default setting v0.6 triggers on none of them. With −1.2 and 1.75 it is four, all on “Ist das Elektroauto schon geladen?” (is the electric car charged yet?). One of my twenty “Alexa” calls also triggers.

Then the same voices read sentences from this blog for 43 minutes, leaving out the ones with Elektra. There was not a single false trigger with any of the three settings. The highest score was 0.91.

With the lower limit the second stage has more to do. During uninterrupted speech it checks a candidate about every three seconds, with the default about every seven.

## The threshold on the display

With v0.5 the display listened for “Hey Elektra” with a threshold of 3.0. That value no longer fits v0.6. On channel 1 the “Hey Elektra” calls now have a median score of 3.3; with v0.5 it was 6.6. Anyone who has set a threshold of their own has to measure it again when switching. I took 2.25: with that, v0.6 recognises nine out of ten calls from 3 m and triggers falsely on 27 of 144 similar sentences from the computer voices, exactly as often as v0.5 did with 3.0. All 27 start with “Hey”, for example “Hey Alexa, mach das Licht an” (turn on the light).

## Live at the board

The same evening I called “Elektra” ten times into the microphone board from 3 m, five seconds apart. v0.6 ran on the Pi with −1.2 and 1.75 and recognised all ten calls. In December, with v0.5, it was three out of ten.

The run was recorded, so I could count the same ten calls with the other settings too:

| Version | First stage from | Threshold | “Elektra” live, channel 1 |
|---|---|---|---|
| v0.5 | default | default | 5 of 10 |
| v0.6 | −0.6 (default) | 2.0 (default) | 8 of 10 |
| v0.6 | −0.9 | 2.0 | 9 of 10 |
| v0.6 | −1.2 | 1.75 | 10 of 10 |

The weakest call scored 1.80, just above the threshold. The other nine were between 2.30 and 2.99.

## Dropping the “Hey”

Since the evening of 1 January the display has been listening for “Elektra” with v0.6. “Hey Elektra” still works and is there as a second search phrase. It has to be: if Hark only looks for “Elektra”, it recognises just two out of ten “Hey Elektra” calls from 3 m. With both words Hark uses 13 to 21 % of one core on the Pi during calls.

It is magic: Elektra now responds to “Elektra” and ignores conversations about Elektriker, Elektroautos and Elektrotechniker (electricians, electric cars, electrical engineers). After the first few minutes the display’s log has five hits, four for “Elektra” and one for “Hey Elektra”, with scores from 2.73 to 2.96. One candidate at 1.50 stayed below the threshold.

With the computer voices it does not work quite as well. With both search phrases, 16 of the 72 recordings with Elektriker and the like trigger falsely. 13 of them start with “Hey”, for example “Hey, der Elektriker ist da” (hey, the electrician is here), the other three are the question about the electric car. When I said “Hey, der Elektriker ist da” at the display myself, nothing triggered. The log has no candidate for it either, so the score was below 1.5.

## Open

All calls in the tables are my voice, ten per recording. A second voice is still missing. The display is still in the studio. Before it moves to the kitchen, I will count for a few days how often it triggers falsely.
