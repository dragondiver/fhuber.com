---
title: "A dashboard for pull requests"
description: "On 28 September the app behind the status display got a window that sorts which pull requests are waiting for me."
date: 2026-09-28
project: status-display
---

The status display shows one line: "3 to review". It did not say which three. So one day after its first version the Mac app got a dashboard.

The window has three columns. On the left are the sections and the repos, in the middle the list, on the right the details of the selected pull request: author, reviews, CI status, number of changed files and whether it is free of conflicts. The sections are "Waiting for you", "Code owner reviews", "Your PRs" and "Already approved". The running agents are listed below them.

![The dashboard on 28 November 2026: three draft PRs of my own in kuechen-display, on the right the details of the selected one with "3 of 3 green"](../de/dashboard-fuer-pull-requests-fenster.png "The dashboard on 28 November 2026.")

The counting had to be tightened a few times. A review someone asks me for counts differently from one that falls to me as code owner. Drafts do not count as open PRs of my own, and a red CI on a draft is not an alarm.

The agents report on their own. Claude Code and Codex call a subcommand of the app through their hooks, other clients use an MCP tool called `report_status`. Both end up at an interface on 127.0.0.1.

The app is written in Swift and MIT licensed. Anyone without an AKP02 can show the board as a window.
