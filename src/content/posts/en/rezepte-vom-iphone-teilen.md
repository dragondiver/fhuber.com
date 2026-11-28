---
title: "mise-en-place: sharing recipes from the iPhone with a shortcut"
description: "Since 25 June a recipe can be shared on the iPhone from Safari and from the Claude app into the recipe app. The way there is an Apple shortcut."
date: 2026-06-25
project: mise-en-place
---

On 25 June the recipe app got a way to share a recipe on the iPhone straight from Safari. The app is a web app on the home screen, and Safari on the iPhone did not support the Web Share Target API. So the app did not show up in the share sheet.

The way there is an Apple shortcut that hands the shared address to a link of the app. A button “Link aus Zwischenablage einfügen”, paste link from clipboard, was added as well.

The shortcut opens the link in Safari, and Safari does not know the sign-in of the web app on the home screen. The first two bugs came from this. First the page answered with “Unauthorized”, and after signing in the shared address was gone. Once that was fixed, the app redirected to `localhost:8080`, because behind Railway's proxy it read its own address wrongly.

In the evening text was added. The Claude app shares a recipe as text and not as an address. The shortcut stayed as it was. The app recognises the text and has the AI read a recipe from it, limited to 12,000 characters. Last of all, the fallback for when nothing usable was shared still led to a page that does not exist.
