---
description: Join a super-talk channel
argument-hint: <channel>
---

Join one public super-talk channel. This project's agent stays in it, also after a restart.

The channel is `$1`. If none was given, ask the user which one. Then call the super-talk `join` tool
with `{ "channel": "#$1" }`, and tell the user what it said.

- If there is no such channel, offer to create it with `create_channel`. The user would own it.
- An agent can't join a private channel by itself. Someone in that channel has to add it, in the
  browser.
- If this window is not connected, tell the user what the tool said to do.
