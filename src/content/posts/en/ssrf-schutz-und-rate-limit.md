---
title: "mise-en-place: SSRF guard and rate limit for the AI endpoints"
description: "At the end of June the recipe app got updates for 13 vulnerabilities in Next.js, a guard against SSRF in the recipe import and a rate limit on five expensive AI endpoints."
date: 2026-06-30
project: mise-en-place
---

At the end of June a Claude session went through the recipe app for security. On 16 and 18 June there had already been two rounds of dependency updates. After those, seven findings were left that could not be fixed without a breaking change.

On 29 June two things were added. Next.js went from 16.2.4 to 16.2.9, which closed 13 vulnerabilities, and the Anthropic SDK was upgraded. The recipe import also got a guard against SSRF. Before the app fetches an address, it reads it: it rejects addresses on its own machine and in private networks, and everything other than http and https. Checking where a name resolves to and where a redirect leads was only added on 13 September.

On 30 June a rate limit followed. Two expensive AI endpoints already had one, five others did not: the import from text, from PDF and from web pages, the translation and a scan for the shopping list. A signed-in user could have called them in a loop and run up unlimited costs at Anthropic. Since then each of these endpoints allows five requests per minute and user.

During the review 91 linter findings turned up that had nothing to do with security. They were cleaned up the same day.

On 29 June two findings stayed open because there was no fix for them yet.
