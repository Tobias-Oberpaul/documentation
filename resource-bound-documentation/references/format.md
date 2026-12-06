# Format and integration
Define local implementation documents, useful navigation, decisions, requirement references, and a shared local finish command.

## Documents beside resources

```text
weapons/
  weapons-documentation.md
  sword.ts
  sword.test.ts
  sword-documentation.md
  bow.ts
  bow-documentation.md
  effects/
    effects-documentation.md
    glow.ts
    glow-documentation.md
```

Example `sword-documentation.md`:

```markdown
# sword
Resolve sword attacks and preserve their damage contract.

- `sword.ts` calculates attack reach and damage. Shared calculation keeps the preview and game state consistent.
- `sword.test.ts` checks reach boundaries and prevents duplicate damage per attack.

## Contracts and decisions

One attack may hit a target at most once. This boundary is covered in [sword.test.ts](sword.test.ts). The historical rationale for the current reach formula is unknown.

## Change implications

- When changing reach, inspect the boundary cases in [sword.test.ts](sword.test.ts) and the preview consuming the calculation.
- When changing the hit event, update the [visual consumers](effects/effects-documentation.md).
```

These are hypothetical examples. Copy claims only when supported in the target project, and link its actual preview consumer. A simple resource can use a short explanation; add no empty sections. Write all documents in English.

Example `weapons-documentation.md`:

```markdown
# weapons
Own the attack logic for equippable weapons.

Tasks:

- Change sword damage → [sword logic and boundary checks](sword-documentation.md).
- Change hit feedback → [visual effects](effects/effects-documentation.md).

<!-- resource-bound:index:start -->
## Navigation

- Group [bow](bow-documentation.md) — Calculate arrow flight and bow hits.
- Group [sword](sword-documentation.md) — Resolve sword attacks and preserve their damage contract.
- Directory [effects/](effects/effects-documentation.md) — Render visual hit feedback.
<!-- resource-bound:index:end -->
```

Markers delimit the generated portion. Keep explanations and useful task routes outside it. Subdirectories also link back to their parent. Selection hints come from line 2 of each target document, with relative Markdown links and formatting removed. Only that short selection hint is repeated; detailed explanations stay at their source.

If `weapons.ts` belongs to the `weapons` directory, its file explanation also belongs in `weapons-documentation.md` outside the generated block. One document serves both roles.

The root document normally follows the checkout directory name. If that index is absent, the checker can use an existing index named after a simple `package.json` name consisting of letters, digits, hyphens, or underscores. This allows a repository or checkout to be renamed without losing its stable root document. Existing directory-named indexes take precedence.

## Local decisions

Keep a small reason in the owning group document. Create an ADR when an agent might otherwise reverse a consequential decision with genuine alternatives. Preserve existing conventions. Without one, `sword.decision-single-hit.md` can sit beside `sword.ts`; it remains in the `sword` group and is described and linked there.

Record only relevant decision context:

- **Status:** current, proposed, or superseded by a linked decision. Label a reconstructed rationale as such.
- **Context:** the actual problem or constraint with evidence.
- **Decision and alternatives:** the chosen option, meaningful rejected options, and supported reasons.
- **Consequences:** the governing contract, accepted downsides, and triggers for reconsideration.
- **Sources:** relevant implementation, existing checks, or decision records.

Do not create an ADR per group or a new central archive. Cross-area consumers link the owning area's decision. Current documentation states the current contract and links history separately.

## Factual verification

Follow a concrete task from the root to its resource. Check that the change location, important consumers, and a useful existing check are discoverable without reading everything. Verify significant claims at their sources. Use representative tasks during introduction and the actual change during maintenance. Structural checking cannot replace this.

## Assets and exclusions

Inside an `assets` subtree, local directory documents are sufficient. Each lists direct recipes or assets in backticks and explains them in a sentence. Subdirectories keep their own documents and links.

Apply the skill's exclusions at each level. Tests and lockfiles remain ordinary resources. Even an empty included directory keeps a navigation document. Treat symlinks as local resources and do not traverse their targets.

The `-documentation.md` suffix is reserved for these documents and creates no new groups. Orphaned group documents are reported. Start each document with the exact group or directory title on line 1 and a short description on line 2.

## Integrate project commands

The bundled `scripts/documentation.mjs` and `scripts/finish.mjs` require Node.js 18 or later and no external packages. Copy them, for example, to `scripts/resource-bound-docs.mjs` and `scripts/resource-bound-finish.mjs`, then document these resources locally. The installed skill is not required for later project checks.

Extend existing `package.json` without replacing unrelated metadata or scripts:

```json
{
  "scripts": {
    "docs:index": "node scripts/resource-bound-docs.mjs index",
    "docs:check": "node scripts/resource-bound-docs.mjs check",
    "docs:finish": "node scripts/resource-bound-finish.mjs"
  }
}
```

Without `package.json`, create a minimal private file for these requested commands; install no dependencies. Inspect existing commands before integrating them. Do not make `docs:finish` call itself. The project root defaults to the working directory; the checker also accepts an explicit path:

```sh
node /path/to/documentation.mjs check /path/to/project
```

`index` validates expected documents and markers before writing. It creates no missing explanations and updates only local directory navigation. `check` is read-only and reports missing or orphaned documents, incorrect titles, missing summaries or file explanations, outdated navigation, and invalid local inline file links. Canonical file entries starting a paragraph or list item are also checked for deleted resources. Anchors, external URLs, reference-style links, and factual truth are not automatically verified. Fenced examples are ignored. Encode spaces and parentheses in relative link targets.

## Connect product requirements

If central requirements exist, link relevant IDs outside generated navigation. For a document in `src/inventory/`:

```markdown
## Relevant product requirements

- [REQ-INVENTORY-003](../../requirements/inventory.md#req-inventory-003): consider when changing item pickup or stack handling.
```

The central definition owns intended behavior; local documentation owns implementation context. Do not duplicate the requirement or require a new automated test for its ID. Without established requirements, invent neither links nor product rules from code.

## Low-overhead finish

Once at the end of a prompt with file changes:

```sh
npm run --silent docs:finish
```

This runs indexing followed by checking; do not repeat the individual commands. Successful subprocess output is replaced with one short success line. Failure stops the sequence with exit code 1 and a diagnostic limited to twelve lines and 2,000 characters. Each subprocess has a 30-second limit. Run the failing individual command if full diagnostics are needed.

The agent already knows what it changed. No start hook, Git scan, snapshot, or session state is needed. Questions without changes skip the command. No extra AI review runs on success and there is no automatic correction loop. After further changes or correction, check again. Report a repeated unchanged blocker without a safe fix.

Maintain factual accuracy during normal work by reading affected documents and relevant contracts only. Do not rewrite still-correct statements. The scripts call no model; visible agent invocations and outputs may still consume context tokens. Checking still scans the included tree, so runtime depends on project size. Promise no universal cost or time saving.

Project instructions trigger this workflow; no independent lifecycle hook enforces invocation.

## Agent instructions

Extend the existing `AGENTS.md` with the skill's structure, English-language rule, and shared `docs:finish` step. Use the actual root document path. A link to the distribution repository is not a replacement for documentation in the target project.
