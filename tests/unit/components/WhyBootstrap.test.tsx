import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import WhyBootstrap from "../../../src/components/WhyBootstrap";
import { ALTERNATIVES, DOWNLOADS, SCENARIOS } from "../../../src/data/whyBootstrap";

const renderPage = () =>
  render(
    <MemoryRouter>
      <WhyBootstrap />
    </MemoryRouter>
  );

describe("Why Bootstrap data", () => {
  it("lists npm downloads largest first", () => {
    const counts = DOWNLOADS.map((stat) => stat.downloads);
    expect([...counts].sort((a, b) => b - a)).toEqual(counts);
  });

  it("has unique scenario and alternative ids", () => {
    const ids = [...SCENARIOS.map((s) => s.id), ...ALTERNATIVES.map((a) => a.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("Why Bootstrap page", () => {
  it("renders the article heading", () => {
    renderPage();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Why Bootstrap/i);
  });

  it("compares Bootstrap with every alternative, each with pros and cons", () => {
    renderPage();
    const compare = screen.getByRole("region", { name: /Bootstrap and its alternatives/i });
    const headings = within(compare)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent ?? "");
    const names = ["Bootstrap", ...ALTERNATIVES.map((a) => a.name)];
    expect(headings).toHaveLength(names.length);
    names.forEach((name, index) => expect(headings[index]).toContain(name));
    expect(screen.getAllByRole("heading", { level: 4, name: "Pros" })).toHaveLength(
      ALTERNATIVES.length + 1
    );
    expect(screen.getAllByRole("heading", { level: 4, name: "Cons" })).toHaveLength(
      ALTERNATIVES.length + 1
    );
  });

  it("shows a bar for every package in the adoption chart", () => {
    renderPage();
    const adoption = screen.getByRole("region", { name: /Adoption at a glance/i });
    expect(within(adoption).getAllByRole("progressbar")).toHaveLength(DOWNLOADS.length);
    expect(adoption).toHaveTextContent(/bootstrap.*8\.6M/);
  });

  it("switches the recommendation when a project type is chosen", async () => {
    const user = userEvent.setup();
    renderPage();

    expect(screen.getByText("Bootstrap is a strong fit")).toBeInTheDocument();

    await user.click(screen.getByLabelText("Custom-brand SaaS"));

    expect(screen.getByText("Consider an alternative")).toBeInTheDocument();
    expect(screen.getByText("Tailwind CSS", { selector: "p" })).toBeInTheDocument();
  });

  it("links to the Bootstrap history on the About page", () => {
    renderPage();
    expect(screen.getByRole("link", { name: "the history of Bootstrap" })).toHaveAttribute(
      "href",
      "/about"
    );
  });
});
