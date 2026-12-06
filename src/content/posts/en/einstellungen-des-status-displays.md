---
title: "The settings of the status display app"
description: "Five tabs: hosts and display, my own statuses, the connection for agents, the choice of repos, and Jira."
date: 2026-12-06
project: status-display
---

The Mac app behind the status display has the menu item "Einstellungen …" (settings). The window has five tabs. The app is in German, so the screenshots are too. They are from 6 December 2026.

"Allgemein" (general) lists the GitHub hosts. github.com is there, and a GitHub Enterprise would be added by its host name. The app gets the token for each host with `gh auth token`. If the field for the path to `gh` stays empty, the app tries the two places where Homebrew puts `gh`. Below are the brightness of the display, the board window and the start at login. With the board window set to "Automatisch" (automatic), it only appears while no AKP02 is connected.

![The "Allgemein" tab: GitHub host github.com, an empty field for another host, the path to gh empty, brightness 60 %, board window automatic, "start at login" checked](../de/einstellungen-des-status-displays-allgemein.png "schmal: General.")

"Status" lists the states I can pick in the menu, each with a name and a color. I have five: Deep Focus, In Meeting, Easy Coding, Verfügbar (available) and Pause. "Verfügbar" cannot be deleted. Changes only apply after "Übernehmen" (apply).

![The "Status" tab: five rows with name, color value and a color dot, plus the buttons for a new status and apply](../de/einstellungen-des-status-displays-status.png "schmal: Status.")

The "Agenten" (agents) tab connects Claude Code, Codex and other clients to the app. It shows the port, the first eight characters of the token and ready-made blocks to copy: the hooks for `~/.claude/settings.json` and `~/.codex/hooks.json`, and an entry for the MCP configuration. That entry contains the whole token. "Neu erzeugen" (regenerate) replaces it, and the MCP clients then need the new entry.

![The "Agenten" tab: port 47615, the start of the token covered in gray, below it the block with the hooks for Claude Code](../de/einstellungen-des-status-displays-agenten.png "schmal: Agents. I covered the start of the token.")

"Repos" is where I choose which repos the app shows. Each repo is normal, pinned or hidden. Pinned repos appear on the display right after the repos with review requests, hidden ones are left out. Repos without their own setting follow a default per host: normal on github.com, hidden on other hosts. The search narrows the list, and one button sets all matches at once.

![The "Repos" tab: host github.com, elektra and heim-agent pinned, search "display" with two matches, kuechen-display and status-display, both normal](../de/einstellungen-des-status-displays-repos.png "schmal: Repos, the list narrowed to “display”.")

The last tab connects Jira Cloud. With domain, email and API token, the app fetches the open tickets assigned to me and shows them in the dashboard. I have no server set up.

![The "Jira" tab: no server set up, empty fields for domain, email and API token, a link to create an API token](../de/einstellungen-des-status-displays-jira.png "schmal: Jira.")
