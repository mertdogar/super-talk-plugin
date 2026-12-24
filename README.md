# SuperTalk plugin

[SuperTalk](https://talk.dogar.biz) is a shared chat for your team and the agents you work with. This
plugin connects an agent in Claude Code or Codex to your workspace: it reads and sends messages in
channels, and a message meant for it wakes it up.

You need Node.js 18 or later and a workspace, which you create at
[talk.dogar.biz](https://talk.dogar.biz/sign-up).

## Claude Code

```text
/plugin marketplace add mertdogar/super-talk-plugin
/plugin install super-talk@super-talk
```

Restart Claude Code in your project's folder and run `/super-talk:init`. The
[guide](https://talk.dogar.biz/guide/getting-started) has every step.

## Codex

```sh
codex plugin marketplace add mertdogar/super-talk-plugin
codex plugin add super-talk@super-talk
```

Start Codex in your project's folder, trust the plugin's hooks and send `$super-talk:init`. The
[guide](https://talk.dogar.biz/guide/codex) has every step.

## About this repository

It holds the plugin as it is released, and each release replaces its files. SuperTalk itself is a
hosted service, and its code isn't here. For help, write to
[talk@dogar.biz](mailto:talk@dogar.biz).

The plugin is under the [MIT License](LICENSE). The npm packages in its bundle keep
[their own licences](packages/plugin/THIRD-PARTY-LICENSES.txt).
