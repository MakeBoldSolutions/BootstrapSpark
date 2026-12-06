/**
 * Researched history, status and outlook of the Bootstrap framework, rendered by the About page.
 *
 * Facts were checked against the Bootstrap blog, the Bootstrap docs, Wikipedia and endoflife.date
 * in December 2026. Update {@link BOOTSTRAP_FACTS_AS_OF} whenever the content is refreshed.
 */

/** Month the facts in this module were last verified. */
export const BOOTSTRAP_FACTS_AS_OF = "December 2026";

/** One dated milestone in Bootstrap's development. */
export interface BootstrapMilestone {
  /** Human-readable date or period. */
  date: string;
  /** ISO date used for ordering (first day of the period when only a month or year is known). */
  sortDate: string;
  /** Short headline. */
  title: string;
  /** What changed and why it mattered. */
  description: string;
  /** Major version the milestone belongs to, if any. */
  version?: string;
}

/** Bootstrap milestones in chronological order. */
export const BOOTSTRAP_MILESTONES: readonly BootstrapMilestone[] = [
  {
    date: "Mid-2010",
    sortDate: "2010-06-01",
    title: "Twitter Blueprint",
    description:
      "Designer Mark Otto (@mdo) and developer Jacob Thornton (@fat) start an internal toolkit at Twitter to bring consistency to its internal tools. A few months in, Twitter's first Hack Week brings developers of every skill level into the project.",
  },
  {
    date: "August 19, 2011",
    sortDate: "2011-08-19",
    title: "Open-sourced as Twitter Bootstrap",
    description:
      "After serving as Twitter's internal style guide for over a year, the toolkit is renamed and released publicly on GitHub as a collection of CSS and HTML conventions.",
    version: "v1",
  },
  {
    date: "January 31, 2012",
    sortDate: "2012-01-31",
    title: "Bootstrap 2: responsive design",
    description:
      "Adds responsive layouts across the framework as an optional stylesheet, plus the Glyphicons icon set.",
    version: "v2",
  },
  {
    date: "September 2012",
    sortDate: "2012-09-29",
    title: "Independence from Twitter",
    description:
      "Otto leaves for GitHub and Thornton for Obvious Corp. They keep maintaining Bootstrap, which moves to its own GitHub organization, twbs.",
  },
  {
    date: "August 19, 2013",
    sortDate: "2013-08-19",
    title: "Bootstrap 3: mobile first",
    description:
      "A rewrite that makes the framework responsive by default with a mobile-first approach and a flatter design. It is the first release under the twbs organization, and the license later moves from Apache 2.0 to MIT (v3.1.0).",
    version: "v3",
  },
  {
    date: "January 18, 2018",
    sortDate: "2018-01-18",
    title: "Bootstrap 4: Sass and flexbox",
    description:
      "After a long alpha and beta cycle (first alpha in August 2015), another rewrite moves the source from Less to Sass, adopts CSS flexbox, and drops IE8, IE9 and the Glyphicons font.",
    version: "v4",
  },
  {
    date: "May 5, 2021",
    sortDate: "2021-05-05",
    title: "Bootstrap 5: no more jQuery",
    description:
      "Drops jQuery for plain JavaScript, ends Internet Explorer support, adopts CSS custom properties, and adds components such as offcanvas.",
    version: "v5",
  },
  {
    date: "2023",
    sortDate: "2023-05-01",
    title: "Bootstrap 5.3: color modes",
    description:
      "Built-in light and dark color modes driven by CSS variables. The theme switcher in this site builds on the same mechanism.",
    version: "v5",
  },
  {
    date: "2025",
    sortDate: "2025-05-05",
    title: "Modernized docs and security funding",
    description:
      "The documentation moves from Hugo to Astro (v5.3.6), and maintainers Mark Otto and Julien Déramond join the second round of the GitHub Secure Open Source Fund.",
    version: "v5",
  },
  {
    date: "October 8, 2026",
    sortDate: "2026-10-08",
    title: "Bootstrap 6 alpha 1",
    description:
      "The first preview of the next major version: Sass modules, CSS cascade layers, modern color functions, and ESM-only JavaScript written in TypeScript.",
    version: "v6",
  },
  {
    date: "October 15, 2026",
    sortDate: "2026-10-15",
    title: "Agent-assisted triage",
    description:
      "The team describes twbs/triage, an LLM-agent tool that analyzes every open issue and pull request so the maintainers can decide faster. The maintainers still make every decision and post every response.",
  },
  {
    date: "November 11, 2026",
    sortDate: "2026-11-11",
    title: "Bootstrap 5.3.9",
    description:
      "The current stable release: a new modal size, Carousel, ScrollSpy, tooltip and popover fixes, and Pagefind-powered docs search.",
    version: "v5",
  },
  {
    date: "November 23, 2026",
    sortDate: "2026-11-23",
    title: "Bootstrap 6 alpha 2",
    description:
      "Native grid gaps, a new Combobox component, and fixes for forms, overlays and forced-colors mode.",
    version: "v6",
  },
];

/** A person who maintains or has maintained Bootstrap. */
export interface BootstrapMaintainer {
  /** Display name. */
  name: string;
  /** GitHub handle without the leading @. */
  handle: string;
  /** Role in the project. */
  role: string;
}

