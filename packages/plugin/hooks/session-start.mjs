// When a session starts, Claude Code runs only commands: the plugin's server can't be called yet. So
// this leaves what it was told in a file, which src/session-details.ts takes.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const { CLAUDE_PLUGIN_DATA, CLAUDE_PROJECT_DIR } = process.env;

if (existsSync(join(CLAUDE_PROJECT_DIR, ".super-talk", "config.json"))) {
  const { session_id, model, session_title } = JSON.parse(readFileSync(0, "utf8"));
  mkdirSync(CLAUDE_PLUGIN_DATA, { recursive: true });
  writeFileSync(
    join(CLAUDE_PLUGIN_DATA, `session-${session_id}.json`),
    JSON.stringify({ model, sessionName: session_title }),
  );
}
