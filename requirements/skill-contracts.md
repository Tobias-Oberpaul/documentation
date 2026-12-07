# Skill contracts
Define the governing product requirements for the assistant and its cooperating capabilities.

Default requirement status: active

These rules come from explicit user requests about requirements, resource documentation, English output, and limited overhead. No automatic fulfilled status or test obligation is implied.

<a id="req-skills-001"></a>
## REQ-SKILLS-001 — Independent capabilities
Develop requirements, resource documentation, and decision-record capabilities together while keeping each skill independently usable. Connect them through ordinary Markdown links and stable requirement IDs where applicable.

<a id="req-compat-001"></a>
## REQ-COMPAT-001 — Cross-agent portability
The same Product Assistant capabilities and project artifacts must be usable with Codex, Claude Code, and Kiro. Keep core instructions and local finish commands host-neutral; isolate discovery paths, optional display metadata, and minimal instruction bridges without duplicating the workflow or adding host-specific review processes.

<a id="req-context-001"></a>
## REQ-CONTEXT-001 — English documentation
Write all repository content and all documentation created or maintained by the assistant's skills in English, regardless of conversation language. Preserve necessary technical identifiers, paths, and proper names.

<a id="req-context-002"></a>
## REQ-CONTEXT-002 — Distinct status meanings
Use consistent lifecycle labels and reading rules to distinguish current, proposed, and historical context. Keep decision acceptance, requirement applicability, and the basis of a claim separate; labels must not imply factual proof or implementation fulfillment. Use lightweight text fields and relevant local summaries without mandatory badges on every document, confidence scores, or an additional review process.

<a id="req-docs-001"></a>
## REQ-DOCS-001 — Documentation beside resources
Keep implementation explanations beside the relevant resources. Local directory navigation must let agents reach a relevant area without loading the complete documentation collection.

<a id="req-requirements-001"></a>
## REQ-REQUIREMENTS-001 — Central source
Keep product requirements centrally by product topic with stable, unique IDs. One requirement may apply across many resources and areas; do not duplicate its definition in their documentation.

<a id="req-requirements-002"></a>
## REQ-REQUIREMENTS-002 — Intended behavior
Agents must consider relevant requirements during changes and maintain them in the same task when product behavior intentionally changes. They must not silently adapt requirements to implementation defects or unsupported assumptions.

<a id="req-requirements-003"></a>
## REQ-REQUIREMENTS-003 — Local references
Local resource documents link requirements relevant to changes and explain when those IDs matter. A complete inventory of all implementing files is not required.

<a id="req-requirements-004"></a>
## REQ-REQUIREMENTS-004 — Product purpose and user value
Preserve the supported problem or opportunity, intended audience, and expected user benefit alongside the relevant product or feature requirements. Reuse existing authoritative context through links rather than repeating it for every requirement. Downstream consumers, including release storytelling tools, must be able to trace product claims to that context and distinguish expected benefits from demonstrated outcomes. If material purpose or value context is missing, record the gap and clarify it in the product documentation; do not invent it from implementation details or require users to restate context already documented.

<a id="req-workflow-001"></a>
## REQ-WORKFLOW-001 — No requirement test obligation
Recording a product requirement must not make an automated acceptance test or other test code mandatory. The requirement and its relevant references are useful on their own.

<a id="req-workflow-002"></a>
## REQ-WORKFLOW-002 — Limited overhead
Agents read and maintain affected requirements and documentation during normal work. Do not require an additional AI review round, complete collection reads, or cosmetic changes to still-correct statements.

<a id="req-workflow-003"></a>
## REQ-WORKFLOW-003 — Shared task finish
When a project uses the local documentation finish command, run it once for all capabilities after a prompt with file changes. Additional snapshots, hooks, session markers, and capability-specific validation processes are unnecessary.

<a id="req-decisions-001"></a>
## REQ-DECISIONS-001 — Preserve material rationale
Agents preserve meaningful exploration findings, alternatives, supported reasons, and open questions before task context is lost. A scoped record can progress from exploration to an accepted decision without duplicating the same explanation in a mandatory separate log and ADR.

<a id="req-decisions-002"></a>
## REQ-DECISIONS-002 — Distinguish scope and evidence
Decision context must distinguish observations, hypotheses, proposals, and accepted choices. Do not invent historical reasons, contributor motives, team agreement, or access to unpublished work. Preserve scope, meaningful rejected alternatives, and relevant evidence when known.

<a id="req-routing-001"></a>
## REQ-ROUTING-001 — Select context by task
Agents receive clear reading routes for intended behavior, implementation, rationale, and new exploration. Start with relevant local summaries and open additional requirements, records, or evidence only when the task needs them. Routine work must not require reading every capability or the full decision history.

<a id="req-distribution-001"></a>
## REQ-DISTRIBUTION-001 — Versioned npm distribution
Distribute the portable Documentation skills through a versioned npm package with explicit host installation and synchronization. Preserve project-owned artifacts and protect locally modified skill copies. Installation does not itself generate factual project documentation or prove that host instructions are loaded.

<a id="req-performance-001"></a>
## REQ-PERFORMANCE-001 — Measurement integration excluded
Performance is on hold and is not a Product Assistant capability or add-on. Do not distribute, install, activate, or advertise it through Product Assistant or consuming projects. The workflow introduces no telemetry, tracking tickets or effort estimates. Reopening the standalone experiment requires a new explicit user decision.

<a id="req-website-001"></a>
## REQ-WEBSITE-001 — React website
The public website uses React component trees, with prerendering and hydration for interactive pages. Shared design-system components use ordinary CSS without a Tailwind requirement. Documentation skills remain independently installable without the website runtime.

Shared website headers use one DS geometry and styling contract: dimensions, font metrics and border rendering must match other consumers at the same viewport and theme. Product content and navigation labels may differ; local header styling must not create visual drift.

Documentation contents navigation uses the shared DS DocumentationToc, including active markers, tooltips, scroll tracking and responsive rail behavior. Consumers provide content and navigation targets instead of maintaining separate TOC implementations.

Shared content elements also use canonical DS recipes: article typography, tables, code panels, copying feedback, controls and responsive spacing must match equivalent elements in other consumers. Product-specific content and demonstrated third-party components keep their own purpose.

Overview is a distinct product landing page with an introduction on the left and a concrete visualization of requirements, resource knowledge and decision rationale on the right. Documentation explains usage and concepts; Setup owns installation and updates. All three are explicit navigation destinations. Example visualizations must be labeled and must not imply live repository access or autonomous execution.

Every public page includes the shared header color-theme toggle. Explicit light/dark choices persist across pages and reloads; dark is the default before an explicit choice, regardless of the OS color scheme. Initialize the theme before paint and preserve keyboard access and consistent switch geometry.

The website shell exposes shared color and reduced-motion controls and no promotional GitHub action. Every website uses MDK for page entries and interactive content transitions. The saved motion choice persists, system reduction remains authoritative, and reduced motion settles ongoing transitions without blocking navigation or controls.
