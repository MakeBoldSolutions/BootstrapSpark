/**
 * Content for the "Why Bootstrap" page: Bootstrap compared with other ways to style a site,
 * adoption figures, and project-type recommendations.
 *
 * Mirrors the "Why Tailwind CSS" page on tailwind.makeboldspark.com so the two sites agree:
 * same npm download week, same alternatives, assessed from Bootstrap's side.
 */

/** Month the facts and figures on the page were last checked. */
export const WHY_BOOTSTRAP_AS_OF = "December 2026";

/** A styling approach compared on the page. */
export interface Approach {
  /** Stable identifier used for anchors and keys. */
  id: string;
  /** Display name. */
  name: string;
  /** Representative packages or variants. */
  examples: string;
  /** Category label. */
  category: string;
  /** One-paragraph summary. */
  summary: string;
  /** Strengths. */
  pros: readonly string[];
  /** Weaknesses. */
  cons: readonly string[];
  /** When this is the better choice. */
  chooseWhen: string;
}

/** Weekly npm downloads for one package. */
export interface DownloadStat {
  /** npm package name. */
  pkg: string;
  /** Downloads in the week {@link DOWNLOAD_WEEK}. */
  downloads: number;
}

/** A project type with a recommended approach. */
export interface Scenario {
  /** Stable identifier. */
  id: string;
  /** Short button label. */
  label: string;
  /** Recommended approach. */
  pick: string;
  /** Whether Bootstrap is the recommendation. */
  bootstrapFits: boolean;
  /** Reasoning. */
  why: string;
}

/** Bootstrap itself, shown first and expanded. */
export const BOOTSTRAP_APPROACH: Approach = {
  id: "bootstrap",
  name: "Bootstrap",
  examples: "bootstrap 5.3, often with React Bootstrap, Bootstrap Icons or Bootswatch themes",
  category: "Component framework",
  summary:
    "A complete toolkit: a responsive grid, ready-styled components (navbar, card, modal, forms, tables), utility classes, and optional JavaScript plugins. You customise it through Sass variables or CSS custom properties, and since 5.3 it ships light and dark color modes. Bootstrap 6 entered alpha in October 2026.",
  pros: [
    "Working, accessible components on day one: a usable UI with almost no design effort.",
    "Works without a build step or JavaScript framework; a CDN link is enough.",
    "One of the best-known front-end tools, so it is easy to hire for, hand off and find answers about.",
    "Stable and thoroughly documented, with a 15-year track record and a huge theme and template market.",
    "Theming through Sass variables and CSS custom properties; Bootswatch-style themes swap the whole look at once.",
    "Fits server-rendered stacks (ASP.NET, Django, Rails, PHP) as naturally as React or Vue.",
  ],
  cons: [
    "Sites tend to look like Bootstrap unless you invest in theming.",
    "Ships CSS for every component unless you trim the Sass build.",
    "Overriding component styles can mean fighting specificity (Bootstrap 6 moves to cascade layers to fix this).",
    "Its JavaScript plugins overlap with what React or Vue components already do.",
    "A small maintainer team: day-to-day work rests on two core members, so big releases take time.",
    "Bootstrap 6 renames responsive utilities and moves to Sass modules, so upgrades take real work.",
  ],
  chooseWhen:
    "Admin tools, internal apps, prototypes, line-of-business software and server-rendered sites, where a consistent, accessible UI matters more than a distinctive design, or where the team is not front-end specialist.",
};

