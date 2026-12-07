# React Product Assistant website
Prerender and hydrate the public pages from maintained Markdown sources.

The build uses app.jsx for React server rendering and client.jsx to hydrate the same component in the browser. Overview uses home.jsx for the product introduction and interactive example. DOCUMENTATION.md supplies Documentation, and INSTALLATION.md supplies Setup. The application uses the shared design-system ProductHeader and Button components with ordinary CSS. React portals add copy controls to Markdown code blocks after hydration. Only reader pages show a TOC; Overview is a split landing page. Generated output belongs in dist/ and is deployed through GitHub Pages.

Contents navigation and the responsive reading surface come from the DS DocumentationToc and its stylesheet. The build groups each Markdown heading and its following content in a stable section so active tracking works between headings. There is no separate link-list sidebar or local TOC implementation.

Pages publishing uses a build job that uploads the site artifact and a dependent deployment job. Keeping upload and deployment separate avoids immediate artifact lookup races; the deployment consumes the artifact from that same workflow run.
