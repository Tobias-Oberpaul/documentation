# build
Prerender and bundle the React website from maintained Markdown sources.

`build.mjs` renders app.jsx to HTML, serializes escaped page data, and bundles client.jsx for hydration. Copy comes from maintained Markdown; CSS comes from the pinned design-system package.

Each h2 and its following content form one section with a stable ID. Titles and IDs supply the shared DS TOC, preserving deep-link URLs while making scroll tracking independent of heading height.

The build resolves `@tobiasoberpaul/mdk/motion.css` from the installed peer, copies it to assets/motion.css and links it in generated pages. It supplies the required transition tokens for the shared TOC; never reproduce those values in local CSS.

Overview is a dedicated React landing page. Documentation at documentation.html renders the maintained DOCUMENTATION.md guide, while Setup renders INSTALLATION.md. The build removes the retired performance.html output so an incremental build cannot retain the former page.

The generated document head runs the DS themeInitializationScript before loading styles or hydrating React. This applies saved light/dark preferences immediately and uses the system preference when none exists.

The head initializer now restores both color and reduced-motion preferences before paint. The installed MDK stylesheet supplies page-entry and content-transition tokens.
