import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import About from "../../../src/components/About";
import {
  ACTIVE_MAINTAINERS,
  BOOTSTRAP_MILESTONES,
  BOOTSTRAP_SOURCES,
} from "../../../src/data/bootstrapHistory";

vi.mock("../../../src/services/ArticleService", () => ({
  fetchArticles: vi.fn().mockResolvedValue([
    { name: "Older article", slug: "older", publishedDate: "2025-01-01" },
    { name: "Newest article", slug: "newest", publishedDate: "2026-11-01" },
  ]),
  getArticleUrl: (slug: string) => `https://markhazleton.com/articles/${slug}`,
}));

describe("Bootstrap history data", () => {
  it("lists milestones in chronological order", () => {
    const dates = BOOTSTRAP_MILESTONES.map((m) => m.sortDate);
    expect([...dates].sort()).toEqual(dates);
  });

  it("uses absolute https URLs for every source", () => {
    for (const source of BOOTSTRAP_SOURCES) {
      expect(source.url).toMatch(/^https:\/\//);
    }
  });
});

describe("About page", () => {
  it("renders the history, maintainers, status and outlook sections", () => {
    render(<About />);

    for (const name of [
      "A short history of Bootstrap",
      "Who maintains Bootstrap today",
      "Where Bootstrap stands now",
      "The road ahead: Bootstrap 6",
      "What this means for BootstrapSpark",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }
  });

  it("renders every milestone and active maintainer", () => {
    render(<About />);

    for (const milestone of BOOTSTRAP_MILESTONES) {
      expect(screen.getByRole("heading", { name: milestone.title })).toBeInTheDocument();
    }
    for (const person of ACTIVE_MAINTAINERS) {
      expect(screen.getByRole("heading", { name: person.name })).toBeInTheDocument();
    }
  });

  it("shows recent articles newest first", async () => {
    render(<About />);

    const links = await screen.findAllByRole("link", { name: /article/i });
    expect(links[0]).toHaveTextContent("Newest article");
    expect(links[1]).toHaveTextContent("Older article");
  });
});
