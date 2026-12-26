import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost-light" | "ghost-dark";

export function ButtonLink({
  to,
  href,
  hash,
  children,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
} & (
  | { to: NonNullable<LinkProps["to"]>; hash?: string; href?: never }
  // Plain links the router does not handle, such as mailto:.
  | { href: string; to?: never; hash?: never }
)) {
  const classes = `button button--${variant} focus-ring ${className}`;
  const content = (
    <>
      {children}
      <ArrowUpRight aria-hidden="true" size={17} />
    </>
  );
  if (href !== undefined) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link to={to} {...(hash ? { hash } : {})} className={classes}>
      {content}
    </Link>
  );
}
