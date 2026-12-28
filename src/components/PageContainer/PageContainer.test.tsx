import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PageContainer } from "./PageContainer";

describe("PageContainer", () => {
  it("renders a main landmark by default", () => {
    render(<PageContainer>Shop</PageContainer>);
    expect(screen.getByRole("main")).toHaveTextContent("Shop");
  });

  it("renders as a header when asked", () => {
    render(<PageContainer as="header">Nav</PageContainer>);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.queryByRole("main")).not.toBeInTheDocument();
  });
});
