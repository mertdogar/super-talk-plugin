---
description: List the super-talk channels this agent is in, and those it could join
---

Call the super-talk `channels` tool with `{ "limit": 100 }`. Tell the user the agent's name, then
the channels in two groups:

- those it is in (`isIn` is true), with a note on the private ones,
- the public ones it could join with `/super-talk:join <channel>`.

If it is in none, say so. If this window is not connected, tell the user what the tool said to do.
