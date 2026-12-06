# README
Introduce assistant capabilities and reading routes for requirements, implementation, and decision rationale.

`README.md` presents the assistant as a whole, explains requirements, resource documentation, and decision records, and routes questions to the relevant context. It documents independent installation, a record's exploration-to-decision lifecycle, and the shared low-overhead finish.

Setup examples now target Codex, Claude Code, and Kiro through the same skill bodies. Keep the [installation guide](INSTALLATION-documentation.md) aligned with [REQ-COMPAT-001](requirements/skill-contracts.md#req-compat-001); host-specific invocation syntax is optional, not part of the workflow contract.

The status introduction points to the [shared convention](context-statuses.md) and distinguishes decision acceptance from requirement applicability and factual evidence. It does not promise automatic verification or prescribe badges for every document.

Preserve [REQ-SKILLS-001](requirements/skill-contracts.md#req-skills-001) and [REQ-CONTEXT-001](requirements/skill-contracts.md#req-context-001) when changing the assistant's scope or language policy.

Reading guidance follows [REQ-ROUTING-001](requirements/skill-contracts.md#req-routing-001). The [current workflow decision](assistant-documentation.md) explains the selected structure when rationale is needed.
