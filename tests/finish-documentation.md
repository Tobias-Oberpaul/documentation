# finish
Protect the single local finish sequence and compact agent-visible output.

`finish.test.mjs` creates temporary projects with real npm scripts and checks command ordering, early exit on index failure, bounded English diagnostics, check-failure process exits, and compact success output. It tests the [finish wrapper](../resource-bound-documentation/scripts/finish-documentation.md) independently of an agent interface.

Use `npm test` for changes to the wrapper. These checks do not prove that an agent follows the invocation rule; project instructions establish that obligation.
