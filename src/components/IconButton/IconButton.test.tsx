import { describe, expect, vi, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { IconButton } from "./IconButton";
import { CloseIcon } from "../../icons";

describe("IconButton", () => {
  it("renders as a button with accessible name", () => {
    render(<IconButton aria-label="Close" icon={CloseIcon}></IconButton>);
    expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <IconButton aria-label="Close" icon={CloseIcon} onClick={handleClick} />,
    );

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("can be clicked with space", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <IconButton aria-label="Close" icon={CloseIcon} onClick={handleClick} />,
    );

    await user.tab();
    await user.keyboard(" ");
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("can be clicked with Enter", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <IconButton aria-label="Close" icon={CloseIcon} onClick={handleClick} />,
    );

    await user.tab();
    await user.keyboard("{Enter}");
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("can't be clicked when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <IconButton
        aria-label="Close"
        icon={CloseIcon}
        disabled
        onClick={handleClick}
      />,
    );

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(handleClick).not.toHaveBeenCalled();
  });
});
