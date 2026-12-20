"use client";

import Link from "next/link";
import { ArrowUpRight } from "@/components/ArrowUpRight";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";

const baseClassName =
  "inline-flex h-10 items-center gap-1.5 px-4 font-sans text-body whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50";

const variantClassName: Record<ButtonVariant, string> = {
  primary: "bg-accent text-canvas hover:bg-accent/90",
  secondary: "bg-ink text-canvas hover:bg-ink/90",
  ghost: "bg-transparent text-ink hover:bg-surface",
};

type ButtonOwnProps = {
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButtonProps = ButtonOwnProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> & {
    href?: undefined;
  };

type ButtonAsLinkProps = ButtonOwnProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

function buttonClassName(variant: ButtonVariant, className?: string) {
  return [baseClassName, variantClassName[variant], className]
    .filter(Boolean)
    .join(" ");
}

function isNativeAnchor(href: string) {
  return href.startsWith("#") || /^(https?:|mailto:|tel:)/.test(href);
}

export function Button({
  variant = "primary",
  arrow = true,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = buttonClassName(variant, className);
  const content = (
    <>
      {children}
      {arrow ? <ArrowUpRight /> : null}
    </>
  );

  if (props.href !== undefined) {
    if (isNativeAnchor(props.href)) {
      return (
        <a className={classes} {...props}>
          {content}
        </a>
      );
    }

    return (
      <Link className={classes} {...props}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
