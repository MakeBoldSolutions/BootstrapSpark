import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRightCircle,
  Github,
  Linkedin,
  JournalText,
  Braces,
  Bootstrap,
  FileEarmarkCode,
  LightningCharge,
  CupHot,
  CodeSquare,
  Gear,
} from "react-bootstrap-icons";
import defaultProfile from "../data/profile.json";

/** The five steps of the Make Bold Spark family, as makeboldspark.com presents them. */
const familySteps = [
  {
    title: "Plan",
    description: "decide what to build before anyone writes code.",
    sites: [{ icon: "🛠️", name: "DevSpark", url: "https://dev.makeboldspark.com" }],
  },
  {
    title: "Build",
    description: "free .NET packages with guides and live demos.",
    sites: [
      { icon: "📦", name: "NuGet Packages", url: "https://nuget.makeboldspark.com" },
      { icon: "🧪", name: "Demos", url: "https://demo.makeboldspark.com" },
    ],
  },
  {
    title: "Design",
    description: "see the same ideas in different frameworks.",
    sites: [
      { icon: "🌊", name: "Tailwind Showcase", url: "https://tailwind.makeboldspark.com" },
      { icon: "🖥️", name: "UI Sample", url: "https://ui.makeboldspark.com" },
    ],
  },
  {
    title: "Measure",
    description: "find out what really happened in a repository.",
    sites: [
      { icon: "📊", name: "GitHub Stats", url: "https://github-stats.makeboldspark.com" },
      { icon: "🔥", name: "Git Spark", url: "https://git-spark.makeboldspark.com" },
    ],
  },
  {
    title: "Use",
    description: "finished apps and games.",
    sites: [{ icon: "✨", name: "All the sites", url: "https://makeboldspark.com" }],
  },
];

interface Profile {
  name: string;
  profession: string;
  introduction: string;
  ctaLink: string;
  ctaText: string;
}

