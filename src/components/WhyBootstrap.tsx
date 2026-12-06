import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Accordion, Alert, ProgressBar, ToggleButton, ToggleButtonGroup } from "react-bootstrap";
import { CheckCircleFill, XCircleFill } from "react-bootstrap-icons";
import { useSEO } from "../contexts/useSEO";
import {
  ALTERNATIVES,
  BOOTSTRAP_APPROACH,
  DOWNLOAD_WEEK,
  DOWNLOADS,
  FEATURES_USED,
  SCENARIOS,
  WHY_BOOTSTRAP_AS_OF,
  WHY_SOURCES,
  type Approach,
} from "../data/whyBootstrap";

/** Formats a download count as 1.2M or 860k. */
const formatDownloads = (value: number): string =>
  value >= 1_000_000 ? `${(value / 1_000_000).toFixed(1)}M` : `${Math.round(value / 1_000)}k`;

const REASONS: readonly [string, string][] = [
  ["Components", "Navbars, modals, forms and tables that work and are accessible on day one."],
  ["Consistency", "One grid, spacing scale and color system across every page and team."],
  ["Portability", "Works with React, Vue or server-rendered HTML; a CDN link is enough."],
  ["Longevity", "Fifteen years of releases, documentation and answers to every question."],
];

/**
 * Pros-and-cons panel for one styling approach, rendered inside an accordion item.
 *
 * @param props - Component props
 * @param props.approach - Approach to render
 * @returns Accordion item element
 */
