---
title: "Rotating keys after the Railway incident"
description: "After an incident at Railway I replaced every secret stored there on 22 October: six keys and three database passwords."
date: 2026-10-22
---

On 22 October an email arrived from Railway, where my recipe app runs.

![Excerpt from Railway's email: an unauthorized third party may have accessed encrypted environment variables and decrypted some of them. The advice is to revoke and reissue everything stored there.](../de/alle-schluessel-an-einem-tag-mail.png "schmal: From Railway's email, 22 October 2026.")

Three services were running in the Railway project at the time: the recipe app, the web page of the language course, and Postgres. I assumed that every variable there could have been read, and replaced all of them.

For the recipe app that meant the Anthropic key, the key for sending email, the token for image storage on Cloudflare R2, the Google OAuth secret, the session secret and the one for the agent interface. Three database users got new passwords as well. With the new session secret everyone was logged out once.

The keys depend on each other, and that was most of the work. The secret of the agent interface is also on the phone, and the database passwords are on two Raspberry Pis, in four services. After the change I restarted each service and looked for login errors in its log. I checked that the old password was really dead by trying to log in with it.

Then came the logs: GitHub's security log, usage at Anthropic, sent emails, the contents of the image storage. Nothing stood out.

Railway had blocked builds at first, so the new values only went live in the evening. It helped that the secrets were already in 1Password and that a script distributes them to the Pis. Since 2 November the Railway configuration is in the repo as code, too.
