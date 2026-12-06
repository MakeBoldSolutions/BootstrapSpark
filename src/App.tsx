import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ErrorBoundary from "./components/ErrorBoundary";
import { lazy, Suspense } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { SEOProvider } from "./contexts/SEOContext";
import AppConfig from "./config/AppConfig";
import { UpdateNotification } from "./components/UpdateNotification";
import { useVersionCheck } from "./hooks/useVersionCheck";

import "./css/styles.css"; // Import the CSS includes bootstrap as part of scss
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Import Bootstrap JavaScript bundle

// Import image utilities for development helpers
import "./utils/imageUtils";

// Lazy loaded components for better performance
const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const WhyBootstrap = lazy(() => import("./components/WhyBootstrap"));
const Projects = lazy(() => import("./components/Projects"));
const Repositories = lazy(() => import("./components/Repositories"));
const Articles = lazy(() => import("./components/Articles"));
const Joke = lazy(() => import("./components/Joke"));
const WeatherForecast = lazy(() => import("./components/WeatherForecast"));
const VariantList = lazy(() => import("./components/VariantList"));
const Components = lazy(() => import("./components/Components"));
const AdvancedComponents = lazy(() => import("./components/AdvancedComponents"));
const DataTables = lazy(() => import("./components/DataTables"));
const SongDetail = lazy(() => import("./components/SongDetail"));
const Contact = lazy(() => import("./components/Contact"));
const ThemeSelectorPage = lazy(() => import("./components/theme/ThemeSelectorPage"));
const SiteDemoSaasDashboard = lazy(() => import("./components/SiteDemoSaasDashboard"));
const SiteDemoTeamCollaboration = lazy(() => import("./components/SiteDemoTeamCollaboration"));
const SiteDemoProductCatalog = lazy(() => import("./components/SiteDemoProductCatalog"));
const NotFound = lazy(() => import("./components/NotFound"));

// Component to handle version checking
const AppWithVersionCheck: React.FC = () => {
  const { hasUpdate, handleUpdate, dismissUpdate } = useVersionCheck();

  return (
    <>
      <UpdateNotification show={hasUpdate} onUpdate={handleUpdate} onDismiss={dismissUpdate} />
      <div className="d-flex flex-column min-vh-100">
        {/* Sticky Header */}
        <header className="sticky-top">
          <Header />
        </header>

        {/* Main Content with padding to prevent content hiding behind footer */}
        <main id="main-content" className="flex-grow-1 container-fluid py-5 mb-5">
          <div className="row justify-content-center">
            <div className="col-md-10 col-lg-8">
              <Suspense
                fallback={
                  <div className="text-center p-5">
                    <div className="spinner-border text-primary" role="status">
                      <span className="visually-hidden">Loading...</span>
                    </div>
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<Hero />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/why-bootstrap" element={<WhyBootstrap />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/repositories" element={<Repositories />} />
                  <Route path="/joke" element={<Joke />} />
                  <Route path="/articles" element={<Articles />} />
                  <Route path="/weather" element={<WeatherForecast />} />
                  <Route path="/variant" element={<VariantList />} />
                  <Route path="/themes" element={<ThemeSelectorPage />} />
                  <Route path="/components" element={<Components />} />
                  <Route path="/advanced-components" element={<AdvancedComponents />} />
                  <Route path="/data-tables" element={<DataTables />} />
                  <Route path="/song/:id" element={<SongDetail />} />
                  <Route path="/community" element={<Contact />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/site-demos/saas-dashboard" element={<SiteDemoSaasDashboard />} />
                  <Route
                    path="/site-demos/team-collaboration"
                    element={<SiteDemoTeamCollaboration />}
                  />
                  <Route path="/site-demos/product-catalog" element={<SiteDemoProductCatalog />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </div>
          </div>
        </main>

        {/* Footer that's not fixed to allow scrolling */}
        <footer className="mt-auto border-top">
          <Footer />
        </footer>
      </div>
    </>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <BrowserRouter>
          <SEOProvider
            defaultTitle={AppConfig.siteTitle}
            defaultDescription={AppConfig.siteDescription}
            siteUrl={AppConfig.hostedUrl}
          >
            <AppWithVersionCheck />
          </SEOProvider>
        </BrowserRouter>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
