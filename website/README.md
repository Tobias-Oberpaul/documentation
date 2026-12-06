# Product Assistant website
Build the public introduction and setup pages from maintained repository sources.

`build.mjs` renders README.md, INSTALLATION.md and PERFORMANCE.md with marked, rewrites repository-relative links to GitHub and copies styles from the pinned design-system package. Generated HTML belongs in ignored dist/. Product copy stays in those Markdown sources; do not maintain a second installation guide in HTML. The static page uses semantic links and responsive shared shadcn-inspired foundations without requiring React in the browser. GitHub Pages builds on main.
