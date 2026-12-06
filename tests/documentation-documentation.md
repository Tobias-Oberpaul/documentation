# documentation
Protect grouping, local navigation, structural diagnostics, and stable root discovery.

`documentation.test.mjs` checks shared groups, combined directory/group documents, assets, exclusions, missing explanations, removed resources, orphaned documents, titles, markers, links, and idempotence. It also checks summary selection hints, their updates, and relative link context. A renamed-checkout case protects stable root discovery.

Fixtures live in the operating system's temporary directory and are removed after each test. The tests import the [checker](../resource-bound-documentation/scripts/documentation-documentation.md); the project finish command additionally exercises the actual repository. Run `npm test` for checker changes. Structural tests do not prove factual documentation quality.
