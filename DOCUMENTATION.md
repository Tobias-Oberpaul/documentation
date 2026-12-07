# Documentation
Use the Product Assistant to keep product intent, implementation knowledge, and decision rationale connected for development agents.

For installation, host configuration, and updates, start with [Setup](INSTALLATION.md). This guide explains how to work with the installed skills.

## Capabilities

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

## Preserve the product's why

Product and feature context includes the problem or opportunity, intended audience, and expected user benefit alongside intended behavior. Keep this explanation at the relevant product or topic level, or link to its authoritative source; individual requirements do not need repeated fields.

For downstream work such as a release video, start with this maintained context, follow the relevant requirements, and use resource documentation and implementation evidence to establish what was actually delivered. The consumer turns the documented purpose and supported behavior into a story. Users should not have to explain the same why again.

If the problem, audience, or benefit is materially missing, record and clarify that gap in the product documentation using supported sources or user input. Do not infer a product promise from a code diff. Expected benefits remain expectations until evidence supports an outcome; numerical improvement claims need relevant evidence. Documentation makes context available through explicit links, not automatic access to every project or unpublished artifact.

## Understand information status

The [shared status convention](context-statuses.md) explains how agents use the information. Decision records move through `exploring`, `proposed`, `accepted`, `superseded`, or `abandoned`. Requirements use `active`, `proposed`, or `retired`. Material claims can use `Observation:`, `Hypothesis:`, or `Unknown:` where uncertainty matters.

For a decision, use a single plain-text status field and show that same value as an inline badge in its local discovery summary. `Accepted` means a choice was established within its scope, not that every claim is proven or every requirement is fulfilled. Proposals invite evaluation; superseded records lead to their successors. No external badge service, numerical confidence score, or status stamp on every document is needed.

## Working on a task

1. Find the relevant requirements and implementation area through local documentation or the requirements topic index.
2. Keep the implementation aligned with the intended behavior during the work.
3. For an intentional product change, update affected requirements and local references. Preserve material new findings or rationale in the relevant scoped record; leave still-correct statements unchanged.
4. If configured, run the shared local documentation finish command once at the end of a prompt that changed files.

An implementation defect must never silently redefine a requirement. Requirements describe intended behavior; resource documentation explains the implementation and its relationships. All project documentation produced or maintained by these skills is written in English.

## Ask your agent

```text
Use the product-requirements skill to record the confirmed product requirements centrally.
Use the product-requirements skill to maintain requirements for this intentional behavior change.
Use the resource-bound-documentation skill to document this project beside its resources.
Use the decision-records skill to preserve the material alternatives and findings from this exploration.
```

The skills maintain the same project artifacts in Codex, Claude Code, and Kiro. Use the host’s supported skill invocation or refer to the skill by name in your request.

## Keep the overhead small

- Record desired behavior from user requests or confirmed product sources. Do not infer binding requirements merely from existing code.
- No mandatory test per requirement, exhaustive file mapping, or additional AI review round. Useful existing evidence may be linked.
- Read and maintain affected requirements and documentation only. Do not create cosmetic updates to statements that remain correct.
- If a project uses `docs:finish`, all capabilities share that single finish step after a prompt with file changes. Questions without changes need no run. Requirements and decision records alone install no npm scripts, hooks, or snapshots.
- Record meaningful findings, not every edit or full chat transcripts. Distinguish a hypothesis or proposed direction from an accepted choice. Other agents can answer from accessible records, not automatically from unpublished work or unseen branches.

See [documentation integration](resource-bound-documentation/references/format.md), [requirements integration](product-requirements/references/format.md), and [decision records and routing](decision-records/references/format.md). Agent instructions establish the workflow; no independent lifecycle monitor enforces that agents follow it.
