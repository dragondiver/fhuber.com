---
title: "Kitchen display: Opus 5.6 animates the assembly"
description: "A 3D animation shows in 32 steps the order in which the housing of the kitchen display is to be printed and assembled, with a list of what is still open before printing."
date: 2026-12-22
project: kuechen-display
---

Today I briefly lost track of what is still open and what the final build should look like. I asked Claude for a 3D animation made from our plans, measurements and instructions: in which order we print, and how the housing goes together. This is the result:

![Page “Küchen-Display Aufbau”: the housing taken apart, at the front the white frame and the display, wood-look sides on the left and right, behind them speaker chambers, the Raspberry Pi with its battery on a red chassis and the back cover; at the bottom a warmly lit dial as the timeline, on the right the list of steps](../de/kuechen-display-aufbau-animation-teile.jpg "The first step: all parts pulled apart.")

[Open the animation](https://dragondiver.github.io/kuechen-display/entwuerfe/aufbau/) (in German)

It runs for just under four minutes and has 32 steps. First the parts grow on the print bed, then comes the assembly, and at the end the display stands next to the hob. The timeline looks like the dial that will go on the housing. You can jump to any step, turn the model and look inside with the X-ray view (“Röntgenblick”).

## What is already decided

Each step says whether it is printed, decided, a proposal or still open. The outer shape, the [camera mount](/en/blog/kuechen-display-zielentwurf-und-probestuecke/) and the place in the kitchen are decided. Claude proposed the split into 15 printed parts and the screw joints, and I have not decided on those yet.

## The collision check

A Python script builds the parts with build123d. It moves each part along its path into the housing and checks at 25 points whether it hits anything. One result is that the display has to go into the front panel before the camera does. Another is that the speaker chambers only go in once the top is screwed on.

![The open housing lies face down on a green work mat; from above, the red chassis with its blue battery cells and the Raspberry Pi slides between the two black speaker chambers](../de/kuechen-display-aufbau-animation-chassis.jpg "The chassis with the Pi and battery slides into the housing from behind.")

## What is still open

Below the animation is a list of nine points, each with a link to its issue. The test piece for the microphone bar comes next. Before I print the chassis, I will measure how tall the Pi is with its battery and cooler. The current figure of 88 mm is an estimate from a photo, and at about 93 mm the space behind the display would be used up.

The parts in the animation are not print files yet. Those will follow after the test pieces.
