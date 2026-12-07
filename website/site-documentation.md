# site
Compose the product landing page and its interactive context illustration using shared DS foundations.

`site.css` owns the split landing-page layout, layered example documents, file paths and responsive visual composition. Shared hero typography, buttons, cards, badges, prose, code panels, header and reader geometry remain in the design system. Do not introduce local overrides for those common recipes or a separate TOC.

The stacked layout retains the shared workspace width. Between 768px and 900px, its centered 90vw bounds plus the 32px content gutter must match the header inset. Below the shared mobile breakpoint, the DS switches the workspace to full width and both header and copy use 16px gutters. Do not remove the width limit just because the columns stack.