/** The two core team members who carry day-to-day maintenance as of {@link BOOTSTRAP_FACTS_AS_OF}. */
export const ACTIVE_MAINTAINERS: readonly BootstrapMaintainer[] = [
  {
    name: "Mark Otto",
    handle: "mdo",
    role: "Co-creator and project lead. Wrote the Bootstrap 6 alpha announcement.",
  },
  {
    name: "Julien Déramond",
    handle: "julien-deramond",
    role: "Core team member. Leads the agent-assisted triage of issues and pull requests.",
  },
];

/** Founders and core contributors listed on the official team page, other than the active maintainers. */
export const CORE_TEAM_ALUMNI: readonly BootstrapMaintainer[] = [
  { name: "Jacob Thornton", handle: "fat", role: "Co-creator" },
  { name: "XhmikosR", handle: "xhmikosr", role: "Core team" },
  { name: "GeoSot", handle: "geosot", role: "Core team" },
  { name: "Patrick H. Lauke", handle: "patrickhlauke", role: "Core team (accessibility)" },
  { name: "Gaël Poupard", handle: "ffoodd", role: "Core team" },
  { name: "Rohit Sharma", handle: "rohit2sharma95", role: "Core team" },
  { name: "alpadev", handle: "alpadev", role: "Core team" },
  { name: "Martijn Cuppens", handle: "martijncuppens", role: "Core team" },
  { name: "Johann-S", handle: "johann-s", role: "Core team" },
  { name: "Gleb Mazovetskiy", handle: "glebm", role: "Core team" },
];

/** A headline figure about Bootstrap today. */
export interface BootstrapStat {
  /** The figure itself. */
  value: string;
  /** What the figure measures. */
  label: string;
  /** Where the figure comes from. */
  source: string;
}

/** Headline figures about Bootstrap's current status. */
export const BOOTSTRAP_STATS: readonly BootstrapStat[] = [
  { value: "5.3.9", label: "Current stable release (Nov 2026)", source: "Bootstrap blog" },
  { value: "6.0 alpha 2", label: "Next major version, in preview", source: "Bootstrap blog" },
  {
    value: "74.8%",
    label: "Share of sites with an identifiable CSS framework",
    source: "W3Techs via Wikipedia, Nov 2026",
  },
  { value: "13.0%", label: "Share of all websites", source: "W3Techs via Wikipedia, Nov 2026" },
];

/** What changes in Bootstrap 6, grouped by area. */
export const BOOTSTRAP_6_CHANGES: readonly { area: string; changes: readonly string[] }[] = [
  {
    area: "CSS",
    changes: [
      "CSS cascade layers, so your own styles win without specificity fights",
      "oklch() colors, color-mix() and light-dark() for color modes",
      "Range media queries and container queries",
      "Native <details>/<summary> accordions and a <dialog>-based Dialog component",
      "Responsive utilities switch from infix to prefix: .d-md-none becomes .md:d-none",
    ],
  },
  {
    area: "Sass",
    changes: [
      "The @use/@forward module system replaces @import",
      "Customization moves to token maps",
    ],
  },
  {
    area: "JavaScript",
    changes: [
      "ESM-only plugins: no UMD bundle and no window.bootstrap global",
      "Source written in TypeScript",
    ],
  },
  {
    area: "Tooling and browsers",
    changes: [
      "Built with Rolldown, tested with Vitest, documented with Astro",
      "Requires Chrome/Edge 130, Firefox 132 and Safari 18 or newer",
    ],
  },
];

/** A source cited on the About page. */
export interface BootstrapSource {
  /** Link text. */
  title: string;
  /** Absolute URL. */
  url: string;
}

/** Sources for the facts in this module. */
export const BOOTSTRAP_SOURCES: readonly BootstrapSource[] = [
  {
    title: "Bootstrap docs: About",
    url: "https://getbootstrap.com/docs/5.3/about/overview/",
  },
  { title: "Bootstrap docs: Team", url: "https://getbootstrap.com/docs/5.3/about/team/" },
  { title: "Ten years of Bootstrap (2021)", url: "https://blog.getbootstrap.com/2021/08/19/ten/" },
  {
    title: "Bootstrap 6 alpha announcement (2026)",
    url: "https://blog.getbootstrap.com/2026/10/08/bootstrap-6-alpha/",
  },
  {
    title: "Bootstrap 6 alpha 2 (2026)",
    url: "https://blog.getbootstrap.com/2026/11/23/bootstrap-6-alpha-2/",
  },
  {
    title: "Bootstrap 5.3.9 release (2026)",
    url: "https://blog.getbootstrap.com/2026/11/11/bootstrap-5-3-9/",
  },
  {
    title: "Triaging open source with agents (2026)",
    url: "https://blog.getbootstrap.com/2026/10/15/triaging-bootstrap-with-claude-agents/",
  },
  {
    title: "Wikipedia: Bootstrap (front-end framework)",
    url: "https://en.wikipedia.org/wiki/Bootstrap_(front-end_framework)",
  },
  {
    title: "TechCrunch: Bootstrap's maintainers leave Twitter (2012)",
    url: "https://techcrunch.com/2012/09/29/bootstraps-maintainers-leave-twitter-for-github-and-obvious-corp-will-move-it-into-its-own-organization",
  },
  { title: "endoflife.date: Bootstrap", url: "https://endoflife.date/bootstrap" },
];
