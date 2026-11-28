---
title: "AI phone: a FeTAp 611 on the OpenAI Realtime API"
description: "A FeTAp 611 from the classifieds, the OpenAI Realtime API and, on the first evening, a tool for the shopping list."
date: 2026-06-02
project: ki-telefon
---

On 2 June the second project began, an old rotary phone (a FeTAp 611, the standard West German desk phone) on which you talk to an AI. It is based on the KI-Telefon project from Make magazine 2/26: lift the receiver, hear the dial tone, dial a digit, and one of nine characters answers. I found the phone on Kleinanzeigen, a classifieds site, and bought it.

![The opened FeTAp 611 on the desk: bell, dial and circuit board in the orange case, with the removed cover on the right](../de/telefon-mit-waehlscheibe-offen.jpg "The FeTAp 611 without its cover: dial, bell, circuit board.")

Spec and plan were written in the morning, then Claude Code built the skeleton in an hour. It is Python with asyncio: a WebSocket session to the OpenAI Realtime API, audio through sounddevice as PCM16 mono at 24 kHz. That is the API's own format, so there is no resampling. Hook switch and dial are protocols with two implementations each. On the Mac the space bar is the receiver and the number keys are the dial; on the Raspberry Pi, GPIO 5 and GPIO 26 followed six days later.

The afternoon went into bugs that only show up when you speak. The greeting was stuck in the queue behind the ringback tone. On the Mac the microphone heard the speaker, and the AI interrupted itself. Calls there have run half-duplex since; inside a telephone receiver that is not needed.

![The dial of the FeTAp 611 on the base, with the old label of emergency numbers in the middle](../de/telefon-mit-waehlscheibe-scheibe.jpg "schmal: The dial with its old emergency number label.")

One tool goes beyond the magazine project: `delegate_task`. It writes a task into an SQLite table that agents are meant to work through later. In the evening mise-en-place got an interface with a bearer token and the phone a second tool, `add_shopping_item`. Since then you can tell the phone what should go on the shopping list.
