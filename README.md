# Product Assistant
A modular assistant that keeps product requirements, implementation knowledge, and decision rationale useful for development agents.

The Product Assistant helps agents understand what a product should do, how it is built, why a direction was explored or selected, and what a change must preserve. Knowledge stays in the project and is maintained during normal development. Agents read only the context relevant to their task.

The same portable skills are intended for Codex, Claude Code, and Kiro. Shared Markdown instructions, requirements, and decision records define the workflow; host-specific installation paths and entry files do not create different behavior.

## Assistant capabilities

These capabilities form **Product Assistant – Documentation**. They work without telemetry or tickets. Performance remains a separate experiment; see the [optional Performance assessment](PERFORMANCE.md).

## Install with npm

This repository prepares `@tobiasoberpaul/product-assistant`. Once its first npm release is published:

```sh
npm install -D @tobiasoberpaul/product-assistant
npm exec -- product-assistant init codex claude kiro
```

Select only the hosts you use. Then ask your agent to apply the installed skills and integrate the shared project policy. Installing skills preserves existing instructions and does not invent requirements or resource explanations. See [installation and updates](INSTALLATION.md).

## Documentation capabilities

| Capability | Responsibility | Installable skill |
| --- | --- | --- |
| Central Requirements Documentation | Maintain intended product behavior centrally, organized by product topic with stable IDs. | [product-requirements](product-requirements/SKILL.md) |
| Decentralized Resource Bound Documentation | Explain implementation, dependencies, and change implications beside the resources, connected through local navigation. | [resource-bound-documentation](resource-bound-documentation/SKILL.md) |
| Exploration and Decision Records | Preserve material findings, alternatives, supported rationale, and open questions from exploration through scoped decisions. | [decision-records](decision-records/SKILL.md) |

A requirement may apply across many files and areas. Its authoritative definition stays central. Local resource documentation links to the relevant ID and explains the implementation. Local decision summaries point to records of significant alternatives and reasons. A record can mature from exploration to an accepted decision; a second document need not copy the same explanation. The capabilities work together or independently.

## Choose what to read

| Question | Reading path |
| --- | --- |
| What must the product do? | Relevant local requirement links → central topic or specific IDs. |
| Where and how should a change be made? | Project navigation → owning directory/group → affected resources. |
| Why was this direction chosen? | Owning document's current-decision summary → relevant record → evidence if needed. |
| What should we explore next? | Relevant requirements and current constraints → overlapping exploration summaries → relevant prior alternatives. |

Do not read every skill reference or the complete decision history on every task. Local summaries identify the next useful link. Routine edits do not need historical records unless they challenge a relevant constraint. [Agent instructions](AGENTS.md#choose-context-by-question) define this repository's actual entry paths.

## Understand information status

The [shared status convention](context-statuses.md) explains how agents use the information. Decision records move through `exploring`, `proposed`, `accepted`, `superseded`, or `abandoned`. Requirements use `active`, `proposed`, or `retired`. Material claims can use `Observation:`, `Hypothesis:`, or `Unknown:` where uncertainty matters.

For a decision, use a single plain-text status field and show that same value as an inline badge in its local discovery summary. `Accepted` means a choice was established within its scope, not that every claim is proven or every requirement is fulfilled. Proposals invite evaluation; superseded records lead to their successors. No external badge service, numerical confidence score, or status stamp on every document is needed.

## Working on a task

1. Find the relevant requirements and implementation area through local documentation or the requirements topic index.
2. Keep the implementation aligned with the intended behavior during the work.
3. For an intentional product change, update affected requirements and local references. Preserve material new findings or rationale in the relevant scoped record; leave still-correct statements unchanged.
4. If configured, run the shared local documentation finish command once at the end of a prompt that changed files.

An implementation defect must never silently redefine a requirement. Requirements describe intended behavior; resource documentation explains the implementation and its relationships. All project documentation produced or maintained by these skills is written in English.

## Entry points

- [Project navigation](product-assistent-documentation.md)
- [This repository's product requirements](requirements/README.md)
- [Agent instructions](AGENTS.md)

## Use the skills in a project

Install the complete capabilities for the hosts you use. For example, from a target project:

```sh
npx skills add Tobias-Oberpaul/documentation --agent codex claude-code kiro-cli --skill product-requirements resource-bound-documentation decision-records
```

This uses the external Skills CLI and its documented host targets. See [cross-agent installation](INSTALLATION.md) for native/manual alternatives, project and user paths, updates, Kiro custom agents, and shared instruction loading. A network connection is needed for remote installation and updates; the skill workflows themselves require no GitHub connection or external service. Each capability remains independently usable.

```text
Use the product-requirements skill to record the confirmed product requirements centrally.
Use the product-requirements skill to maintain requirements for this intentional behavior change.
Use the resource-bound-documentation skill to document this project beside its resources.
Use the decision-records skill to preserve the material alternatives and findings from this exploration.
```

Without an existing convention, the target project's `requirements/README.md` links to requirements by product topic. Local group and directory documentation links only to requirement IDs that matter for changes. Format and integration details live in each skill's reference.

Codex's `$skill-name` and Claude Code/Kiro's `/skill-name` are optional host invocation syntax. The same project policy and once-per-task local finish apply. Optional `agents/openai.yaml` display metadata does not make the core workflows OpenAI-dependent.

## Keep the overhead small

- Record desired behavior from user requests or confirmed product sources. Do not infer binding requirements merely from existing code.
- No mandatory test per requirement, exhaustive file mapping, or additional AI review round. Useful existing evidence may be linked.
- Read and maintain affected requirements and documentation only. Do not create cosmetic updates to statements that remain correct.
- If a project uses `docs:finish`, all capabilities share that single finish step after a prompt with file changes. Questions without changes need no run. Requirements and decision records alone install no npm scripts, hooks, or snapshots.
- Record meaningful findings, not every edit or full chat transcripts. Distinguish a hypothesis or proposed direction from an accepted choice. Other agents can answer from accessible records, not automatically from unpublished work or unseen branches.

See [documentation integration](resource-bound-documentation/references/format.md), [requirements integration](product-requirements/references/format.md), and [decision records and routing](decision-records/references/format.md). Agent instructions establish the workflow; no independent lifecycle monitor enforces that agents follow it.

## Check this repository

Node.js 18 or later with npm is sufficient; no package installation is needed:

```sh
npm run --silent docs:finish
```

This updates local navigation and checks documentation structure. It does not prove factual correctness or requirement fulfillment. Run `npm test` when changing the documentation tooling; its behavior tests do not create a test obligation for product requirements.
