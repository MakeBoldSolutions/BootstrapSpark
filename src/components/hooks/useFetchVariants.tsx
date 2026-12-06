// hooks/useFetchVariants.ts
import { useState, useEffect } from "react";
import { Variant } from "../types";

/**
 * Fetches the PromptSpark variant list from a URL.
 * @param url - Endpoint that returns a JSON array of variants.
 * @returns The loaded variants, a loading flag, and an error message when the request fails.
 */
export const useFetchVariants = (url: string) => {
  const [variants, setVariants] = useState<Variant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVariants = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Failed to fetch variants: ${response.status}`);
        const data: Variant[] = await response.json();
        setVariants(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load variants.");
      } finally {
        setLoading(false);
      }
    };

    fetchVariants();
  }, [url]);

  return { variants, loading, error };
};
