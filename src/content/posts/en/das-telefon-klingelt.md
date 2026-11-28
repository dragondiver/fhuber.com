---
title: "A ringer for the AI phone: H-bridge and 25 Hz"
description: "The bell in the FeTAp 611 needs 25 hertz alternating voltage. Since 29 July it gets that from the Raspberry Pi."
date: 2026-07-29
project: ki-telefon
---

The phone had been able to talk since June, but not to ring. The bell in the FeTAp 611 is polarised: there is a permanent magnet in the coil, and the clapper only moves when the voltage changes direction. Direct current gives a single click.

The circuit for this is an L298N H-bridge on three GPIO pins and an MT3608 step-up converter that turns the Raspberry Pi's 5 V into about 27 V. The bridge reverses the coil 25 times a second. 25 Hz was the ringing voltage of the German post office, and the bell is mechanically tuned to it. At the 10 Hz of the magazine project it sounds worse.

For a long time it stayed silent anyway, although the meter showed 26 V. The bridge was running at 50 percent PWM, which leaves about 13 V effective, and through the coil's 1654 ohms that is only 8 mA. At full duty cycle it is 16 mA, and the bell rings. Before that the Pi had crashed hard several times while I was measuring on the live circuit, because a short occurred in the power path between converter and bridge. Since then I disconnect the power path from the Pi before I measure.

There was a detour in between. A Compute Module 5 on a Waveshare board was meant to replace the Pi 5 because it fits the case better. It was defective and went back on 26 July.

Since 29 July the phone rings at startup and can place a call on its own. On 2 August a systemd service was added that starts it after boot. Dialling 0 shuts the Pi down.
