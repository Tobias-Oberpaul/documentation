# app
Render the website through React using the shared design-system header.

`app.jsx` renders navigation and maintained Markdown content, and owns interactive copy controls as React portals into code blocks. The build prerenders the same component used for hydration.

Keep the raw Markdown HTML prop memoized: updating portal state must not replace the article's inner HTML and detach the copy-control hosts.

Documentation pages render the shared DocumentationToc inside a data-ds-reader scrolling surface. IDs belong to complete content sections. The shared component owns marker motion, active-section tracking and the compact rail; the application supplies only content and stable DOM refs.

Shared content uses ds-prose and useCodeBlocks from the DS. React mounts the same CopyButton in stable portal hosts; there is no independent copying implementation or article typography.
