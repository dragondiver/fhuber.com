---
title: "Recipe import and Playwright tests for mise-en-place"
description: "Import from websites and PDFs, plus Playwright tests with a login route of their own."
date: 2026-05-03
project: mise-en-place
---

Until early May every recipe in mise-en-place had to be typed in or photographed. On 3 May import from websites was added. The app fetches the page and reads the recipe from the JSON-LD block (schema.org/Recipe) that most recipe sites embed for search engines. Only when that block is missing does Claude get the page text and pull out ingredients and steps. PDFs take the same route through unpdf.

Some sites block requests that come from a server. Two days later there was a second route for those, through Jina Reader.

Playwright came into the project on the same 3 May, with end-to-end tests for login, recipes, settings and the shopping list. Login works through a link sent by email, which a test cannot follow. So there is a second login route for tests only, and it does not exist unless the environment variable `ALLOW_TEST_AUTH` is set. The procedure is written down in AGENTS.md so that Claude Code runs the tests itself after a change.

The two GitHub Actions from Anthropic were added as well: Claude answers in pull requests and writes a review. With 43 commits it was the busiest day of the project.
