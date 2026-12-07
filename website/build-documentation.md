# build
Prerender and bundle the React website from maintained Markdown sources.

`build.mjs` renders app.jsx to HTML, serializes escaped page data, and bundles client.jsx for hydration. Copy comes from maintained Markdown; CSS comes from the pinned design-system package.

Each h2 and its following content form one section with a stable ID. Titles and IDs supply the shared DS TOC, preserving deep-link URLs while making scroll tracking independent of heading height.