const ApproachItem: React.FC<{ approach: Approach }> = ({ approach }) => (
  <Accordion.Item eventKey={approach.id} id={approach.id}>
    <Accordion.Header as="h3">
      <span className="d-flex flex-column">
        <span className="small text-uppercase fw-semibold text-primary">{approach.category}</span>
        <span className="fs-5 fw-bold">{approach.name}</span>
        <span className="small text-body-secondary">{approach.examples}</span>
      </span>
    </Accordion.Header>
    <Accordion.Body>
      <p>{approach.summary}</p>
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="h-100 rounded p-3 bg-success-subtle text-success-emphasis">
            <h4 className="h6 fw-bold">Pros</h4>
            <ul className="list-unstyled small mb-0">
              {approach.pros.map((pro) => (
                <li key={pro} className="d-flex gap-2 mb-2">
                  <CheckCircleFill className="flex-shrink-0 mt-1" aria-hidden="true" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="h-100 rounded p-3 bg-danger-subtle text-danger-emphasis">
            <h4 className="h6 fw-bold">Cons</h4>
            <ul className="list-unstyled small mb-0">
              {approach.cons.map((con) => (
                <li key={con} className="d-flex gap-2 mb-2">
                  <XCircleFill className="flex-shrink-0 mt-1" aria-hidden="true" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-3 mb-0 p-3 border-start border-4 border-primary bg-primary-subtle rounded small">
        <strong>Choose it for: </strong>
        {approach.chooseWhen}
      </p>
    </Accordion.Body>
  </Accordion.Item>
);

/**
 * "Why Bootstrap" page: the case for Bootstrap, adoption figures, an honest comparison with
 * the alternatives, and an interactive guide to which approach suits which project.
 *
 * @component
 * @returns {JSX.Element} The rendered Why Bootstrap page
 */
const WhyBootstrap: React.FC = () => {
  const { setTitle, setDescription } = useSEO();
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0];
  const maxDownloads = Math.max(...DOWNLOADS.map((stat) => stat.downloads));

  useEffect(() => {
    setTitle("Why Bootstrap | BootstrapSpark");
    setDescription(
      "Why teams choose Bootstrap, how it compares with Tailwind CSS, React component libraries, modern CSS and CSS-in-JS, and when to pick an alternative."
    );
  }, [setTitle, setDescription]);

  return (
    <article className="py-5">
      {/* Hero */}
      <header className="p-4 p-md-5 mb-5 rounded-4 bg-body-tertiary border">
        <p className="text-uppercase small fw-semibold text-primary mb-2">
          Research · {WHY_BOOTSTRAP_AS_OF}
        </p>
        <h1 className="display-4 fw-bold">
          Why <span className="text-primary">Bootstrap</span>?
        </h1>
        <p className="lead mt-3 mb-4">
          Bootstrap still runs on more live websites than any other CSS framework, but it is not the
          right tool for every project. This guide explains what it does well, how it compares with
          five alternatives, and how to choose.
        </p>
        <nav aria-label="On this page">
          <ul className="nav nav-pills gap-2">
            {[
              ["#the-case", "The case for Bootstrap"],
              ["#adoption", "Adoption"],
              ["#compare", "Compare alternatives"],
              ["#decide", "Which should you use?"],
            ].map(([href, label]) => (
              <li className="nav-item" key={href}>
                <a className="nav-link border" href={href}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* The case */}
      <section id="the-case" aria-labelledby="case-heading" className="mb-5">
        <h2 id="case-heading" className="h2 fw-bold">
          The case for Bootstrap in one picture
        </h2>
        <p className="mb-4">
          Hand-written CSS asks you to design and build every component. Bootstrap hands you a
          finished one and lets you adjust it. The same card, both ways:
        </p>
        <div className="row g-3">
          <div className="col-md-6">
            <figure className="h-100 p-3 rounded-3 border bg-body-tertiary mb-0">
              <figcaption className="small fw-semibold text-body-secondary mb-2">
                Write it yourself
              </figcaption>
              <pre className="small bg-dark text-light rounded p-3 mb-0">
                <code className="bg-transparent text-light p-0">{`<div class="card">…</div>

/* card.css */
.card {
  display: flex;
  flex-direction: column;
  border: 1px solid #dee2e6;
  border-radius: 0.5rem;
  padding: 1.5rem;
}
.card:hover { box-shadow: …; }
@media (min-width: 768px) {
  .card { padding: 2rem; }
}
/* …plus dark mode, focus states… */`}</code>
              </pre>
            </figure>
          </div>
          <div className="col-md-6">
            <figure className="h-100 p-3 rounded-3 border border-primary bg-primary-subtle mb-0">
              <figcaption className="small fw-semibold text-primary mb-2">Bootstrap</figcaption>
              <pre className="small bg-dark text-light rounded p-3 mb-3">
                <code className="bg-transparent text-light p-0">{`<div class="card shadow-sm">
  <div class="card-body p-4 p-md-5">
    …
  </div>
</div>`}</code>
              </pre>
              <p className="small mb-0">
                The border, radius, spacing, dark mode and theme colors come with the component.
                Change one Sass variable or CSS custom property and every card on the site follows.
                The same holds for modals, dropdowns and form validation, with the JavaScript
                already written.
              </p>
            </figure>
          </div>
        </div>

        <div className="row g-3 mt-3">
          {REASONS.map(([title, body], index) => (
            <div className="col-sm-6 col-lg-3" key={title}>
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <span className="display-6 fw-bold text-primary opacity-50">0{index + 1}</span>
                  <h3 className="h6 fw-bold mt-2">{title}</h3>
                  <p className="small mb-0">{body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Adoption */}
      <section id="adoption" aria-labelledby="adoption-heading" className="mb-5">
        <h2 id="adoption-heading" className="h2 fw-bold">
          Adoption at a glance
        </h2>
        <p>
          Two measures tell different stories. <strong>On live websites</strong>, W3Techs finds
          Bootstrap on about 13% of all sites and on 74.8% of sites whose CSS framework it can
          identify. <strong>In new npm installs</strong>, Tailwind leads by a wide margin: many
          Bootstrap sites load it from a CDN or a CMS theme and never touch npm.
        </p>
        <p className="small text-body-secondary">Weekly npm downloads, {DOWNLOAD_WEEK}.</p>
        <ol className="list-unstyled mb-2">
          {DOWNLOADS.map((stat) => {
            const isBootstrap = stat.pkg.includes("bootstrap");
            return (
              <li key={stat.pkg} className="row align-items-center g-2 mb-2">
                <span
                  className={`col-4 col-md-3 font-monospace small text-truncate ${isBootstrap ? "fw-bold text-primary" : "text-body-secondary"}`}
                >
                  {stat.pkg}
                </span>
                <span className="col">
                  <ProgressBar
                    now={Math.max((stat.downloads / maxDownloads) * 100, 0.8)}
                    variant={isBootstrap ? "primary" : "secondary"}
                    style={{ height: "0.75rem" }}
                    aria-label={`${stat.pkg} weekly downloads`}
                  />
                </span>
                <span
                  className={`col-2 col-md-1 text-end small ${isBootstrap ? "fw-bold" : "text-body-secondary"}`}
                >
                  {formatDownloads(stat.downloads)}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="small text-body-secondary">
          Downloads count installs, including CI and transitive dependencies, not satisfaction.
          Emotion is pulled in by MUI, and Sass is used alongside many options, including
          Bootstrap&apos;s own build.
        </p>
      </section>

      {/* Compare */}
      <section id="compare" aria-labelledby="compare-heading" className="mb-5">
        <h2 id="compare-heading" className="h2 fw-bold">
          Bootstrap and its alternatives
        </h2>
        <p className="mb-4">
          Open any item for the full pros and cons. Bootstrap is first, with its weaknesses listed
          as plainly as everyone else&apos;s.
        </p>
        <Accordion defaultActiveKey={BOOTSTRAP_APPROACH.id} alwaysOpen>
          <ApproachItem approach={BOOTSTRAP_APPROACH} />
          {ALTERNATIVES.map((approach) => (
            <ApproachItem key={approach.id} approach={approach} />
          ))}
        </Accordion>
      </section>

      {/* Decide */}
      <section id="decide" aria-labelledby="decide-heading" className="mb-5">
        <h2 id="decide-heading" className="h2 fw-bold">
          Which should you use?
        </h2>
        <p>Pick what you are building.</p>
        <ToggleButtonGroup
          type="radio"
          name="project-type"
          value={scenarioId}
          onChange={setScenarioId}
          className="d-flex flex-wrap gap-2"
          aria-label="Project type"
        >
          {SCENARIOS.map((item) => (
            <ToggleButton
              key={item.id}
              id={`scenario-${item.id}`}
              value={item.id}
              variant="outline-primary"
              className="rounded-pill flex-grow-0"
              size="sm"
            >
              {item.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>

        <Alert
          variant={scenario.bootstrapFits ? "success" : "warning"}
          className="mt-4 border-2"
          aria-live="polite"
        >
          <p className="small fw-semibold mb-1">
            {scenario.bootstrapFits ? "Bootstrap is a strong fit" : "Consider an alternative"}
          </p>
          <p className="h4 fw-bold mb-2">{scenario.pick}</p>
          <p className="mb-0">{scenario.why}</p>
        </Alert>

        <div className="row g-3 mt-2">
          <div className="col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h5 fw-bold">Ideal Bootstrap projects</h3>
                <ul className="mb-0">
                  <li>Admin panels, dashboards and line-of-business apps.</li>
                  <li>Server-rendered sites on ASP.NET, Django, Rails or PHP.</li>
                  <li>Prototypes and MVPs that need a complete UI quickly.</li>
                  <li>Teams without a dedicated designer or front-end specialist.</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <h3 className="h5 fw-bold">When to look elsewhere</h3>
                <ul className="mb-0">
                  <li>A distinctive brand with constant UI change: Tailwind CSS.</li>
                  <li>Advanced React widgets such as data grids: MUI.</li>
                  <li>Mostly prose or semantic HTML: modern CSS or Pico.</li>
                  <li>A library others will install: CSS Modules or vanilla-extract.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features used */}
      <section
        aria-labelledby="features-heading"
        className="mb-5 p-4 rounded-4 bg-body-tertiary border"
      >
        <h2 id="features-heading" className="h4 fw-bold">
          Bootstrap features used on this page
        </h2>
        <p>
          Everything above is built from Bootstrap components and utilities. A few worth noticing:
        </p>
        <dl className="row g-3 mb-3">
          {FEATURES_USED.map((feature) => (
            <div className="col-sm-6 col-lg-4" key={feature.name}>
              <div className="h-100 p-3 rounded bg-body border">
                <dt className="font-monospace small text-primary">{feature.name}</dt>
                <dd className="small mb-0 mt-1">{feature.where}</dd>
              </div>
            </div>
          ))}
        </dl>
        <p className="small mb-0">
          Want the backstory? Read <Link to="/about">the history of Bootstrap</Link>, browse the{" "}
          <Link to="/components">component showcase</Link>, or try a different look on the{" "}
          <Link to="/themes">Themes</Link> page.
        </p>
      </section>

      {/* Sources */}
      <section aria-labelledby="why-sources-heading">
        <h2 id="why-sources-heading" className="h5 fw-bold">
          Sources
        </h2>
        <ul className="small">
          {WHY_SOURCES.map((source) => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="small text-body-secondary mb-0">
          Download figures were read directly from the npm API. Project status reflects official
          announcements as of {WHY_BOOTSTRAP_AS_OF}; pros and cons are this project&apos;s
          assessment.
        </p>
      </section>
    </article>
  );
};

export default WhyBootstrap;
