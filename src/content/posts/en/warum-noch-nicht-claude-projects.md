---
title: "Why I'm not switching to Claude Projects yet"
description: "Claude Projects hands work to parallel sessions, much like my own setup. But its cloud threads know nothing about what lives only on my Mac."
date: 2026-12-13
project: arbeitsweise
---

I was curious what the new Claude Projects beta has to offer me, and took a detailed look. Interesting: it seems similar to my own workflow. But what are the advantages, and what do I lose?

Projects got a new design in September. A project is now one ongoing conversation, and Claude is the coordinator in it. It takes tasks, starts a thread for each one and reads what the threads report back. A thread is a session of its own, normally in the cloud, with its own branch and its own pull request. Every new thread gets the project's instructions, and cloud threads also get the project memory.

In my setup, [one session on the Mac](/en/blog/ein-board-eine-regeldatei/) has done this since September. It owns the board and merges. An implementer agent does exactly one task in a worktree of its own, and a verifier reads the PR against the code.

Projects has some things my setup doesn't have in this form. Cloud threads keep working when the Mac is shut. An overview shows which threads are done, which PRs are waiting for review and where an answer from me is missing. A thread with an open PR wakes up when CI fails or a review comment arrives, and fixes it.

But a cloud thread knows nothing about what lives only on my Mac. Implementer, verifier, my skills and Claude's memory are in `~/.claude`. Skills and plugins can be turned on in the claude.ai account, but that would be a second copy for me to maintain. Hooks, permission rules and environment variables from `.claude/settings.json` don't apply in a cloud thread, and it doesn't load MCP servers from `.mcp.json`. And it can't reach the Raspberry Pis on my home network.

There is a middle way. A thread can run on your own computer through Remote Control. It then has the Mac's files, MCP servers, hooks and permissions, but starts without the project memory and only runs while the computer is awake.

Then there is usage. According to the docs, every thread is a full session, the coordinator uses tokens of its own, and you hit your plan's limits sooner with a project than with a single session.

Basically, I would lose a lot of my current workflow. I'll take another look at the next announced change.
