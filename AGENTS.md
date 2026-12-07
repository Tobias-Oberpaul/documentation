# Agent instructions
This repository develops the Product Assistant through independently usable capabilities for requirements, resource documentation, and exploration and decision records.

## Cross-agent portability

Codex, Claude Code, and Kiro share the same skill bodies, project requirements, documentation, decision records, and finish command. Preserve portable `name`/`description` skill frontmatter; keep optional host metadata separate. Do not introduce host-only tools, invocation syntax, or hooks into the core workflow.

Use this AGENTS.md as the shared repository policy. The [Claude entry](CLAUDE.md) imports it rather than duplicating it; Kiro supports AGENTS.md directly. When integrating into another project, preserve existing host instructions and create only a necessary bridge. Check [installation guidance](INSTALLATION.md) only for setup or update questions; do not load it during ordinary project work.

## Language

Write all repository content and all project documentation created or maintained by any skill in English, regardless of the conversation language. This includes requirements, examples, comments, diagnostics, and agent-facing instructions. Preserve technical identifiers, paths, and proper names when necessary.

## Choose context by question

Start with the task and choose the matching route. Do not load all requirements, skill references, or decision history.

| Need | Start here | Expand only as needed |
| --- | --- | --- |
| Intended assistant behavior | [Requirements entry](requirements/README.md) or an affected local ID link. | Actual requirement dependencies. |
| Implementation or change location | [Local project navigation](product-assistent-documentation.md). | The owning capability and affected resources or consumers. |
| Why the assistant is structured this way | [Current decision summary](assistant-documentation.md). | Its linked record, alternatives, and evidence relevant to the question. |
| A new exploration | Relevant requirements and the owning area's current documentation. | Overlapping active explorations or a prior decision whose constraint is being challenged. |

Use the local summary before opening a full record. Routine work need not read history unless it asks why, compares directions, or changes a relevant constraint. Stop expanding context when the task can be performed or answered with supported claims; identify a material gap rather than reading everything. The [decision capability](decision-records/SKILL.md) contains the detailed workflow and is needed only for recording or investigating material rationale.

## Information status

Use the [shared status convention](context-statuses.md) when a lifecycle or evidence distinction matters. Decision statuses are `exploring`, `proposed`, `accepted`, `superseded`, and `abandoned`; requirement statuses are `active`, `proposed`, and `retired`. Keep these separate from material claim prefixes `Observation:`, `Hypothesis:`, and `Unknown:`.

Use one plain `Status:` field near the top of a decision record and display the same value as an inline code badge in its local summary. Read `accepted` within its actual scope, not as proof or requirement fulfillment. Evaluate proposals; use successors for superseded guidance; read history only when relevant. Requirements may use a declared collection default rather than repeated fields on every entry. Do not infer approval or certainty from an unlabeled document, a badge color, or a passing structure check. Add no confidence scores, mandatory paragraph badges, or extra review process.

## Product requirements

The authoritative entry point is [requirements/README.md](requirements/README.md). Read affected IDs through local references or the topic index before a change. The [skill contracts](requirements/skill-contracts.md) record the confirmed product goals for this repository.

For an intentional behavior change, update affected requirements and local references in the same task. Never adapt requirements silently to implementation defects or unsupported assumptions. Requirements introduce no mandatory tests, additional AI review round, or cosmetic changes to still-correct statements. All capabilities share the same finish step.

## Exploration and decisions

Keep small reasons in existing local documentation. For material alternatives or consequential choices, preserve findings and rationale in one scoped record that can progress from exploring to proposed or accepted. Do not duplicate the same explanation in a mandatory exploration log and ADR. Preserve existing record conventions; otherwise use a stable local `<group>.decision-<topic>.md` and a compact discovery entry in the owning document.

Separate observations, hypotheses, proposals, and accepted decisions. State scope and relevant evidence; do not infer human motives or team acceptance from code or a prototype direction. Retain meaningful rejected alternatives and link successors when decisions are superseded. Current local documentation summarizes the governing conclusion; historical details remain in linked records.

