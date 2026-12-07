# Product Assistant
A modular assistant that keeps product requirements, implementation knowledge, and decision rationale useful for development agents.

The Product Assistant helps agents understand what a product should do, how it is built, why a direction was explored or selected, and what a change must preserve. Knowledge stays in the project and is maintained during normal development. Agents read only the context relevant to their task.

The same portable skills are intended for Codex, Claude Code, and Kiro. Shared Markdown instructions, requirements, and decision records define the workflow; host-specific installation paths and entry files do not create different behavior.

## Capabilities

- [Central requirements](product-requirements/SKILL.md) keep intended product behavior in one place.
- [Resource bound documentation](resource-bound-documentation/SKILL.md) explains implementation beside the relevant files.
- [Exploration and decision records](decision-records/SKILL.md) preserve findings, alternatives and reasons.

## Get started

- [Website](https://tobias-oberpaul.github.io/product-assistant/) — See how the assistant connects project knowledge.
- [Setup and updates](INSTALLATION.md) — Install the skills for Codex, Claude Code, or Kiro.
- [Documentation](DOCUMENTATION.md) — Work with the capabilities and follow the right context for a task.

## Work on this repository

Start at [local project navigation](product-assistent-documentation.md), follow the affected requirements and resource documentation, and keep them current during changes.

After changing files, run:

```sh
npm run --silent docs:finish
```

Run `npm test` when changing the tooling. The structural documentation check does not establish factual correctness or requirement fulfillment.
