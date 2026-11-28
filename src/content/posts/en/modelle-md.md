---
title: "MODELLE.md: which AI model runs where"
description: "Since 1 November every repo with AI calls has a table that says which AI model runs in which place and for what, in the code and on the device."
date: 2026-11-01
project: arbeitsweise
---

In almost every one of my projects the code calls AI models: for the conversation on the phone, for recipe suggestions, for a web search in the middle of a conversation.

Since 18 October a routine checks on the first of every month whether one of these models has been deprecated or whether there is a cheaper one. The first run on 1 November showed what it was missing. It had to guess what a model is used for in a given place, and it saw only the value in the code. What runs on the device is set in an environment variable on the Raspberry Pi and can differ from that.

That same afternoon every repo that calls AI models got a file called `MODELLE.md`. It is a table: the place in the code, the purpose, the provider, the model in the code, the value on the device with the date it was checked, and the thinking setting. One row from the phone, slightly shortened:

| Place | Purpose | Provider | Code | Device | Thinking |
|---|---|---|---|---|---|
| `agents/websuche.py` | Fast web search in the middle of a conversation | Anthropic | `claude-haiku-5-5` | same as code | off |

There is a rule to go with it: whoever changes a model changes the file in the same pull request. The routine reads the file first and reports every difference from the code.

A manual run on the same day found two OpenAI models that will be shut down in January and February 2027. Both have an issue now.
