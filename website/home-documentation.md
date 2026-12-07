# home
Introduce the Product Assistant through a split landing page and an interactive project-context illustration.

`home.jsx` renders the English hero, setup/documentation actions, host compatibility and a clearly labeled fictional checkout project. The Requirements, Resources and Decisions tabs explain what agents read and why; arrow keys, Home and End support keyboard navigation. There is no live project access, agent execution or background scan. Shared Button, Card, Badge, hero typography and semantic tokens come from the design system. Product-specific illustration layout lives in site.css.

The three panels share one grid area, so the tallest panel defines a stable illustration height without hard-coded content heights. Inactive panels are hidden visually and marked aria-hidden/inert. The requirement-to-resource action follows the example link; it does not open a real project.

The landing-page entry and changed example documents use the shared useMdkReveal MDK integration. The initial nested example skips a second entrance; switching context animates the file header, path, active document and answer as disjoint groups. Reduced motion keeps all interactions immediate.
