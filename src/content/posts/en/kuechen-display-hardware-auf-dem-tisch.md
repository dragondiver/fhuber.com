---
title: "Kitchen display: Pi, display and microphone bar on the desk"
description: "From 17 October to 7 November the hardware of the kitchen display came together: Raspberry Pi 5 with a battery watchdog, the 8-inch display, the first run of the idle screen and the microphone bar."
date: 2026-10-29
project: kuechen-display
---

On 17 October the hardware was ordered: a Raspberry Pi 5 with a fan, an 8-inch display from Waveshare, a wide-angle camera, the reSpeaker Flex XVF3800 microphone board with a separate bar, two Visaton FRS 7 speakers and a battery HAT with four 21700 cells.

![Diagram with seven boxes: the Raspberry Pi 5 in the middle, the battery HAT stacked below it, the display on the left with two connections (ribbon for picture and touch, 5 volts via a pin header), the camera at the top, on the right the microphone board on USB-A with the microphone bar above it and the speakers, not connected yet, below](../de/kuechen-display-hardware-auf-dem-tisch-schema-en.png "The kitchen display and its connections.")

The Pi was running on 21 October. The same day it got a battery watchdog. Without it the Pi runs until the cells are empty and then goes off hard. The watchdog reads the cell voltages every two seconds and shuts the Pi down when a cell drops below 3150 mV and no charger is plugged in after 60 seconds.

The display was running on 29 October. At first it stayed black: besides the ribbon cable it needs 5 volts through a four-pin header.

The same day the idle screen from the draft ran in kiosk Chromium for the first time. Since 18 October it had been open whether the glass effect runs smoothly on the Pi. The measurement was 56 frames per second while paging and 59 at rest, also while the camera recognises gestures. The Pi evaluates the gestures itself, and pictures do not leave the device.

The microphone board arrived on 7 November.


![On a desk the display lies flat and shows a browser error page, behind it a stand holds the narrow microphone bar, and next to it is the Pi stack with the camera](../de/kuechen-display-hardware-auf-dem-tisch-display.jpg "The setup on 7 November. The display happens to show a browser error page.")

![Unpacked parts on a white table: a narrow black bar, a black circuit board, a small bag of pin headers and a long white ribbon cable](../de/kuechen-display-hardware-auf-dem-tisch-teile.jpg "schmal: Microphone bar, main board, pin headers and ribbon cable.")

![Black circuit board from above with the labels USB-C, SPEAKER, MIC and PWR 12V, a green screw terminal and a lit green LED](../de/kuechen-display-hardware-auf-dem-tisch-board.jpg "schmal: The main board of the XVF3800 with its connectors.")

The Pi only sees it on a USB-A port. On USB-C the LED lights up, but no device shows up. For the test, each of the four microphones was tapped with a fingernail, one after the other. Each tap is loudest on a different channel, so all four come through.

| Tap | Channel 2 | Channel 3 | Channel 4 | Channel 5 |
|---|---|---|---|---|
| 1st microphone | −22 | −21 | −18 | **−12** |
| 2nd microphone | −18 | −21 | **−15** | −18 |
| 3rd microphone | −19 | **−11** | −21 | −18 |
| 4th microphone | **−14** | −20 | −17 | −23 |

The values are peak levels in dBFS.

![The setup seen from above at an angle: Pi stack with fan, the main board of the XVF3800 and the blue back of the display, connected by ribbon cables and wires, with the foot of a stand in the background](../de/kuechen-display-hardware-auf-dem-tisch-aufbau.jpg "The cable routes between main board, display and Pi.")

The speakers were not connected yet at that point. Their socket has a 2 mm pin pitch, and the matching cable was still missing.
