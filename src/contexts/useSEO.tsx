import { useContext } from "react";
import { SEOContext } from "./SEOContextInstance";

/**
 * Returns the SEO setters (title, description, canonical URL) from the nearest `SEOProvider`.
 */
export const useSEO = () => useContext(SEOContext);
