import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "./icons";

type Variant = "volt" | "ghost" | "ink" | "ghost-ink";

const variantClass: Record<Variant, string> = {
  volt: "",
  ghost: "btn--ghost",
  ink: "btn--ink",
  "ghost-ink": "btn--ghost-ink",
};

type Common = {
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  down?: boolean;
  small?: boolean;
};

function classes(variant: Variant, down?: boolean, small?: boolean, extra = "") {
  return ["btn", variantClass[variant], down ? "btn--down" : "", small ? "btn--sm" : "", extra].filter(Boolean).join(" ");
}

export function ButtonLink({
  children,
  variant = "volt",
  icon,
  down,
  small,
  className,
  ...rest
}: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={classes(variant, down, small, className)} {...rest}>
      <span>{children}</span>
      <span className="btn__disc">{icon ?? (down ? <ArrowDown size={17} /> : <ArrowUpRight size={17} />)}</span>
    </a>
  );
}

export function Button({
  children,
  variant = "volt",
  icon,
  down,
  small,
  className,
  type = "button",
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classes(variant, down, small, className)} {...rest}>
      <span>{children}</span>
      <span className="btn__disc">{icon ?? <ArrowUpRight size={17} />}</span>
    </button>
  );
}
