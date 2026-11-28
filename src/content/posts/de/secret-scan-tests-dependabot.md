---
title: "Secret-Scan, Tests in CI und Dependabot an einem Abend"
description: "Am 16. August bekamen vier Repos an einem Abend dieselben drei Prüfungen: gitleaks, Tests in GitHub Actions und Dependabot mit Auto-Merge."
date: 2026-08-16
project: arbeitsweise
---

Am 16. August bekamen vier meiner fünf Repos an einem Abend dieselben drei Prüfungen. Das fünfte, das von Elektra, bekam an dem Abend nur die erste. Tests und Dependabot folgten dort im September.

Die erste ist ein Secret-Scan mit gitleaks. Er läuft seitdem in allen fünf bei jedem Pull Request und bei jedem Push nach `main`. Dazu kommen zwei Git-Hooks, vor dem Commit und vor dem Push, damit ein Schlüssel den Rechner gar nicht erst verlässt. Die Historie der Rezepte-App wurde vorher einmal ganz durchsucht, gefunden wurde nichts.

Die zweite sind die Tests. Um 20:58 Uhr lief die Testsuite der Rezepte-App vollständig in GitHub Actions, eine halbe Stunde später liefen auch die Tests von Telefon, Heim-Agent und Sprachkurs dort.

Die dritte ist Dependabot. Um 22:30 Uhr kam in den vier Repos derselbe Workflow dazu: Ein Update von Dependabot wird von selbst übernommen, sobald die Tests grün sind. Große Versionssprünge sind ausgenommen, die werden vorher gelesen.

Heute ist `main` in allen Repos der Projekte geschützt. Ohne grüne Prüfungen kommt dort nichts hinein, auch nicht von Claude.
