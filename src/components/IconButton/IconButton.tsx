import type { ComponentPropsWithoutRef, ComponentType, SVGProps } from "react";
import { twMerge } from "tailwind-merge";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

type IconButtonProps = Omit<ComponentPropsWithoutRef<"button">, "children"> & {
  "aria-label": string;
  icon: IconComponent;
};

const base =
  "min-h-11 min-w-11 text-fg-primary inline-flex items-center justify-center";
const pressed = "enabled:active:text-fg-accent";
const focus =
  "focus-visible:outline-4 focus-visible:outline-focus-ring focus-visible:outline-offset-2";
const disabled = "disabled:opacity-70 disabled:cursor-not-allowed";

export function IconButton({
  icon: Icon,
  type = "button",
  className = "",
  "aria-label": ariaLabel,
  ...rest
}: IconButtonProps) {
  return (
    <button
      className={twMerge(base, focus, pressed, disabled, className)}
      type={type}
      aria-label={ariaLabel}
      {...rest}
    >
      <Icon className="size-6" aria-hidden="true" />
    </button>
  );
}
