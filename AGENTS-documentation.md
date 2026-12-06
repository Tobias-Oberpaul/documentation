# AGENTS
Route agent context by question and establish the shared requirements, documentation, and decision workflow.

`AGENTS.md` records question-based reading routes, the English-language rule, requirements entry point, local documentation conventions, decision status and evidence rules, and the shared finish. Agents can follow this structure without an installed skill.

The portability section keeps one shared policy for Codex, Claude Code, and Kiro. The [Claude entry](CLAUDE-documentation.md) imports that policy without duplicating it; host setup details remain in [installation guidance](INSTALLATION-documentation.md).

Its information-status section carries the essential interpretation rules and links the [shared convention](context-statuses.md) for ambiguous labels. Preserve [REQ-CONTEXT-002](requirements/skill-contracts.md#req-context-002) when changing applicability, acceptance, or claim-basis semantics.

For behavior changes preserve [REQ-REQUIREMENTS-002](requirements/skill-contracts.md#req-requirements-002); for workflow changes preserve the shared finish in [REQ-WORKFLOW-003](requirements/skill-contracts.md#req-workflow-003).

Context selection follows [REQ-ROUTING-001](requirements/skill-contracts.md#req-routing-001); decision source distinctions follow [REQ-DECISIONS-002](requirements/skill-contracts.md#req-decisions-002).
