import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-brand text-white hover:bg-accent-strong",
  secondary: "border border-logo-gray bg-white text-brand hover:border-accent hover:text-accent-strong",
  light: "bg-white text-brand hover:bg-on-brand",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  className?: string;
};

export function Button({ href, children, variant = "primary", className = "" }: Props) {
  const classes = `inline-flex min-h-12 items-center justify-center rounded-md px-5 py-3 text-center font-semibold transition-colors ${variants[variant]} ${className}`;
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: Omit<Props, "variant">) {
  const classes = `inline-flex min-h-11 items-center font-semibold text-accent-strong underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent-strong ${className}`;
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