/** The alternatives Bootstrap is compared with. */
export const ALTERNATIVES: readonly Approach[] = [
  {
    id: "tailwind",
    name: "Tailwind CSS",
    examples: "tailwindcss v4, often with shadcn/ui, Headless UI or daisyUI",
    category: "Utility-first CSS",
    summary:
      "You style elements by composing small single-purpose classes in markup, and a build step generates only the CSS you use. It gives you no components of its own; teams design them or adopt a kit.",
    pros: [
      "Fastest way to build a distinctive, custom design without writing stylesheets.",
      "CSS output stays small however large the app gets.",
      "No runtime, so it suits React Server Components and static sites.",
      "The largest current ecosystem, and AI coding tools generate it fluently.",
    ],
    cons: [
      "No ready-made components: you build them or adopt a kit.",
      "Long class lists can make markup hard to read.",
      "Requires a build step and a learning curve for its vocabulary.",
      "Un-customised sites and AI output can look alike, just as with Bootstrap.",
    ],
    chooseWhen:
      "Component-based apps with a custom brand, frequent UI change and a team comfortable owning its own design.",
  },
  {
    id: "component-libraries",
    name: "React component libraries",
    examples: "MUI, Chakra UI, Mantine, shadcn/ui",
    category: "Framework-specific components",
    summary:
      "Fully built components written for one JavaScript framework, with props for behaviour and theming. MUI implements Material Design and is one of the most-installed UI packages in the React world.",
    pros: [
      "Rich components (date pickers, data grids, autocompletes) beyond Bootstrap's set.",
      "State and behaviour are native to the framework, with no jQuery-era plugin layer.",
      "Strong theming APIs and TypeScript types.",
      "Well suited to complex, data-heavy single-page apps.",
    ],
    cons: [
      "Tied to one framework: a React library does not help a Razor or Django page.",
      "Larger JavaScript bundles than CSS-first approaches.",
      "Several rely on runtime CSS-in-JS, which complicates server components.",
      "A distinctive look (Material) is as recognisable as Bootstrap's.",
    ],
    chooseWhen:
      "Large React apps that need advanced widgets and are committed to one framework for the long term.",
  },
  {
    id: "modern-css",
    name: "Modern CSS and CSS Modules",
    examples: "plain CSS, CSS Modules, Sass, Open Props",
    category: "Write your own CSS",
    summary:
      "Hand-written stylesheets, scoped per component or kept global with a naming convention. Native CSS now has nesting, cascade layers, container queries and :has(), which removes much of the original case for a framework.",
    pros: [
      "No framework to learn or upgrade; skills transfer anywhere.",
      "Clean, semantic markup that suits content-heavy pages.",
      "Full control, including new CSS features the day browsers ship them.",
      "Zero runtime and supported by every bundler.",
    ],
    cons: [
      "Every component has to be designed and built, including accessibility.",
      "Consistency depends entirely on team discipline and a token system.",
      "Stylesheets tend to grow with every feature.",
      "More decisions up front before the first screen looks right.",
    ],
    chooseWhen:
      "Content sites, small projects, teams with strong CSS skills, and libraries that must not impose a styling tool on consumers.",
  },
  {
    id: "css-in-js",
    name: "CSS-in-JS",
    examples: "styled-components, Emotion, Panda CSS, vanilla-extract, StyleX",
    category: "Styles written in JavaScript",
    summary:
      "Styles authored in JavaScript or TypeScript next to components. Runtime libraries (styled-components, Emotion) inject styles while rendering; zero-runtime tools (Panda, vanilla-extract, StyleX) compile them to static CSS. styled-components entered maintenance mode in March 2025.",
    pros: [
      "Styles are scoped to components and deleted with them.",
      "Zero-runtime tools offer type-checked tokens and variants.",
      "Good fit for formal design systems with many variants.",
      "Prop-driven dynamic styles with real JavaScript logic.",
    ],
    cons: [
      "No ready-made components; you build the design system yourself.",
      "Runtime libraries cost performance and conflict with server components.",
      "More build configuration, tied to supported bundlers.",
      "Smaller communities than Bootstrap or Tailwind.",
    ],
    chooseWhen:
      "Design-system teams on large TypeScript codebases that want compile-time guarantees, or existing apps already built on it.",
  },
  {
    id: "lightweight",
    name: "Lightweight and classless frameworks",
    examples: "Bulma, Pico CSS",
    category: "Small opinionated stylesheets",
    summary:
      "Bulma offers readable component classes with no JavaScript; Pico styles plain semantic HTML with almost no classes. Both trade breadth for getting a decent-looking page with very little effort.",
    pros: [
      "Tiny learning curve; Pico needs almost no classes.",
      "No build step or JavaScript required.",
      "Small CSS payloads and readable markup.",
      "Good for docs, prototypes and small sites.",
    ],
    cons: [
      "Far fewer components than Bootstrap: no modals, dropdowns or offcanvas from Pico.",
      "Smaller communities, ecosystems and theme markets.",
      "Hard to stretch to complex app UIs.",
      "Distinctive designs still need your own CSS.",
    ],
    chooseWhen:
      "Small sites, documentation and simple pages where good defaults beat a full component set.",
  },
];

/** Week the npm download figures cover; matches the Tailwind site's page. */
export const DOWNLOAD_WEEK = "28 November to 4 December 2026";

