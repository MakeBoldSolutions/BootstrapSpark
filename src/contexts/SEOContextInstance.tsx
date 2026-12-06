import { createContext } from "react";

interface SEOContextProps {
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  setCanonicalUrl: (url: string) => void;
}

/**
 * React context holding the SEO setters supplied by `SEOProvider`.
 * Defaults to no-op setters so consumers outside a provider do not throw.
 */
export const SEOContext = createContext<SEOContextProps>({
  setTitle: () => {},
  setDescription: () => {},
  setCanonicalUrl: () => {},
});
