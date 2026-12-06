# assistant
Own the cross-capability decision about preserving rationale and routing agent context.

`assistant.decision-context-routing.md` records the scoped choice to preserve exploration findings and accepted decisions in one lifecycle, with task-specific context routes. It captures the actual rationale of this workflow change rather than an invented past decision.

The portability rationale extends that same workflow to Codex, Claude Code, and Kiro through shared artifacts and minimal entry differences. Consult it when deciding whether a proposed host adapter would duplicate policy or add unnecessary per-task work.

## Current decision

- [Context routing and decision records](assistant.decision-context-routing.md) — `accepted` for this repository; consult when changing capability boundaries, lifecycle meanings, or how agents choose what to read.
- [Package boundaries and shared design](assistant.decision-package-boundaries.md) — `accepted` for Documentation distribution and shared website foundations; the Performance integration remains proposed. `assistant.decision-package-boundaries.md` records the scope, rejected alternatives and temporary delivery constraint.

The record implements [REQ-ROUTING-001](requirements/skill-contracts.md#req-routing-001). Detailed skill mechanics remain with the owning capability.
