---
title: "One board, one rules file, six repos"
description: "By late summer a recipe app had turned into six projects. Since 27 September the same rules for Claude apply in all of them."
date: 2026-09-27
---

In September there were six repos: the recipe app, the phone, the home agent, the language course, Elektra and a status display for the desk. Each had a CLAUDE.md of its own, and every session started with different rules.

Since 22 August all open issues have lived in one GitHub Project with eight columns from Inbox to Done. Every card has a field called Autonomy. `Autonomous` means an agent can finish the task in one session and the result can be checked. `Supervised` means there is a fork in the road or an effect on the outside world, such as a deploy. `Human-only` covers hands-on work at a device and trade-offs that I decide. Only what is in `Ready` and marked `Autonomous` gets done without me.

On 27 September the shared rules file was added. It lives in one place, and a script distributes it into every repo as a draft PR. Its first rule is to check every claim against the code before it turns into work. There was a reason for it. An issue had claimed the secret scan only ran as a Git hook. The workflow for it had existed for a while, the second one landed in `main` anyway and had to be removed again.

Since then the work is split across three roles. One session on the Mac owns the board and merges. An implementer agent gets exactly one decided task, works in a worktree of its own and opens a draft PR. A verifier reads the PR against the code and may not change anything.

The Mac app for the status display was written the same day. The display is an AJAZZ AKP02 with 1920 by 462 pixels. It shows what I am working on, which agents are running and which PRs are open. The app has the same data as a dashboard.

![The status display on the desk: "Deep Focus" in red on the left, next to it two agents (telefon-ai running, rundfunk waiting) and "3 to review"](../de/ein-board-eine-regeldatei-display.jpg)

![The Mac app's dashboard on 28 November 2026: three draft PRs of my own in kuechen-display, with CI status and changes of the selected PR](../de/ein-board-eine-regeldatei-dashboard.png)
