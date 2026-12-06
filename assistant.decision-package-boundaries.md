# Product Assistant package boundaries
Keep Documentation useful alone and share website foundations through one design-system package.

Status: accepted

## Scope and evidence

The requested website consolidation covers AIC, MDK and Product Assistant. AIC uses static HTML; MDK and AIP use React, Tailwind and adapted shadcn/ui primitives. Shared implementation must support both static and React consumers. The user requested npm distribution and subsequently questioned the practical value of Performance. That question leaves the Performance integration and rename open; it does not affect the shared design-system extraction.

## Current choice

Product Assistant Documentation distributes its existing portable skills through an npm installer with explicit host selection and protected synchronization. Project-owned explanations, requirements, decisions and instructions remain under project control. Setup does not install Performance or generate invented project facts.

The separate design-system repository owns common semantic palettes, spacing, shared primitives and common shell rules. AIC consumes framework-neutral CSS; React consumers import package primitives. MDK core remains independent of this website development dependency. Product-specific previews, motion adapters and content stay in their product repositories.

The public Product Assistant website renders maintained Markdown sources. Installation instructions therefore have one maintained source instead of separate HTML copy. Published static builds carry their own pinned assets and do not load a changing runtime CDN.

## Alternatives and open questions

Copying site sources into every product is easy initially but leaves fixes and visual changes to be repeated. A React-only design system would add unnecessary runtime requirements to AIC. A single combined product repository would couple otherwise independent releases. These alternatives are not selected for this scope.

Performance may later provide useful measurements for a defined experiment. Measured effort alone does not establish output quality. Its integration remains proposed; prepared local changes are not a published replacement for AIP.

Observation: npm authentication was unavailable during preparation of the first shared release. Consumers therefore use a pinned Git commit through npm until the registry package can be published. This is a temporary delivery route, not a second style source. Replace the dependency specification and regenerate lockfiles after publication.

See [distribution](requirements/skill-contracts.md#req-distribution-001), [measurement independence](requirements/skill-contracts.md#req-performance-001) and the [Performance assessment](PERFORMANCE.md).