/** Weekly npm downloads, largest first, read from the npm downloads API. */
export const DOWNLOADS: readonly DownloadStat[] = [
  { pkg: "tailwindcss", downloads: 192_508_043 },
  { pkg: "sass", downloads: 46_147_252 },
  { pkg: "@emotion/react", downloads: 30_219_754 },
  { pkg: "@mui/material", downloads: 15_750_409 },
  { pkg: "styled-components", downloads: 15_297_690 },
  { pkg: "bootstrap", downloads: 8_582_953 },
  { pkg: "react-bootstrap", downloads: 1_774_089 },
  { pkg: "daisyui", downloads: 1_493_739 },
  { pkg: "bootstrap-icons", downloads: 1_244_365 },
  { pkg: "bulma", downloads: 605_984 },
];

/** Project types and what to pick for each. */
export const SCENARIOS: readonly Scenario[] = [
  {
    id: "admin",
    label: "Internal admin tool",
    pick: "Bootstrap",
    bootstrapFits: true,
    why: "Ready-made tables, forms, modals and navigation deliver a usable, accessible UI fastest when nobody needs a distinctive design.",
  },
  {
    id: "server-rendered",
    label: "Server-rendered app",
    pick: "Bootstrap",
    bootstrapFits: true,
    why: "ASP.NET, Django, Rails or PHP pages get full components from a stylesheet and a script tag, with no JavaScript framework or front-end build required.",
  },
  {
    id: "prototype",
    label: "Prototype or MVP",
    pick: "Bootstrap",
    bootstrapFits: true,
    why: "A complete, consistent UI in hours, and a theme swap later gives it a different look without rewriting markup.",
  },
  {
    id: "existing",
    label: "Existing Bootstrap site",
    pick: "Stay on Bootstrap 5.3",
    bootstrapFits: true,
    why: "Bootstrap 5 remains supported, with 5.4 still to come. Plan the v6 move (Sass modules, renamed responsive utilities) once it reaches beta.",
  },
  {
    id: "brand",
    label: "Custom-brand SaaS",
    pick: "Tailwind CSS",
    bootstrapFits: false,
    why: "A distinctive design and constant iteration suit utilities better than overriding Bootstrap's component styles.",
  },
  {
    id: "widgets",
    label: "Data-heavy React app",
    pick: "MUI or another React library",
    bootstrapFits: false,
    why: "Data grids, date pickers and autocompletes come built in, and their behaviour is native to React.",
  },
  {
    id: "content",
    label: "Blog or documentation",
    pick: "Modern CSS or Pico",
    bootstrapFits: false,
    why: "Mostly prose and semantic HTML: a small stylesheet is simpler than a full component framework.",
  },
  {
    id: "library",
    label: "Published component library",
    pick: "CSS Modules or vanilla-extract",
    bootstrapFits: false,
    why: "Consumers should not be forced to load Bootstrap or match its version; ship self-contained CSS instead.",
  },
];

/** Bootstrap features this page itself uses, and where. */
export const FEATURES_USED: readonly { name: string; where: string }[] = [
  { name: "Grid: row, col-md-6, col-lg-3", where: "Card layouts reflow at each breakpoint" },
  { name: "Accordion", where: "Each alternative expands to show its pros and cons" },
  { name: "Progress", where: "The npm downloads chart" },
  { name: "btn-check toggle buttons", where: "The project-type picker" },
  { name: "Alert variants", where: "Green or yellow recommendation box" },
  { name: "Nav pills", where: "On-this-page links in the header" },
  { name: "Card, Badge, list-group", where: "Reasons, categories and lists" },
  { name: "text-bg-* and subtle colors", where: "Pros and cons panels" },
  { name: "CSS custom properties", where: "Every color follows the active theme and dark mode" },
];

/** Sources for the facts and figures on the page. */
export const WHY_SOURCES: readonly { label: string; href: string }[] = [
  { label: "Bootstrap documentation", href: "https://getbootstrap.com/docs/5.3/" },
  {
    label: "Bootstrap 6 alpha announcement",
    href: "https://blog.getbootstrap.com/2026/10/08/bootstrap-6-alpha/",
  },
  {
    label: "Triaging open source with agents (Bootstrap blog)",
    href: "https://blog.getbootstrap.com/2026/10/15/triaging-bootstrap-with-claude-agents/",
  },
  {
    label: "Wikipedia: Bootstrap (W3Techs usage figures)",
    href: "https://en.wikipedia.org/wiki/Bootstrap_(front-end_framework)",
  },
  {
    label: "styled-components: maintenance mode update",
    href: "https://opencollective.com/styled-components/updates/thank-you",
  },
  {
    label: "Why Tailwind CSS (TailwindSpark)",
    href: "https://tailwind.makeboldspark.com/why-tailwind",
  },
  {
    label: "npm download counts API",
    href: "https://github.com/npm/registry/blob/main/docs/download-counts.md",
  },
];
