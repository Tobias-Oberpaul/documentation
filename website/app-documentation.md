# app
Render the website through React using the shared design-system header.

`app.jsx` renders navigation and maintained Markdown content, and owns interactive copy controls as React portals into code blocks. The build prerenders the same component used for hydration.

Keep the raw Markdown HTML prop memoized: updating portal state must not replace the article's inner HTML and detach the copy-control hosts.

Documentation pages render the shared DocumentationToc inside a data-ds-reader scrolling surface. IDs belong to complete content sections. The shared component owns marker motion, active-section tracking and the compact rail; the application supplies only content and stable DOM refs.

Shared content uses ds-prose and useCodeBlocks from the DS. React mounts the same CopyButton in stable portal hosts; there is no independent copying implementation or article typography.

Overview renders Home without the documentation reader or TOC. Documentation and Setup use the shared reader and code-copy integration. The same three navigation destinations are rendered on every page, with the current page identified semantically.

ProductHeader automatically includes the shared theme control. The page application must not render a second switch. Theme classes and persistence are owned by the design system. The shared resolver defaults to dark independently of the OS, while a saved explicit choice takes precedence.

Header repository actions are removed. ProductHeader supplies both theme and reduced-motion controls. useMdkReveal animates page content with MDK; the shared preference controls timing and ongoing finite transitions.
