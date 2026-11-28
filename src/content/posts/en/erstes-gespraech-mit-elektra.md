---
title: "Elektra: a voice device with an ESP32-S3 and a round display"
description: "An ESP32-S3 with a round display becomes a voice device for the living room. On 5 September it answered for the first time."
date: 2026-09-05
project: elektra
---

The third device is a small cylinder with a round screen, a Waveshare ESP32-S3 with microphone and speaker. It is meant to stand in the living room and do what the phone does, without anyone lifting a receiver.

The device runs the open firmware xiaozhi-esp32. It speaks a protocol of its own over WebSocket and sends audio as Opus. The server side here is a bridge of my own, written in Python and running on the Raspberry Pi. It takes the Opus packets from the device, converts them to PCM and passes them on to the OpenAI Realtime API, and the answer goes back the same way.

On 4 September the device was connected to the bridge and echoed back whatever you said. On 5 September the model answered for the first time. Before that there was feedback. The device heard its own speaker and interrupted itself. A noise gate, a lock during the reverb and a higher threshold for voice detection fixed it.

![The device on 5 September 2026 on the laptop, on a USB cable, with a small yellow face on the screen](../de/erstes-gespraech-mit-elektra-schreibtisch.jpg "5 September 2026. The device is waiting, with a yellow face on its screen.")

That same day the experiment became a package with tests in which a fake device talks to a fake OpenAI, and the first tool was added: Home Assistant, to list and switch devices in the house.

A day later I built the firmware myself, with a wake word of its own. Since 12 September the device listens for "Elektra", says "Hi" and shows its state as a ring. When it sleeps, the moon is there.

![The screen on 12 September 2026: a bright ring at the edge and the full moon in the middle](../de/erstes-gespraech-mit-elektra-mond.jpg "12 September 2026. A ring for the state, the moon for sleep.")
