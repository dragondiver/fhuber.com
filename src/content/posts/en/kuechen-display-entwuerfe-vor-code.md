---
title: "Kitchen display: its own repo, drafts for the character and the weather pictures"
description: "On 19 October the kitchen display got its own repo. The first day produced drafts, a character and six weather pictures, but nothing that runs on the device."
date: 2026-10-19
project: kuechen-display
---

On 19 October the kitchen display got its own repo. Until then the idea had been an issue in Elektra's repo: an 8-inch touch display with a Raspberry Pi 5 that shows in the kitchen what is on today.

Nothing ran on the device that day. The evening before, I had talked through the idle screen with Claude. Claude showed three directions as HTML drafts, and I picked C: two cards of frosted glass in front of a weather picture. After 80 minutes there were 19 comments in the issue, each decision on its own.

On the 19th the pictures were added. For the face that appears when Elektra is listening, Claude showed three abstract drafts. My idea was a drawn character, and I brought a template with a ponytail that I had generated with ChatGPT. Claude first redrew it itself. Then a script used the template and an image API to generate four states: listening, thinking, and speaking with the mouth half open and fully open. I took this version because its colours also go well with the idle screen.

![The same drawn character four times, with a brown ponytail, an orange top and an earpiece with an orange ring: smiling, looking to the side, with the mouth half open and with the mouth open](../de/kuechen-display-entwuerfe-vor-code-figur.jpg "The four states of the character: listening, thinking, speaking.")

After that came the backgrounds: six kinds of weather in the same style. The landscape stays, sky and light change with the weather.

![Drawn hilly landscape with houses and a television tower in the middle under dark rain clouds](../de/kuechen-display-entwuerfe-vor-code-wetter.jpg "The weather picture for rain.")

Between 10:17 pm and 11:09 pm eleven pull requests went through. The rule that an interface is discussed as a draft first has been in the repo since the first commit. The draft ran on the display for the first time on 29 October.
