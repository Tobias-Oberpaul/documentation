# assistant
Preserve exploration and decision rationale through scoped records and selective local reading routes.

Status: accepted
Scope: the Product Assistant workflow in this repository
Question: How should agents preserve reasons as capabilities and project context grow?
Current conclusion: Use one decision-record workflow from exploration to accepted choice, with compact local summaries and reading routes based on the task's question.

## Basis and rationale

The user requested durable explanations of explored alternatives and decisions, while emphasizing a clear structure and guidance about when agents should read each type of information. Earlier requests established low overhead, English output, and a shared finish step. This record describes the implementation chosen within that request; it makes no claim of wider organizational agreement.

Requirements answer what the product should do. Resource documents answer where and how it is implemented. Scoped records answer why a direction was explored or selected. Agents open history only when those reasons affect the task.

## Alternatives considered

- Separate mandatory exploration logs and ADRs would duplicate explanations and require synchronizing two narratives for the same question. A record can mature instead.
- Full chat transcripts would add large amounts of context and still require extracting the actual observation, choice, and scope. Concise supported summaries are sufficient.
- Reading every capability and decision on every task would defeat selective navigation. Local summaries identify which record is relevant.

## Consequences

The new capability supplies statuses, evidence rules, and reusable routing guidance. It introduces no script, mandatory test, extra AI review round, or publishing action. Existing skills link to decision context only when relevant and remain independently usable. Parallel work may use separate scoped records; availability still depends on accessible files or artifacts.

The governing rules are [REQ-DECISIONS-001](requirements/skill-contracts.md#req-decisions-001), [REQ-DECISIONS-002](requirements/skill-contracts.md#req-decisions-002), and [REQ-ROUTING-001](requirements/skill-contracts.md#req-routing-001).
