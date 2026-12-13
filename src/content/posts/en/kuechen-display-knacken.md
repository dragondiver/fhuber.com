---
title: "Kitchen display: The crackle in Elektra's voice"
description: "Since 6 December, Elektra's voice crackled on the kitchen display. 60 ms of sound went missing in the middle of a word, mostly in the first seconds of an answer. What helped was letting the bridge wait longer for sound before each answer."
date: 2026-12-13
project: kuechen-display
---

The [last entry](/en/blog/kuechen-display-hark-v05/) ended by saying that Elektra's voice crackles on the kitchen display, for the first time on 6 December. Hark was not the cause, and the search was left for another day.

## Where it crackles

On 12 December I recorded the sound that goes from the Pi to the loudspeaker while I talked to Elektra. A small web page with a big red button ran alongside. Each press stores the time to the millisecond. I pressed it at every crackle.

After that I played the same recording again, without a conversation. It crackled at the same spots. That ruled out the loudspeaker, the amplifier and USB. The crackle is already in the signal.

At the marked spots the sound breaks off hard to zero in the middle of a word and comes back at full level after 58 ms, twice after 118 ms. The kitchen service writes Elektra's voice to the loudspeaker in pieces of 60 ms. If no piece is there at that moment, it writes 60 ms of silence. A piece that arrives a few milliseconds late thus becomes a hole in the word. Below, such a hole is called an underrun.

## First attempt: a buffer on the display

The first idea was a small buffer in the kitchen service. After an underrun it would only play on when three pieces are ready or the first one has waited two cycles. In addition, the journal got a line for every underrun, so that I do not depend on my ears alone.

In the listening test on 13 December the journal counted 22 underruns in just under three minutes. I pressed the button 13 times; almost every press came 0.1 to 0.9 seconds after a line in the journal. So the line works as a measurement, the buffer does not. The most frequent length was now 180 ms instead of 60. After an underrun only one piece arrived, the buffer waited for the second and third, and a short hole became a longer one.

I switched the buffer off again. The line in the journal stayed.

## The round display does not crackle

Then I had a similar conversation with the Elektra that has the ESP32 in the round case. Nothing crackled there. Both devices hang off the same bridge, and both get Elektra's voice at the same pace.

A ping over Wi-Fi showed peaks of up to 280 ms, also from the Pi with the bridge to the router. That is more than the reserve the kitchen display has. At the start of each answer the bridge sends three pieces at once, 180 ms, and after that at the pace of playback. The ESP32, by contrast, has its own buffer of 1.2 seconds.

## Second attempt: more lead

So I let the bridge send five pieces ahead, 300 ms. That is only a setting.

It did not get better. Elektra took clearly longer to stop, and the crackling stayed. But I noticed when it crackles: at the start of an answer. The longer Elektra talks, the smoother she gets.

The journal says the same. Of 47 underruns, 32 fell in the first two seconds of an answer, and none after eight seconds. More lead cannot help there, because the bridge can only send ahead what it already has. The language model behind Elektra never delivers its sound faster than real time, and at the start of an answer apparently slower.

## What helped

Before the first piece, the bridge waits until it has a start buffer together. It was set to three pieces. I set it to eight, 480 ms, and the lead back to three. The bridge then sends three pieces to the display and holds five back, against the slow start.

All three listening tests from 13 December:

| Buffer on display | Lead | Start buffer | Answers | Underruns | per answer | Silence in total | in the first 2 s |
|---|---|---|---|---|---|---|---|
| on | 3 | 3 | 9 | 22 | 2.4 | 3.8 s | 14 |
| off | 5 | 3 | 14 | 47 | 3.4 | 5.3 s | 32 |
| off | 3 | 8 | 9 | 14 | 1.6 | 1.3 s | 5 |

Eleven of the 14 underruns in the last run were only 60 ms long. I did not press the button once in this conversation. A run with everything at the old values and no buffer on the display is missing. In return, the bridge now waits longer before each answer, for the round display too.

## What remains open

Why it has only crackled since 6 December, I do not know.

When I interrupted Elektra with “Okay, stopp”, it took 2.4 seconds until she fell silent. At most half a second of that was the buffers; for the rest the language model kept talking. I am not changing that for now.

A cleaner fix later would be a buffer of its own in the kitchen display, as the ESP32 has, or a start buffer for each device separately. Until then I am watching whether the crackling comes back.