const Hero: React.FC<{ profileData?: Profile }> = ({ profileData }) => {
  const profile = profileData || defaultProfile;

  // Update document title and meta description dynamically
  useEffect(() => {
    // Update the document title
    const pageTitle = `${profile.name} | ${profile.profession}`;
    document.title = pageTitle;

    // Update meta description
    const pageDescription = `${profile.name} - ${profile.profession}. ${profile.introduction}`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", pageDescription);
    }
  }, [profile]);

  // Check if profile is null or empty
  if (!profile || Object.keys(profile).length === 0) {
    return (
      <section className="bg-danger text-white text-center py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <h1 className="display-4">Error</h1>
              <p className="lead">Profile data is missing or unavailable.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="hero-section py-5 bg-theme-alt">
      <div className="container">
        {/* Row 1: Main Information Section (Centered, Full Width) */}
        <div className="row justify-content-center mb-5">
          <div className="col-lg-10">
            <div className="brand-hero bg-primary bg-gradient text-white rounded-3 p-4 p-md-5 shadow-lg position-relative text-center">
              {/* Content with improved visibility */}
              <div className="position-relative">
                <h1 className="display-4 fw-bold mb-3">{profile.name}</h1>

                <h2 className="h3 mb-3 fw-light">{profile.profession}</h2>

                <p className="lead mb-4 mx-auto text-white-50 w-75">{profile.introduction}</p>

                <div className="d-flex flex-wrap gap-2 mb-4 justify-content-center">
                  <a
                    href={profile.ctaLink}
                    className="btn btn-light btn-lg d-inline-flex align-items-center"
                    aria-label={profile.ctaText}
                  >
                    {profile.ctaText} <ArrowRightCircle className="ms-2" />
                  </a>
                  <Link
                    to="/why-bootstrap"
                    className="btn btn-outline-light d-inline-flex align-items-center border-2"
                  >
                    <Bootstrap className="me-2" /> Why Bootstrap
                  </Link>
                  <a
                    href="https://github.com/MakeBoldSolutions/BootstrapSpark"
                    className="btn btn-outline-light d-inline-flex align-items-center border-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View BootstrapSpark on GitHub"
                  >
                    <Github className="me-2" /> View on GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/markhazleton/"
                    className="btn btn-outline-light d-inline-flex align-items-center border-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect with Mark Hazleton (Creator)"
                  >
                    <Linkedin className="me-2" /> Connect with Creator
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Technology Stack (Full width) */}
        <div className="row mb-5">
          <div className="col-12">
            <div className="card border-theme shadow-sm h-100">
              <div className="card-body">
                <h3 className="card-title h4 mb-3 d-flex align-items-center border-bottom pb-2">
                  <CodeSquare className="text-primary me-2" /> Frontend Stack & Cloud Architecture
                </h3>
                <p className="text-theme-muted mb-3">
                  BootstrapSpark is built with modern web technologies and deployed on Azure cloud
                  infrastructure:
                </p>

                <div className="row mb-4">
                  <div className="col-md-6">
                    <h5 className="h6 mb-2 text-theme">Core Technologies</h5>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      <span className="badge bg-primary d-flex align-items-center p-2">
                        <Braces className="me-1" /> React 19
                      </span>
                      <span className="badge bg-info d-flex align-items-center p-2">
                        <FileEarmarkCode className="me-1" /> TypeScript
                      </span>
                      <span className="badge bg-success d-flex align-items-center p-2">
                        <LightningCharge className="me-1" /> Vite
                      </span>
                      <span className="badge bg-secondary d-flex align-items-center p-2">
                        <Bootstrap className="me-1" /> Bootstrap 5
                      </span>
                      <span className="badge bg-warning d-flex align-items-center p-2">
                        <CupHot className="me-1" /> SCSS
                      </span>
                    </div>

                    <ul className="list-group list-group-flush mb-3">
                      <li className="list-group-item border-0 px-0 bg-transparent">
                        <strong>React 19:</strong> Utilizing the latest React features including
                        concurrent rendering, transitions, and lazy-loaded routes with Suspense
                      </li>
                      <li className="list-group-item border-0 px-0 bg-transparent">
                        <strong>TypeScript:</strong> Full type safety across the entire codebase for
                        improved developer experience and fewer runtime errors
                      </li>
                      <li className="list-group-item border-0 px-0 bg-transparent">
                        <strong>Vite:</strong> Lightning-fast build tool with Hot Module Replacement
                        (HMR) for rapid development cycles
                      </li>
                    </ul>
                  </div>

                  <div className="col-md-6">
                    <h5 className="h6 mb-2 text-theme">Azure Deployment</h5>
                    <div className="d-flex flex-wrap gap-2 mb-3">
                      <span className="badge bg-primary d-flex align-items-center p-2">
                        <Gear className="me-1" /> Azure Static Web Apps
                      </span>
                      <span className="badge bg-danger d-flex align-items-center p-2">
                        <LightningCharge className="me-1" /> Azure Functions
                      </span>
                      <span className="badge bg-dark d-flex align-items-center p-2">
                        <Github className="me-1" /> GitHub Actions
                      </span>
                    </div>

                    <ul className="list-group list-group-flush mb-3">
                      <li className="list-group-item border-0 px-0 bg-transparent">
                        <strong>Azure Static Web Apps:</strong> Fully managed hosting service
                        optimized for modern web apps with global distribution via Azure CDN
                      </li>
                      <li className="list-group-item border-0 px-0 bg-transparent">
                        <strong>Built-in API Backend:</strong> Serverless Azure Functions for secure
                        backend capabilities without managing infrastructure
                      </li>
                      <li className="list-group-item border-0 px-0 bg-transparent">
                        <strong>CI/CD Pipeline:</strong> Automated deployments through GitHub
                        Actions triggered on code commits
                      </li>
                      <li className="list-group-item border-0 px-0 bg-transparent">
                        <strong>Authentication:</strong> Easy integration with Azure AD B2C, GitHub,
                        or other identity providers
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="card bg-theme-alt">
                  <div className="card-body">
                    <h5 className="h6 mb-2 text-theme">Azure Static Web Apps Benefits</h5>
                    <div className="row">
                      <div className="col-md-6">
                        <ul className="mb-0 text-theme-alt">
                          <li className="mb-2">
                            <strong>Global CDN:</strong> Content delivered from edge locations
                            closest to users
                          </li>
                          <li className="mb-2">
                            <strong>Free SSL Certificates:</strong> Automatic HTTPS with managed
                            certificates
                          </li>
                          <li className="mb-2">
                            <strong>Staging Environments:</strong> Preview deployments for pull
                            requests
                          </li>
                        </ul>
                      </div>
                      <div className="col-md-6">
                        <ul className="mb-0 text-theme-alt">
                          <li className="mb-2">
                            <strong>Route Customization:</strong> Advanced routing via
                            staticwebapp.config.json
                          </li>
                          <li className="mb-2">
                            <strong>Serverless API:</strong> Easy backend integration with Azure
                            Functions
                          </li>
                          <li className="mb-2">
                            <strong>Cost Efficiency:</strong> Free tier available for personal
                            projects
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <a
                    href="https://learn.microsoft.com/en-us/azure/static-web-apps/"
                    className="btn btn-sm btn-outline-primary d-inline-flex align-items-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <JournalText className="me-1" /> Learn About Azure Static Web Apps
                  </a>

                  <a
                    href="https://github.com/MakeBoldSolutions/BootstrapSpark"
                    className="btn btn-sm btn-outline-secondary d-inline-flex align-items-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="me-1" /> View Source
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Make Bold Spark family (Full Width) */}
        <div className="row">
          <div className="col-12">
            <div className="card border-theme shadow-sm">
              <div className="card-body">
                <h3 className="card-title h4 mb-3 d-flex align-items-center border-bottom pb-2">
                  <CodeSquare className="text-primary me-2" /> Part of Make Bold Spark
                </h3>

                <p className="mb-4 text-theme">
                  Make Bold Spark is a family of sites that follows software from the first idea to
                  everyday use. BootstrapSpark is one of the design sites.
                </p>

                <ol className="list-group list-group-numbered">
                  {familySteps.map((step) => (
                    <li key={step.title} className="list-group-item bg-transparent text-theme">
                      <strong>{step.title}:</strong> {step.description}{" "}
                      {step.sites.map((site, index) => (
                        <React.Fragment key={site.url}>
                          {index > 0 && ", "}
                          <span aria-hidden="true">{site.icon}</span>{" "}
                          <a href={site.url}>{site.name}</a>
                        </React.Fragment>
                      ))}
                    </li>
                  ))}
                </ol>

                <div className="mt-4">
                  <a
                    href="https://makeboldspark.com"
                    className="btn btn-primary d-inline-flex align-items-center me-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <JournalText className="me-1" /> See All the Sites
                  </a>
                  <a
                    href="https://github.com/MakeBoldSolutions/BootstrapSpark"
                    className="btn btn-outline-secondary d-inline-flex align-items-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="me-1" /> View BootstrapSpark Source
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
