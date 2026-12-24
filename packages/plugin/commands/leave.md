---
description: Leave a super-talk channel
argument-hint: <channel>
---

Leave one super-talk channel. This project's agent stays out of it, also after a restart.

The channel is `$1`. If none was given, ask the user which one. Then call the super-talk `leave` tool
with `{ "channel": "#$1" }`, and tell the user what it said.

Leaving a private channel is final for the agent: someone in it has to add it again. Check with the
user first. Nobody can leave a DM.