Different explorations may have separate scoped records. Do not require one shared branch or imply that another agent can see unpushed work or unrelated branches automatically. Cite only accessible records and artifacts. Do not publish, merge, or switch branches merely to distribute notes unless the task authorizes it.

Capture material findings during the existing work before context is lost, without recording every edit or copying chat transcripts. Add no new hook, snapshot, test obligation, separate AI review, or extra finish process.

## Documentation

Every file change must keep project documentation current. Start at [product-assistent-documentation.md](product-assistent-documentation.md) and follow local navigation. Implementation documentation belongs beside resources; do not create a separate collected implementation library.

- Group files in the same directory by the name before their first dot: `sword.ts` and `sword.test.ts` belong to `sword`.
- Each group has a sibling `<group>-documentation.md`. Name every group file in backticks and explain its concrete role and supported reason for existing.
- Directories with multiple files have `<directory>-documentation.md`. Use the same local directory document elsewhere for continuous navigation. A group matching its directory shares that document.
- Within an `assets` subtree, directory documentation is sufficient. Name each direct recipe or asset and describe it in a sentence; link subdirectories to their own documents.
- Each document in this system starts with `# name`, followed immediately by a short description on line 2.
- Exclude `node_modules`, `out`, `dist`, dotfiles, dot directories, `package.json`, `tsconfig*.json`, and `vite.config.*`. Files ending in `-documentation.md` are the documentation itself and do not create recursive groups.
- Directory documents explain their own area and link local groups, direct subdirectories, and the parent. Generated navigation lives inside `resource-bound:index:start` and `resource-bound:index:end` markers. Keep explanations outside those blocks.
- Maintain entries and incoming links when resources change, move, or disappear. Distinguish current behavior, governing contracts, and historical rationale. Do not invent decisions.

### Quality for agents

Document responsibilities, relevant producers and consumers, non-obvious contracts, and concrete change implications. Link authoritative sources and useful existing checks. Cross-group dependencies remain visible even when the file naming convention separates their documentation.

The line-2 descriptions appear as selection hints in navigation. Add a few useful task routes outside generated blocks when needed. A simple resource may need one sentence; a complex one needs its important change context. Avoid end-user tutorials, empty standard sections, exhaustive content copies, and unnecessary metadata.

Small reasons stay in group documentation. Significant decisions with real alternatives may use a local ADR; preserve existing ADR conventions. Verify important statements against the actual resources and follow a relevant task route before finishing. A structural check alone cannot establish factual quality.

### Low-overhead finish

Read only affected documentation and relevant contracts. Maintain their meaning during normal development. If statements remain true, do not manufacture documentation edits, timestamps, or ADRs. Do not run a full documentation audit or a separate AI review round for an ordinary change.

The agent knows whether it changed files. Do not add start snapshots, Git scans, or session markers just to detect that. Questions without changes need no check. After changes, run the [local finish command](resource-bound-documentation/scripts/finish-documentation.md) once at the end of the prompt:

```sh
npm run --silent docs:finish
```

The wrapper runs `docs:index` and then `docs:check`, withholding successful subprocess output. Do not also repeat the individual commands. Run again only after further changes or a correction. A change task is complete only when `docs:check` succeeds. Run `npm test` for tooling changes. If an unchanged error repeats without a safe fix, report the blocker instead of looping. No independent lifecycle monitor is configured.

## Website framework

The public website uses React with prerendering and hydration of the same application. Shared design-system components provide common UI using ordinary CSS. Markdown remains the source of product copy; React owns interactive controls. Website build dependencies must not become requirements for installing the agent skills.

Use the DS DocumentationToc for contents navigation. Pass content section IDs and stable reader/article/header refs; do not implement a local sidebar, marker tracker or responsive TOC CSS. Article content may have product-specific formatting, while the common reader and TOC geometry stay in the DS.

Use ds-prose, shared code-block controls and the canonical website-content.css recipes for content UI. Do not define local typography, table, code panel or button variants. Validate all published routes, including interactive states, when integrating shared styles.
