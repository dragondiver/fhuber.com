---
title: "Kitchen display: weather and appointments from Home Assistant, conversations with Elektra"
description: "Since 15 November the idle screen of the kitchen display shows real weather and real appointments. The Hanken Grotesk font, the apps page and conversations with Elektra were added as well."
date: 2026-11-15
project: kuechen-display
---

Until mid-November the idle screen showed placeholders. Only the clock and the date were real.

![The idle screen: on the left a glass card with the time 17:42, the date and two appointments under “Noch heute” (still today), on the right a card with the place, 7 degrees and “Regen”, behind them a drawn landscape in the rain with a television tower](../de/kuechen-display-wetter-termine-stimme-heute.jpg "The “Heute” (today) page, rendered on the Mac from the kiosk page as of 28 November. Appointments and weather are made up.")

On 15 November the data arrived. That day 16 pull requests went through, covering Spotify and voice control in the apps besides weather, appointments and the font. A service on the Pi fetches the weather from Home Assistant every ten minutes and the appointments every two minutes. The appointments come from the family calendar at Apple, which Home Assistant reads via CalDAV. Access to the calendar sits with Home Assistant.

![Diagram from top to bottom: the calendar at Apple and the weather from a DWD station lead to Home Assistant, from there two arrows go to the service on the Pi (weather every 10 minutes, appointments every 2 minutes), and the service sends events to the page in the kiosk](../de/kuechen-display-wetter-termine-stimme-datenweg-en.png "schmal: The path of the data to the screen.")

Every kind of weather has a text and one of six pictures. When the sun is below the horizon, the night picture replaces the dry ones. If Home Assistant does not answer, the last state stays and turns pale after an hour.

![The same drawn hilly landscape with a television tower six times in two rows: in sunshine, under clouds, in muted light, in rain, in snow and at night](../de/kuechen-display-wetter-termine-stimme-wetterbilder.jpg "The six weather pictures: sunny, cloudy, muted, rain, snow and night.")

The font is from that day too. The drafts used Apple's system font, which does not exist on the Pi. I chose Hanken Grotesk, which ships as a single file of 35 kB.

![The screen one page further: on the left a glass card “Morgen” with three appointments, on the right a card “Die Woche” with the days Tuesday to Friday and their appointments](../de/kuechen-display-wetter-termine-stimme-morgen.jpg "The “Morgen” (tomorrow) page with the week, rendered the same way and with made-up appointments.")

On 8 November the display talked to Elektra for the first time, in a test on the desk. A tap on the microphone starts the conversation, and the character shows whether she is listening, thinking or speaking. The audio from the microphone board goes to the same service in the house that Elektra is connected to, and the answer comes back as audio. Elektra can switch pages while doing so and, since 15 November, open apps.

![Diagram with four boxes: the kitchen display sends audio to the bridge, a service in the house, and gets audio and commands back. Elektra, the voice device, is connected to the same bridge, and the bridge talks to a voice model](../de/kuechen-display-wetter-termine-stimme-stimme-en.png "schmal: The path of the voice.")

![The idle screen as above, at the bottom right in a bright circle the drawn character with a ponytail, smiling, with a glowing microphone below](../de/kuechen-display-wetter-termine-stimme-zuhoeren.jpg "Elektra is listening, rendered the same way.")

The apps are one page further: recipes, news, Spotify, YouTube, browser, timer. Spotify opens the web player.

![Six tiles in two rows in front of the drawn landscape at night: Rezepte in orange, next to it News, Spotify, YouTube, Browser and Timer in dark glass](../de/kuechen-display-wetter-termine-stimme-apps.jpg "The apps page, captured on the device on 17 November.")
