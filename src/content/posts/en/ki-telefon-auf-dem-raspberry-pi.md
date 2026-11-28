---
title: "AI phone: bringing it up on the Raspberry Pi 5"
description: "From 6 to 8 June the phone moved from the Mac to a Raspberry Pi 5: USB sound card, the old carbon microphone, a cold solder joint and a bouncing hook switch."
date: 2026-06-08
project: ki-telefon
---

From 6 to 8 June the phone moved from the Mac to a Raspberry Pi 5.

For sound, a USB sound card is plugged into the Pi. Four wires from the handset go to two 3.5 mm jack plugs, one for the microphone and one for the earpiece. I had assumed that the handset and the carbon microphone could stay, which is how the article in Make magazine describes it. Claude was sceptical and expected that the microphone would have to be replaced. It stayed in. The microphone input of the sound card supplies enough voltage, and the carbon microphone works directly.

![Circuit diagram with the terminals La, Lb, W and G, the hook switch GU, the dial contacts, the microphone M, the earpiece F and the bell W](../de/ki-telefon-auf-dem-raspberry-pi-schaltplan.png "schmal: Simplified circuit diagram of the FeAp 611. Image: Uwe Schwöbel, CC BY-SA 3.0.")

The diagram was published by Uwe Schwöbel on [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schaltplan_FeAp611.png). GU is the hook switch, M the microphone, W the bell.

The first test stayed silent. With ordinary headphones the sound card was loud and clear, through the handset nothing came. The cause was a cold solder joint on the jack plug.

The hook switch and the rotary dial are connected to GPIO 5 and GPIO 26. The hook switch bounces. Every time the handset was lifted or put down there were five to ten signals within a second, and the program started calls in an endless loop. A debounce time of 200 milliseconds fixed that.

![The opened phone from above: the bell, the hook switch under a transparent cover, coloured wires and two spots on the circuit board circled in red by hand](../de/ki-telefon-auf-dem-raspberry-pi-innenleben.jpg "schmal: The inside of the FeTAp 611 with bell, hook switch and terminal strip.")

On 8 June at 9:02 pm the first conversation ran through the handset. This is how the log shows it:

```
21:02:14 INFO ▶ hookswitch lifted
21:02:14 INFO call state: idle -> dialing
21:02:18 DEBUG digit received: 1
21:02:18 INFO selected role: Hamburger
21:02:18 INFO call state: dialing -> ringback
21:02:24 INFO call state: ringback -> in_call
```

Number one is Hein, the fishmonger from Hamburg, one of the nine roles. He answered with “Moin moin, hier ist Hein”.

![The orange rotary phone FeTAp 611 with the handset on the hook, seen from above at an angle, with a label in the dial showing the emergency numbers 112 and 110 and a handwritten number](../de/ki-telefon-auf-dem-raspberry-pi-fertig.jpg "schmal: The phone in November, screwed shut again.")
