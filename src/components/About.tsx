import React, { useState, useEffect } from "react";
import {
  JournalText,
  BookmarkStar,
  Github,
  ArrowRight,
  Calendar3,
  InfoCircle,
  ClockHistory,
  People,
  Speedometer2,
  Rocket,
  Lightbulb,
  Link45deg,
} from "react-bootstrap-icons";
import { Alert, Spinner } from "react-bootstrap";
import { format } from "date-fns";
import profile from "../data/profile.json";
import {
  ACTIVE_MAINTAINERS,
  BOOTSTRAP_6_CHANGES,
  BOOTSTRAP_FACTS_AS_OF,
  BOOTSTRAP_MILESTONES,
  BOOTSTRAP_SOURCES,
  BOOTSTRAP_STATS,
  CORE_TEAM_ALUMNI,
} from "../data/bootstrapHistory";
import { fetchArticles, Article, getArticleUrl } from "../services/ArticleService";
import { useSEO } from "../contexts/useSEO";
import "../styles/About.css";

/**
 * About page: what BootstrapSpark is, and the history, current status and outlook of the
 * Bootstrap framework it is built on.
 *
 * Features:
 * - Researched Bootstrap timeline, maintainers, status and Bootstrap 6 preview from `bootstrapHistory`
 * - What the Bootstrap roadmap means for this site
 * - Up to 3 most recent articles from the RSS feed, with loading and error states
 *
 * @component
 * @example
 * ```tsx
 * <About />
 * ```
 *
 * @returns {JSX.Element} The rendered About page
 */
