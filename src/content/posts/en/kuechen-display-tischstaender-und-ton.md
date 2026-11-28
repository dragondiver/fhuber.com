---
title: "Kitchen display: a printed desk stand and the first sound from the speakers"
description: "On 22 November the display, camera, microphones and speakers stood in a printed desk stand, and the speakers ran on the microphone board for the first time."
date: 2026-11-22
project: kuechen-display
---

For the desk test the display, camera, microphone bar and speakers needed a holder in which they stand roughly the way they will later in the case. It was made as a Blender script and came out of the Bambu Lab A1 in two parts.

![The printed stand on the desk from above: a black base with the slanted display and two speakers behind it, on top a white bar with the camera and the black microphone bar, both held by rubber bands, behind it the microphone board with a green LED and a USB meter](../de/kuechen-display-tischstaender-und-ton-foto-oben.jpg "The printed stand in the desk test. Rubber bands hold the camera and the microphone bar.")

![Two renders of a grey stand on a dark background: on the left from the front with the slanted black display, on the right from behind with two round cups on the base plate and a bar across the top](../de/kuechen-display-tischstaender-und-ton-vorn-hinten.jpg "The desk stand in the script's preview, from the front and from behind.")

The base has a groove in which the display leans against two supports at 75 degrees, and behind it two cups for the speakers, cone facing up. The bar sits on two pegs and carries the camera and the microphones. The bar is printed in PLA Matte and the base in PLA Basic. The instructions call for 0.2 mm layer height and 15 percent infill, without supports. The dimensions of the display, the microphone bar and the speakers were measured on the parts on 19 November.

![The stand from the side: a slanted support with the bar on top, and behind it two low round cups on the base plate](../de/kuechen-display-tischstaender-und-ton-seite.jpg "schmal: From the side: the support at 75 degrees and the cups for the speakers.")

In the stand the speakers fire upwards, in the case later to the side. For echo cancellation that makes the stand the harder case.

![The setup seen from above at an angle: the display leans in the black base, the camera and the microphone bar sit on the white bar, the speakers lie behind with their cones facing up, and to the left stands a small round device with a line figure on its display](../de/kuechen-display-tischstaender-und-ton-foto-seite.jpg "The setup from the other side. Elektra is on the left.")

On 22 November the two speakers were connected to the microphone board for the first time, in series and powered by USB alone. Since 7 November it had been open whether the amplifier runs without its own power supply. At normal volume it does.

![A small round speaker seen from behind on the desk: grey magnet printed with “Visaton FRS 7, 4 Ohm”, below it the black square flange and two solder tags](../de/kuechen-display-tischstaender-und-ton-foto-lautsprecher.jpg "schmal: One of the two Visaton FRS 7.")

| Situation | Current on the USB meter |
|---|---|
| Idle | about 0.17 A |
| Continuous tone, 20 seconds, medium volume | at most 0.20 A |
| Tone, four seconds, fully turned up | 0.635 A peak |
| chosen setting, ten decibels below that | not read off |

Fully turned up, the sound audibly distorts. Whether that comes from the amplifier on 5 volts or from the speakers standing in the open is not settled. The 0.635 A is above the 600 mA the Pi 5 allows for all USB ports together. It did not cut out during the four seconds. Ten decibels below that the sound is clean and loud enough for the kitchen. That is where the control is set now.

PipeWire converts its percentages with a cubic curve. 15 percent is 49 decibels quieter and inaudible, 60 percent is 13 decibels quieter. So the slider on the display goes from 0 to 100 and is mapped to 35 to 100 percent, with 0 as mute.

![Chart: a curve from minus 60 decibels at 10 percent to 0 decibels at 100 percent, with seven points from minus 49 decibels at 15 percent to 0 at 100; the range from 35 to 100 percent is shaded as the range of the slider](../de/kuechen-display-tischstaender-und-ton-kurve-en.png "schmal: The conversion of PipeWire percent into decibels at the control. The dots are the steps from the test.")

![The display stands in the black stand and shows the idle screen: on the left 16:36, Sunday 22 November, below it a lock and “Termine ausgeblendet” (appointments hidden), on the right 4 degrees and “Bedeckt”, and a vertical slider at the right edge](../de/kuechen-display-tischstaender-und-ton-foto-display.jpg "The display in the stand on 22 November. The slider sits at the right edge, and the appointments are locked.")

Then a conversation with Elektra through the speakers. She understood me from the desk, from two to three metres and from four to five metres, and did not hear herself. With music in the room she also understood every sentence. Asked whether she could hear music, she answered: “Nein, ich höre hier keine Musik.” No, I hear no music here.

With a podcast in the room it went wrong. Speech from the podcast was transcribed as mine, Elektra answered that first, and two of my questions got no answer. Interrupting her in the middle of an answer has not been tested either.
