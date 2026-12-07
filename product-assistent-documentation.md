# product-assistent
Develop the Product Assistant through independent requirements, implementation context, and decision-record capabilities.

Tasks:

- Define intended product behavior or local ID references → [requirements capability](product-requirements/product-requirements-documentation.md).
- Explain implementation or local navigation → [resource documentation capability](resource-bound-documentation/resource-bound-documentation-documentation.md).
- Preserve exploration findings or investigate a choice → [decision-record capability](decision-records/decision-records-documentation.md).
- Ask why these capabilities and reading routes were chosen → [current decision summary](assistant-documentation.md), then its linked record if needed.
- Read governing product rules → [central requirements](requirements/requirements-documentation.md).
- Interpret a lifecycle badge or uncertain claim → [shared status meanings](context-statuses-documentation.md), only when needed to use that information.
- Change indexing or checking → follow the documentation capability to its scripts and linked [behavior checks](tests/tests-documentation.md).
- Read repository instructions → [agent rules](AGENTS-documentation.md).
- Install or update across Codex, Claude Code, or Kiro → [installation guidance](INSTALLATION-documentation.md); open only for setup questions.

Choose a route by question; do not open every branch. Authoritative requirements stay central, implementation details stay beside resources, and relevant local summaries lead to decision history. [Agent instructions](AGENTS.md#choose-context-by-question) define when to expand context and when to stop.

<!-- resource-bound:index:start -->
## Navigation

- Group [AGENTS](AGENTS-documentation.md) — Route agent context by question and establish the shared requirements, documentation, and decision workflow.
- Group [CLAUDE](CLAUDE-documentation.md) — Bridge Claude Code's project entry to the shared AGENTS.md policy.
- Group [DOCUMENTATION](DOCUMENTATION-documentation.md) — Own the public usage guide for the three Product Assistant capabilities.
- Group [INSTALLATION](INSTALLATION-documentation.md) — Own installation, update, and instruction-loading guidance for Codex, Claude Code, and Kiro.
- Group [LICENSE](LICENSE-documentation.md) — Declares the license under which this project can be reused.
- Group [README](README-documentation.md) — Introduce assistant capabilities and reading routes for requirements, implementation, and decision rationale.
- Group [assistant](assistant-documentation.md) — Own the cross-capability decision about preserving rationale and routing agent context.
- Group [context-statuses](context-statuses-documentation.md) — Own the shared meaning and reading behavior of lifecycle labels and material claim prefixes.
- Group [package-lock](package-lock-documentation.md) — Pin the dependency graph used to build the public website reproducibly.
- Directory [cli/](cli/cli-documentation.md) — Portable npm command entry points and protected host-skill synchronization.
- Directory [decision-records/](decision-records/decision-records-documentation.md) — Package scoped exploration findings and decision rationale with selective reading routes for agents.
- Directory [product-requirements/](product-requirements/product-requirements-documentation.md) — Package the independent capability for central requirements and targeted local references.
- Directory [requirements/](requirements/requirements-documentation.md) — Keep intended product rules central and route agents to their canonical entries.
- Directory [resource-bound-documentation/](resource-bound-documentation/resource-bound-documentation-documentation.md) — Package the independent skill for implementation knowledge, local navigation, and documentation checks.
- Directory [tests/](tests/tests-documentation.md) — Provide isolated behavior checks for local navigation, structural validation, and the finish command.
- Directory [website/](website/website-documentation.md) — Public site source and build integration using the shared product design system.
<!-- resource-bound:index:end -->
