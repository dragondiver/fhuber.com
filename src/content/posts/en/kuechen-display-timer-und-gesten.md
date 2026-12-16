---
title: "Kitchen display: timers, flat hand and swiping"
description: "Since 16 December Elektra sets timers, and the kitchen display rings by itself. You switch it off with a tap, with a flat hand in front of the camera or with “Timer aus” (timer off). A swipe turns the steps of a recipe."
date: 2026-12-16
project: kuechen-display
---

Since 16 December Elektra sets timers at the kitchen display. On the same day the camera above the display got a permanent job.

## Setting a timer

“Hey Elektra, stell einen Timer auf zwei Minuten für die Nudeln” (set a timer for two minutes for the pasta). For this Elektra calls the tool `timer_stellen` with the duration and a name. The language model only passes the numbers on, and the code works out the end time. For “Wie lange noch?” (how much longer?) Elektra checks with `timer_abfragen`, and with `timer_loeschen` she deletes a timer.

The bridge, which runs on a second Raspberry Pi, keeps the timers in a small SQLite database. They survive a restart. A timer belongs to the device where it was set and rings only there, so a pasta timer from the kitchen does not ring in the studio. Each device takes at most eight timers, each up to 24 hours. A timer with the same name replaces the running one.

On the “Heute” page a small card appears below the weather. It counts in whole minutes, “noch 12 min” (12 min left), and in seconds during the last minute. The display changes only when the number changes. I did not want constant movement in the kitchen.

![The “Heute” page on the kitchen display: on the left the time 17:47, Wednesday 16 December, no more appointments; top right the weather, below it a card “Timer” with the line “Nudeln, noch 13 min”](../de/kuechen-display-timer-und-gesten-karte.jpg "A timer on the “Heute” (today) page, 16 December.")

## When it runs out

When the time is up, the display rings an alarm tone. The Pi plays it itself, so it rings even when the bridge cannot be reached. The card gets a white border and shows “fertig” (done). Elektra announces it once: “Der Timer Nudeln ist abgelaufen.” (The timer Nudeln has run out.) The tone plays for two minutes at most.

There are three ways to switch it off:

- a tap on the card
- the flat hand in front of the camera
- “Timer aus”, without “Hey Elektra” before it

For “Timer aus” a second Vosk recogniser on the Pi listens, but only while the alarm rings. It has its own very small grammar. Only “Timer aus” or “aus” on its own counts. “Aus” in the middle of a sentence triggers nothing. While Elektra is speaking, it does not listen. The audio stays on the Pi, as it already does for “Weiter” and “Zurück”.

On the Elektra in the round case in the studio there is nothing to switch off. There the bridge plays a short beep and the announcement, and after that the timer is done.

## The camera now runs all the time

Until now the camera service ran only for testing. Since 16 December it starts with the Pi and runs permanently. The images do not leave the Pi. MediaPipe evaluates them in the same process, and nothing is stored or sent. The only thing that goes on is which gesture was recognised, to the kitchen service on the same Pi.

The flat hand is recognised by a rule of my own, based on the 21 points MediaPipe gives for a hand. MediaPipe's own gesture “Open_Palm” recognised a flat hand held sideways in only 7 of 47 images in the test. The fingers have to be stretched out and point up, and the hand has to stay still for 0.6 seconds. A hand lying flat on the table does not count. When a timer rings, the flat hand ends the alarm first. When Elektra is speaking, it interrupts her.

## Swiping turns the recipe

A quick movement across the camera is a swipe: 0.28 image widths in a quarter of a second at most. The wind-up before it is slower and does not count. On the kiosk pages a swipe moves between “Heute”, “Morgen” and the apps. If a recipe is open in the [cooking view](/en/blog/kuechen-display-kochen/), a swipe turns the steps there, forward when swiped to the left and back when swiped to the right. It takes the same route as “Weiter” and “Zurück”: the kitchen service queues a command, the browser extension in the kiosk fetches it and sends the cooking view an arrow key to the right or left.

So that not every hand movement in the kitchen turns a page, there are two rules:

- Only a near hand counts. The measure is the mean distance from the wrist to the four finger bases, in image heights. Hands at mouse and keyboard were at 0.07 to 0.13, a hand close in front of the camera at 0.17 to 0.28. The limit is set to 0.15.
- For two seconds after a swipe there is no stop. A hand that pauses flat for a moment between two swipes stops nothing.
