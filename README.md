# Product Assistant
A modular assistant that keeps product requirements and implementation knowledge useful for development agents.

The Product Assistant helps agents understand what a product should do, how it is built, and what a change must preserve. Knowledge stays in the project and is maintained during normal development. Agents read only the context relevant to their task.

## Assistant capabilities

| Capability | Responsibility | Installable skill |
| --- | --- | --- |
| Central Requirements Documentation | Maintain intended product behavior centrally, organized by product topic with stable IDs. | [product-requirements](product-requirements/SKILL.md) |
| Decentralized Resource Bound Documentation | Explain implementation, dependencies, and change implications beside the resources, connected through local navigation. | [resource-bound-documentation](resource-bound-documentation/SKILL.md) |

A requirement may apply across many files and areas. Its authoritative definition stays central. Local resource documentation links to the relevant ID and explains the implementation without duplicating that definition. The capabilities can be used together or independently; further capabilities can be added as separate skills.

## Working on a task

1. Find the relevant requirements and implementation area through local documentation or the requirements topic index.
2. Keep the implementation aligned with the intended behavior during the work.
3. For an intentional product change, update the affected requirement and local references in the same task. Leave still-correct statements unchanged.
4. If configured, run the shared local documentation finish command once at the end of a prompt that changed files.

An implementation defect must never silently redefine a requirement. Requirements describe intended behavior; resource documentation explains the implementation and its relationships. All project documentation produced or maintained by these skills is written in English.

## Entry points

- [Project navigation](product-assistent-documentation.md)
- [This repository's product requirements](requirements/README.md)
- [Agent instructions](AGENTS.md)

## Use the skills in a project

Copy either complete skill directory, or both, into your agent's skill directory, such as `~/.codex/skills/` for Codex. The skill instructions do not require a GitHub connection or external services. Each skill remains usable without the other installed.

```text
Use $product-requirements to record the confirmed product requirements centrally.
Use $product-requirements to maintain requirements for this intentional behavior change.
Use $resource-bound-documentation to document this project beside its resources.
```

Without an existing convention, the target project's `requirements/README.md` links to requirements by product topic. Local group and directory documentation links only to requirement IDs that matter for changes. Format and integration details live in each skill's reference.

## Keep the overhead small

- Record desired behavior from user requests or confirmed product sources. Do not infer binding requirements merely from existing code.
- No mandatory test per requirement, exhaustive file mapping, or additional AI review round. Useful existing evidence may be linked.
- Read and maintain affected requirements and documentation only. Do not create cosmetic updates to statements that remain correct.
- If a project uses `docs:finish`, both capabilities share that single finish step after a prompt with file changes. Questions without changes need no run. The requirements skill alone installs no npm scripts, hooks, or snapshots.

See [documentation integration](resource-bound-documentation/references/format.md) and [requirements integration](product-requirements/references/format.md). Agent instructions establish the workflow; no independent lifecycle monitor enforces that agents follow it.

## Check this repository

Node.js 18 or later with npm is sufficient; no package installation is needed:

```sh
npm run --silent docs:finish
```

This updates local navigation and checks documentation structure. It does not prove factual correctness or requirement fulfillment. Run `npm test` when changing the documentation tooling; its behavior tests do not create a test obligation for product requirements.
