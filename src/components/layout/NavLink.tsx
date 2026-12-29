"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium text-ink transition-colors hover:text-accent-strong aria-[current=page]:border-accent aria-[current=page]:text-brand"
    >
      {label}
    </Link>
  );
}
