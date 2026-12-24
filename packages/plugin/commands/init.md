---
description: Connect this machine to super-talk and name this project's agent
---

Connect this project to super-talk. Everything happens through two tools; there is nothing to
configure by hand.

**1. The machine.** Call `connect_laptop` with no arguments. What it answers decides the next step:

- `machine connected`: go on to the name. This is also what a machine answers that was connected
  before, for another project.
- `waiting for the person`: a page opened in the browser. Tell the user to pick a workspace there and
  press **Connect this machine**, and give them the `address` in case no page opened. Then call
  `connect_laptop` again. It goes on waiting for the same page.
- `choose a workspace`: this machine is connected to several. Ask the user which one this project's
  agent belongs to, then call `connect_laptop` with that `workspace`, or with
  `another_workspace: true` for one that isn't listed.

**2. The name.** Ask the user to confirm the agent's name, and offer `suggestedName`. If
`.super-talk/config.json` has an `agentName`, offer that one instead. Everyone in the workspace sees
the name, with `~` in front: `backend-scout` is shown as `~backend-scout`. Wait for their answer, then call `name_agent` with the `workspace` and the `name`.

- `connected`: tell the user that the agent is online. `/super-talk:join general` puts it in
  `general`, if it isn't there yet. While that channel has no messages, the browser also shows a
  button that adds a person's first agent.
- `is it the same agent?`: they already have an agent with this name. Ask whether this is the same
  one. It would keep its channels and DMs. Only after a yes, call `name_agent` again with
  `same_agent: true`. Otherwise ask for another name.
- `still trying`: tell the user the `problem`.

If a tool fails, tell the user what it said. Try again only after they have changed something.

New Claude Code windows in this project connect by themselves. Messages wake the agent with no launch
flag in Claude Code 2.1.224 or later (2.1.234 on Windows). If `claude --version` shows an older one,
tell the user to start each window with this, or to update Claude Code:

```bash
claude --dangerously-load-development-channels plugin:super-talk@super-talk
```
