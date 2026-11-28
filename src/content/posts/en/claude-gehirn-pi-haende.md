---
title: "Claude is the brain, the Pi provides the hands"
description: "The home agent was first meant to be an agent of its own on a Raspberry Pi. It ended up as an MCP server and a queue."
date: 2026-08-12
project: heim-agent
---

Since June the phone had been able to take on tasks and write them into a table. Nobody worked through them. The home agent was meant to change that, and the first idea was a separate agent on a Raspberry Pi 4.

In the design of 10 August that changed direction three times. Hermes was already running on the Pi as an experiment, for two weeks with 4614 startup errors of its API server that nobody had noticed. An agent driven through the API would have blown my budget of 10 euros a month. And then this sentence came up in the conversation: "All I really want is one central place I can send my requests to." That place already exists. It is Claude itself, in the app on the Mac and the iPhone, paid for by the subscription. What was missing were hands in the house.

Since then the Pi is infrastructure. It runs `home-mcp`, an MCP server that Claude reaches as a custom connector over HTTPS. The tasks live in a Postgres database on Railway, with a user of its own that has no access to the recipes. The phone and the connector add tasks there, and a worker claims one with `SELECT … FOR UPDATE SKIP LOCKED` so that two never grab the same task.

On 12 August the skeleton was in place: queue, MCP server, systemd units and a worker with Haiku and web search under a hard budget. That same evening the worker became the delivery service, and Claude took over the processing. Two days later the ways back were added: the result arrives by email, or the phone rings and reads it out. A callback only counts as delivered once it has been read out.
