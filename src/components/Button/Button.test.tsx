import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("renders as a button by default with accessible name", () => {
    render(<Button>Add To Cart</Button>);
    expect(
      screen.getByRole("button", { name: "Add To Cart" }),
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Add To Cart</Button>);

    await user.click(screen.getByRole("button", { name: "Add To Cart" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("has focus when tabbing", async () => {
    const user = userEvent.setup();
    render(<Button>Add To Cart</Button>);

    await user.tab();
    expect(screen.getByRole("button", { name: "Add To Cart" })).toHaveFocus();
  });

  it("can be clicked with enter", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Add To Cart</Button>);

    await user.tab();
    await user.keyboard("{Enter}");
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("can be clicked with space", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Add To Cart</Button>);

    await user.tab();
    await user.keyboard(" ");
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("can't be clicked when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <Button disabled onClick={handleClick}>
        Add To Cart
      </Button>,
    );

    await user.click(screen.getByRole("button", { name: "Add To Cart" }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("has button as default type", () => {
    render(<Button>Add To Cart</Button>);
    expect(screen.getByRole("button", { name: "Add To Cart" })).toHaveAttribute(
      "type",
      "button",
    );
  });
});
