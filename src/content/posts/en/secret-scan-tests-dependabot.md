---
title: "Secret scan, tests in CI and Dependabot in one evening"
description: "On 16 August four repos got the same three checks in one evening: gitleaks, tests in GitHub Actions and Dependabot with auto-merge."
date: 2026-08-16
project: arbeitsweise
---

On 16 August four of my five repos got the same three checks in one evening. The fifth, the one for Elektra, got only the first that evening. Tests and Dependabot followed there in September.

The first is a secret scan with gitleaks. Since then it runs in all five on every pull request and on every push to `main`. There are also two git hooks, before the commit and before the push, so a key never leaves the machine in the first place. The history of the recipe app was searched once in full beforehand, and nothing was found.

The second is the tests. At 8:58 pm the test suite of the recipe app ran completely in GitHub Actions, and half an hour later the tests of the phone, the home agent and the language course ran there too.

The third is Dependabot. At 10:30 pm the same workflow was added to the four repos: an update from Dependabot is accepted on its own as soon as the tests are green. Major version jumps are excluded, those get read first.

Today `main` is protected in all project repos. Nothing gets in there without green checks, not from Claude either.
