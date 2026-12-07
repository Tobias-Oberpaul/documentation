# Product Assistant package boundaries
Keep Documentation useful alone and share website foundations through one design-system package.

Status: accepted

## Scope and evidence

The requested website consolidation covers AIC, MDK and Product Assistant. At the initial extraction, AIC used static HTML and other consumers used React. The later user requirement establishes React for every website using the design system; CSS remains ordinary CSS. The user requested npm distribution and subsequently questioned the practical value of Performance. The user has now put Performance on hold and removed it from Product Assistant and consuming projects. This does not affect the shared design-system extraction.

## Current choice

Product Assistant Documentation distributes its existing portable skills through an npm installer with explicit host selection and protected synchronization. Project-owned explanations, requirements, decisions and instructions remain under project control. Setup preserves project facts and does not introduce tracking integrations.

The separate design-system repository owns common semantic palettes, spacing, shared primitives and common shell rules. Websites use shared React components and ordinary CSS. React prerendering preserves readable HTML while hydration owns interactive controls. MDK core remains independent of this website development dependency. Product-specific previews, motion adapters and content stay in their product repositories.

The public Product Assistant website renders maintained Markdown sources. Installation instructions therefore have one maintained source instead of separate HTML copy. Published static builds carry their own pinned assets and do not load a changing runtime CDN.

## Alternatives and open questions

Copying site sources into every product is easy initially but leaves fixes and visual changes to be repeated. The initial static-HTML consumer option is superseded by the explicit React website requirement. A single combined product repository would couple otherwise independent releases. These alternatives are not selected for this scope.

The earlier measurement proposal is no longer part of the product. The standalone experiment is on hold; existing measurement data is retained, and any reconsideration requires an explicit new user decision.

Observation: npm authentication was unavailable during preparation of the first shared release. Consumers therefore use a pinned Git commit through npm until the registry package can be published. This is a temporary delivery route, not a second style source. Replace the dependency specification and regenerate lockfiles after publication.

See [distribution](requirements/skill-contracts.md#req-distribution-001) and [the measurement exclusion](requirements/skill-contracts.md#req-performance-001).

The [React website requirement](requirements/skill-contracts.md#req-website-001) changes rendering, not Documentation skill installation. Authored content stays in Markdown or page templates rather than being duplicated in a second guide.
