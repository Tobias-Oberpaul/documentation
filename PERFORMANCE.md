# Performance experiment
Assess optional effort measurement separately from the Documentation workflow.

Status: proposed

Product Assistant Documentation owns requirements, implementation context and exploration/decision records. It works without telemetry, tickets or estimates. The existing [AIP project](https://github.com/Tobias-Oberpaul/aip) measures local provider usage and effort. Its integration and rename as Product Assistant Performance are deferred while practical value is evaluated.

## When it may help

Use a measurement experiment when a concrete decision depends on the result: comparing model configurations on similar tasks, examining rework, or checking whether a changed workflow reduces measured effort. Define the question and relevant outcome first. Collecting numbers without a decision to make adds maintenance rather than clear project value.

## Limits

Tokens and recorded time alone cannot establish output quality. Story points are subjective, tasks differ, and a context correlation does not establish a cause. Manual task attribution and estimates can themselves cost agent time and tokens. Missing measurements must stay unknown. Documentation does not require this experiment.

## Possible integration boundary

If adopted later, keep measurements in Performance, and reference existing requirement IDs or Markdown paths from tickets instead of duplicating context. Performance should not create a second documentation index, enforce epic-to-folder mappings, or install itself through Documentation. Strict tracking should be optional. Preserve existing project notes and local measurements during migration.

The renamed package and repository have not been released. The current website and Documentation package work without them.