const About: React.FC = () => {
  const [recentArticles, setRecentArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { setTitle, setDescription } = useSEO();

  useEffect(() => {
    setTitle("About | BootstrapSpark");
    setDescription(
      "About BootstrapSpark and the Bootstrap framework: its history since 2011, who maintains it today, its current status, and what Bootstrap 6 brings."
    );
  }, [setTitle, setDescription]);

  useEffect(() => {
    const loadRecentArticles = async () => {
      try {
        setLoading(true);
        const articles = await fetchArticles();
        const sorted = [...articles]
          .sort((a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime())
          .slice(0, 3);
        setRecentArticles(sorted);
      } catch (err) {
        console.error("Error loading recent articles:", err);
        setError(err instanceof Error ? err.message : "Unknown error loading articles");
      } finally {
        setLoading(false);
      }
    };

    loadRecentArticles();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "Unknown date" : format(date, "MMMM d, yyyy");
  };

  return (
    <section className="py-5 about-page">
      <div className="container">
        {/* Page Header */}
        <header className="text-center mb-5">
          <h1 className="display-5 fw-bold mb-3">About {profile.name}</h1>
          <p className="lead mb-4 mx-auto intro-paragraph">
            {profile.introduction} Below is the story of the framework underneath it: where
            Bootstrap came from, who keeps it running, and where it is going next.
          </p>
          <div className="d-flex justify-content-center flex-wrap gap-2">
            <a
              href="https://github.com/MakeBoldSolutions/BootstrapSpark"
              className="btn btn-outline-primary d-inline-flex align-items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="me-2" size={18} /> View on GitHub
            </a>
            <a
              href="https://getbootstrap.com"
              className="btn btn-outline-secondary d-inline-flex align-items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BookmarkStar className="me-2" size={18} /> getbootstrap.com
            </a>
          </div>
        </header>

        {/* About BootstrapSpark */}
        <div className="card shadow-sm border-theme mb-5">
          <div className="card-body p-4">
            <h2 className="h4 mb-3 d-flex align-items-center border-bottom pb-3">
              <BookmarkStar className="text-primary me-2" /> About BootstrapSpark
            </h2>
            <p>
              BootstrapSpark is part of Make Bold Spark: a single-page application built with React
              19, TypeScript, Vite and Bootstrap 5.3 that shows how a Bootstrap front end can be
              driven by real APIs. It consumes data and services from the .NET-powered Make Bold
              Spark API and showcases components, site demos and switchable Bootswatch themes.
            </p>
            <p className="mb-0">
              It follows the Make Bold Spark philosophy: <strong>"Show, not just tell."</strong> The
              code is meant to be dissected, forked and extended for your own projects.
            </p>
          </div>
        </div>

        {/* Bootstrap at a glance */}
        <h2 className="h3 mb-3 d-flex align-items-center">
          <Speedometer2 className="text-primary me-2" /> Bootstrap at a glance
        </h2>
        <div className="row g-3 mb-5">
          {BOOTSTRAP_STATS.map((stat) => (
            <div className="col-6 col-md-3" key={stat.label}>
              <div className="card h-100 text-center border-theme">
                <div className="card-body">
                  <div className="fs-3 fw-bold text-primary">{stat.value}</div>
                  <div className="small">{stat.label}</div>
                  <div className="small text-body-secondary mt-1">{stat.source}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* History */}
        <h2 className="h3 mb-2 d-flex align-items-center">
          <ClockHistory className="text-primary me-2" /> A short history of Bootstrap
        </h2>
        <p className="mb-4">
          Bootstrap began as an internal toolkit at Twitter and grew into one of the most widely
          used open source projects on the web. Each major version reflected what browsers could do
          at the time: responsive layouts in v2, mobile-first in v3, Sass and flexbox in v4, and
          plain JavaScript with CSS custom properties in v5.
        </p>
        <ol className="about-timeline list-unstyled mb-5">
          {BOOTSTRAP_MILESTONES.map((milestone) => (
            <li className="about-timeline-item" key={milestone.sortDate + milestone.title}>
              <div className="small text-body-secondary d-flex align-items-center gap-2">
                <Calendar3 size={12} /> {milestone.date}
                {milestone.version && (
                  <span className="badge text-bg-primary">{milestone.version}</span>
                )}
              </div>
              <h3 className="h6 fw-bold mt-1 mb-1">{milestone.title}</h3>
              <p className="mb-0 small">{milestone.description}</p>
            </li>
          ))}
        </ol>

        {/* Maintainers */}
        <h2 className="h3 mb-2 d-flex align-items-center">
          <People className="text-primary me-2" /> Who maintains Bootstrap today
        </h2>
        <p>
          Bootstrap has always been run by a small team. As of {BOOTSTRAP_FACTS_AS_OF}, the
          day-to-day work rests on two active core team members, with contributions from the wider
          community: over the year to October 2026, about 130 outside contributors opened 216 of the
          project's 838 pull requests.
        </p>
        <div className="row g-3 mb-3">
          {ACTIVE_MAINTAINERS.map((person) => (
            <div className="col-md-6" key={person.handle}>
              <div className="card h-100 border-theme">
                <div className="card-body">
                  <h3 className="h5 mb-1">{person.name}</h3>
                  <a
                    href={`https://github.com/${person.handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="small"
                  >
                    @{person.handle}
                  </a>
                  <p className="small mb-0 mt-2">{person.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="small text-body-secondary mb-5">
          Founders and core contributors on the official team page:{" "}
          {CORE_TEAM_ALUMNI.map((person, index) => (
            <React.Fragment key={person.handle}>
              <a
                href={`https://github.com/${person.handle}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {person.name}
              </a>
              {index < CORE_TEAM_ALUMNI.length - 1 ? ", " : "."}
            </React.Fragment>
          ))}
        </p>

        {/* Current status */}
        <h2 className="h3 mb-3 d-flex align-items-center">
          <InfoCircle className="text-primary me-2" /> Where Bootstrap stands now
        </h2>
        <div className="card bg-theme-alt mb-5">
          <div className="card-body">
            <ul className="mb-0">
              <li className="mb-2">
                <strong>Bootstrap 5 is the stable line.</strong> 5.3.9 shipped in November 2026. The
                team plans one more minor release, 5.4.0, before announcing an end-of-life date for
                v5.
              </li>
              <li className="mb-2">
                <strong>Bootstrap 6 is in alpha.</strong> Alpha 1 arrived on October 8, 2026 and
                alpha 2 on November 23. More alphas are planned before beta and release candidates;
                no release date has been announced.
              </li>
              <li className="mb-2">
                <strong>Older versions are end of life.</strong> Bootstrap 3 and 4 no longer get
                fixes from the core team; paid long-term support exists from third parties.
              </li>
              <li className="mb-2">
                <strong>Still the most common CSS framework.</strong> W3Techs counts Bootstrap on
                about 13% of all websites and nearly three in four sites whose CSS framework it can
                identify.
              </li>
              <li>
                <strong>A smaller backlog.</strong> Agent-assisted triage helped bring open issues
                and pull requests down from over 500 to about 230, though maintainer time remains
                the main bottleneck.
              </li>
            </ul>
          </div>
        </div>

        {/* Future */}
        <h2 className="h3 mb-2 d-flex align-items-center">
          <Rocket className="text-primary me-2" /> The road ahead: Bootstrap 6
        </h2>
        <p>
          Bootstrap 6 is the biggest change since v4. It drops support for older browsers so it can
          lean on modern CSS, and it rebuilds the Sass and JavaScript around today's standards. The
          team also expects a faster cadence afterwards, saying it anticipates a v7 sooner than past
          major releases.
        </p>
        <div className="row g-3 mb-5">
          {BOOTSTRAP_6_CHANGES.map((group) => (
            <div className="col-md-6" key={group.area}>
              <div className="card h-100 border-theme">
                <div className="card-body">
                  <h3 className="h6 fw-bold mb-2">{group.area}</h3>
                  <ul className="small mb-0">
                    {group.changes.map((change) => (
                      <li key={change}>{change}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* What it means here */}
        <h2 className="h3 mb-3 d-flex align-items-center">
          <Lightbulb className="text-primary me-2" /> What this means for BootstrapSpark
        </h2>
        <div className="card bg-theme-alt mb-5">
          <div className="card-body">
            <p>
              BootstrapSpark stays on Bootstrap 5.3 while v6 is in preview. Several v6 changes line
              up with how this site is already built:
            </p>
            <ul>
              <li>ESM-only JavaScript fits the Vite build this site already uses.</li>
              <li>
                Native light-dark() color modes extend the dark-mode and theme switching shown on
                the Themes page.
              </li>
            </ul>
            <p className="mb-0">
              A move to v6 will still mean real work: converting the SCSS to @use and token maps,
              renaming responsive utility classes, and confirming that React Bootstrap and the
              Bootswatch themes support the new version.
            </p>
          </div>
        </div>

        {/* Sources */}
        <h2 className="h5 mb-2 d-flex align-items-center">
          <Link45deg className="text-primary me-2" /> Sources
        </h2>
        <p className="small text-body-secondary mb-2">Facts checked {BOOTSTRAP_FACTS_AS_OF}.</p>
        <ul className="small mb-5">
          {BOOTSTRAP_SOURCES.map((source) => (
            <li key={source.url}>
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.title}
              </a>
            </li>
          ))}
        </ul>

        {/* Articles */}
        <div className="card shadow-sm border-theme">
          <div className="card-body">
            <h2 className="h5 mb-3 d-flex align-items-center">
              <JournalText className="text-primary me-2" /> Recent Articles from Mark Hazleton
            </h2>

            {loading && (
              <div className="d-flex justify-content-center my-4">
                <Spinner animation="border" role="status" size="sm" className="me-2" />
                <span>Loading articles...</span>
              </div>
            )}

            {error && (
              <Alert variant="warning" className="d-flex align-items-center">
                <InfoCircle className="me-2 flex-shrink-0" />
                <div className="small">Couldn't load articles: {error}</div>
              </Alert>
            )}

            {!loading && !error && recentArticles.length === 0 && (
              <Alert variant="info" className="d-flex align-items-center">
                <InfoCircle className="me-2 flex-shrink-0" />
                <div className="small">No articles found. Check back soon for updates!</div>
              </Alert>
            )}

            {!loading && !error && recentArticles.length > 0 && (
              <div className="list-group list-group-flush">
                {recentArticles.map((article, index) => (
                  <a
                    key={article.slug}
                    href={getArticleUrl(article.slug)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="list-group-item list-group-item-action d-flex justify-content-between align-items-center border-0 px-0 py-2"
                    title={article.name}
                  >
                    <div className="d-flex align-items-center">
                      <span className="bg-primary bg-opacity-10 text-primary rounded-circle d-inline-flex align-items-center justify-content-center me-3 article-number-badge">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="h6 mb-0 small text-theme">{article.name}</h3>
                        <small className="text-theme-muted d-flex align-items-center mt-1">
                          <Calendar3 className="me-1" size={12} />{" "}
                          {formatDate(article.publishedDate)}
                        </small>
                      </div>
                    </div>
                    <ArrowRight className="text-primary" size={14} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
