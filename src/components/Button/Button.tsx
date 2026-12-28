import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  children: ReactNode;
  fullWidth?: boolean;
};

const base =
  "min-h-11 px-3 py-2 rounded-control bg-action-bg border-t-2 border-action-highlight shadow-button font-ui text-base text-fg-on-action";

const pressed =
  "enabled:active:border-action-bg enabled:active:motion-safe:scale-97 enabled:active:motion-safe:translate-y-px  enabled:active:shadow-none";

const disabled = "disabled:opacity-70 disabled:cursor-not-allowed";

const focus =
  "focus-visible:outline-4 focus-visible:outline-focus-ring focus-visible:outline-offset-2";

const reducedMotion = "motion-reduce:transition-none ";

const transition = "transition duration-75 ease-in-out";

export function Button({
  type = "button",
  className = "",
  children,
  fullWidth = false,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        base,
        pressed,
        disabled,
        focus,
        reducedMotion,
        transition,
        fullWidth && "w-full",
        className,
      )}
      type={type}
      {...rest}
    >
      {children}
    </button>
  );
}
