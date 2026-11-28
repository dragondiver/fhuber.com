---
title: "Superpowers: brainstorming, spec, plan and subagents"
description: "The recipe app was built with Superpowers, a plugin for Claude Code that asks for a spec and a plan before any code."
date: 2026-04-21
project: arbeitsweise
---

The recipe app from April 18 did not come out of a single prompt. I had installed Superpowers, a plugin for Claude Code with fixed working steps.

First Claude asks questions in a brainstorming round until there is a spec. From that it writes a plan made of single tasks. Each task goes to its own subagent, and the result is reviewed before the next one starts. For the recipe app the spec had 230 lines and the plan 4881 lines with 15 tasks. That explains the commit pairs of the first evening: the feature first, the fix from the review a few minutes later.

For me that was an experience: the brainstorming as inspiration, writing the spec, breaking it down into a plan and working through it with subagents.

On April 21 the same steps ran a second time, for the new look of the app. By mid-May there were 13 plans in the repo, each a Markdown file with the date in its name.

The last plan of this kind is from October 25, and by now the plugin is switched off. For small tasks the routine was too much for me, and my impression is that the newer models work better without it. The order has stayed. Today the decision sits in the issue, one agent implements it and a second one checks.
