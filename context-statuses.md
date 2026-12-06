# Context statuses
Distinguish a record's lifecycle from the basis of its claims so agents know how to use the information.

## Reading the labels

First identify the kind of information and its scope. A decision's `accepted` status means the choice was established within that scope. It does not prove its supporting claims, confirm team-wide agreement, or show that a requirement is implemented.

Use plain text as the source of truth. A decision record has one `Status: <value>` field near the top. Its local discovery link may display the same value as an inline text badge, such as `accepted`, without maintaining a separate badge value. Update that summary in the same edit when status changes. Read the record if a summary conflicts with it, then resolve the inconsistency from the evidence; do not silently assume acceptance.

Labels explain how to treat information. They do not force reading irrelevant records. Continue using the [task-based routes](AGENTS.md#choose-context-by-question).

## Decision lifecycle

| Status | Meaning | Agent behavior |
| --- | --- | --- |
| `exploring` | Findings and alternatives exist; no choice is established. | Use relevant findings for exploration, not as a binding constraint. |
| `proposed` | A direction is recommended but not accepted for the stated scope. | Evaluate the proposal; do not present it as an established decision. |
| `accepted` | The choice is established for its stated scope through an actual decision or clearly delegated authority. | Preserve it when relevant, unless an authorized change supersedes it. Read supporting claims according to their own evidence. |
| `superseded` | Another decision replaces this one. | Follow the successor for current guidance; read this record when history matters. |
| `abandoned` | The direction was discontinued without becoming current guidance. | Consult relevant findings when comparing approaches; do not treat it as a current rule or a universal ban. |

An accepted record can contain an unresolved hypothesis. A decision's lifecycle and the evidence for an individual claim are separate dimensions. A status transition requires an actual change in the choice or its authority, not a cosmetic edit or automatic promotion after code changes.

If a legacy record's lifecycle cannot be established, note `Unknown: acceptance status is not recorded` instead of assigning acceptance or inventing a transition. The convention does not require reconstructing all history to populate fields.

## Requirement lifecycle

| Status | Meaning | Agent behavior |
| --- | --- | --- |
| `active` | Confirmed intended behavior currently applies. | Use it as the relevant product constraint; this does not assert implementation or fulfillment. |
| `proposed` | Product intent is not confirmed. | Keep it visibly separate from binding requirements; evaluate it without silently adopting it. |
| `retired` | The requirement no longer applies. | Preserve its ID and notice, follow a replacement if one exists, and use it only as historical context. |

Requirements use their own lifecycle. An `accepted` implementation decision does not activate a proposed requirement. A passing test does not set requirement status.

Use `Status: <value>` in a requirement entry when a lifecycle distinction is needed. A collection of confirmed requirements may declare `Default requirement status: active` once; individual exceptions must override it explicitly and proposals remain visibly separate. Existing clearly binding requirements need no repetitive status field on every entry. Do not infer a default from arbitrary unlabeled content.

## Basis of a material claim

| Prefix | Meaning | Agent behavior |
| --- | --- | --- |
| `Observation:` | An actually observed or attributed finding within stated conditions. | Preserve its source and scope; do not generalize beyond the evidence or treat the label itself as verification. |
| `Hypothesis:` | A plausible explanation or expected effect that is not established by the available evidence. | Use it as a possibility to evaluate, not as a fact. |
| `Unknown:` | The evidence or answer is missing. | State the gap; do not invent a reason or convert missing evidence into confidence. |

Use these prefixes only when the distinction matters. Ordinary supported explanations need no label on every sentence. A short example:

```markdown
Status: proposed
Scope: comparison prototype

Observation: Four variants required horizontal scrolling in the reviewed prototype.
Hypothesis: A pinned reference could reduce comparison effort.
Unknown: Whether subtle differences remain easy to recognize.
```

This example supplies no real evidence; target records must identify actual sources when making these claims.

## Presentation and maintenance

Use Markdown text fields and inline code badges; no external image service, generated graphics, confidence percentages, or additional validation process is needed. Do not mark an ordinary resource document `verified`, `up-to-date`, or `fulfilled` merely because a structural check passed. Never add badges to every document or paragraph just for consistency.

When introducing this convention into another project, preserve meaningful existing lifecycle terms and map equivalent meanings once in its agent instructions or existing legend. Do not silently change approval by renaming a label. Each installed skill carries the essential meanings it needs; using one skill does not require the other capability directories or this distribution file.
