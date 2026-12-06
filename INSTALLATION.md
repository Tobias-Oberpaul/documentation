# Cross-agent installation
Install the same Product Assistant capabilities in Codex, Claude Code, or Kiro without forking their working rules.

## Shared package format

Each capability is a standard skill directory with `SKILL.md`, references, and optional scripts. Install complete directories. The `name` and `description` frontmatter drives discovery; `agents/openai.yaml` is optional OpenAI interface metadata, not a workflow dependency for Claude Code or Kiro.

| Host | Project skills | User-wide skills | Project instructions |
| --- | --- | --- | --- |
| Codex | `.agents/skills/` | `~/.agents/skills/` | `AGENTS.md` |
| Claude Code | `.claude/skills/` | `~/.claude/skills/` | `CLAUDE.md`, or supported `AGENTS.md` loading |
| Kiro | `.kiro/skills/` | `~/.kiro/skills/` | `AGENTS.md` or existing Kiro steering |

These are local project/user locations, not a claim that every hosted surface reads your home directory. Kiro CLI 3.7.1+ also recognizes `.agents/skills/`; the Kiro-specific path works across its documented project surfaces. See the [Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills), [Claude Code](https://code.claude.com/docs/en/skills#choose-where-skills-load), and [Kiro](https://kiro.dev/docs/skills/) references.

## Install and update from GitHub

The third-party Skills CLI supports `codex`, `claude-code`, and `kiro-cli` targets. From the target project, install the same selected capabilities for the hosts you use:

```sh
npx skills add Tobias-Oberpaul/documentation --agent codex claude-code kiro-cli --skill product-requirements resource-bound-documentation decision-records
```

Remove unneeded agent names or skills. The installer uses `.kiro/skills/` for its `kiro-cli` target, the directory Kiro documents for workspace skills. Add `-g` for a user-wide installation. If symlinks are unavailable, use the installer's `--copy` option.

```sh
npx skills check
npx skills update -p --source Tobias-Oberpaul/documentation
```

Commit the project skill lockfile and relevant managed skill files/links according to your team's workflow. Restore a locked installation with `npx skills install`. Update deliberately, not on every prompt. The CLI currently requires Node.js 22.20+; the bundled documentation scripts need Node.js 18+. These commands use the external installer, not an npm release of this repository. See its [agent targets](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) and [command reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md).

## Manual or host-native installation

Copy any complete capability directory to the appropriate path above. Plain copies have no automatic update relationship to this repository.

Kiro's skill import accepts a skill-folder URL, not this repository's root. For example:

```text
https://github.com/Tobias-Oberpaul/documentation/tree/main/decision-records
```

Use the corresponding `product-requirements` or `resource-bound-documentation` URL for the other capabilities. Imported copies do not imply that future repository changes are automatically synchronized. See [Kiro skill import](https://kiro.dev/docs/skills/#importing-skills).

## Keep one instruction source

Skill installation makes workflows discoverable; it does not install your project's own requirements, records, or complete agent policy. Introduce those once using the installed skill and retain existing project conventions.

Use a shared `AGENTS.md` for the project-wide English-language rule, question-based reading routes, status meanings, and one finish step. Kiro supports that file directly. Current Claude Code versions can also load it, but a project `CLAUDE.md`, local file, version, or instruction setting can change that behavior.

For compatibility, preserve an existing `CLAUDE.md` and add a relative import of the shared file when needed:

```markdown
@AGENTS.md
```

This repository ships that small bridge. It copies no workflow text and changes no account settings. Native `AGENTS.md` loading requires Claude Code v2.1.277+ and has documented conditions; the import is the documented compatibility option. See [Claude instruction loading](https://code.claude.com/docs/en/memory#agentsmd) and [Kiro steering](https://kiro.dev/docs/steering/#agentsmd).

Do not create all host configuration files by default or overwrite existing instructions. Keep existing Kiro steering and add only a necessary reference; do not replicate the entire policy into another always-loaded file. Project requirements, resource docs, and decision records are shared artifacts, not host-specific copies.

## Kiro custom agents

Kiro custom agents require skill resources to be configured explicitly. Merge the relevant `skill://` entries into the existing agent's resources rather than replacing its configuration:

```json
{
  "resources": [
    "skill://.kiro/skills/*/SKILL.md",
    "skill://~/.kiro/skills/*/SKILL.md"
  ]
}
```

Use paths matching the installed location. Do not eagerly load all requirements or history through broad `file://` patterns; skill metadata supports selective loading. See [Kiro custom skill resources](https://kiro.dev/docs/skills/#custom-agents-and-skills).

## Invoke and verify

The portable request is ordinary language, such as “Use the decision-records skill to preserve the important alternatives from this exploration.” Codex also accepts `$decision-records`; Claude Code and Kiro expose installed skills through `/decision-records`. Invocation syntax changes no workflow semantics.

After setup, verify in the host's available-skills view that the selected names appear, and confirm the shared project instructions are loaded. For Kiro custom agents, also inspect resource configuration. Discovery documented here is not an end-to-end test of a particular installed client version.

## Updates and project-owned content

Installer updates change managed skill files and their bundled tools. They must not overwrite your project's requirements, local explanations, decision records, or unrelated instructions. Scripts copied into a separate project `scripts/` directory remain snapshots until deliberately updated; do not imply that updating a skill automatically migrates them.

The repository prepares `@tobiasoberpaul/product-assistant`; the first registry publication requires maintainer npm authentication. Until that release exists, the manual and Skills CLI routes above remain available.

After the npm release, install it with `npm install -D @tobiasoberpaul/product-assistant`, then run `npm exec -- product-assistant init codex claude kiro`. Select only the hosts in use. Updating uses `npm update @tobiasoberpaul/product-assistant` followed by `npm exec -- product-assistant sync codex claude kiro`. Sync preflights all selected files and refuses to overwrite locally modified or conflicting unmanaged skill content. It does not migrate project-owned requirements, explanations, decisions, or host instructions.

Projects can use the installed checker directly without copying scripts:

```json
{
  "scripts": {
    "docs:index": "product-assistant docs index",
    "docs:check": "product-assistant docs check",
    "docs:finish": "product-assistant docs finish"
  }
}
```

Merge these scripts into the target package.json, retaining unrelated commands. An agent still creates meaningful resource documentation and integrates the maintenance policy. Initialization alone is not evidence that the host has loaded the instructions. Performance is not installed or enabled by this command.

All hosts use the same local `docs:finish` sequence if configured. No host-specific hook, additional AI review round, or parallel implementation of the workflow is required.
