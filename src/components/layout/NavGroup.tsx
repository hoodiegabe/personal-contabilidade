"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Chevron } from "@/components/ui/Chevron";
import type { NavItem } from "./nav";

/** Item do menu com submenu. Fecha ao navegar, ao sair do foco, com clique fora ou com Esc. */
export function NavGroup({ href, label, children = [] }: NavItem) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  const root = useRef<HTMLDetailsElement>(null);

  function close() {
    if (root.current) root.current.open = false;
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <details
      ref={root}
      className="group relative"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !root.current?.open) return;
        close();
        root.current.querySelector("summary")?.focus();
      }}
    >
      <summary
        className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 border-b-2 text-sm font-medium transition-colors hover:text-accent-strong [&::-webkit-details-marker]:hidden ${active ? "border-accent text-brand" : "border-transparent text-ink"}`}
      >
        {label}
        <Chevron className="size-3" />
      </summary>
      <ul className="absolute top-full left-0 w-72 rounded-md border border-line bg-white py-2 shadow-lg">
        {[{ href, label: `Todos os ${label.toLowerCase()}` }, ...children].map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={close}
              aria-current={pathname === item.href ? "page" : undefined}
              className="flex min-h-11 items-center px-4 text-sm font-medium text-ink hover:bg-surface hover:text-accent-strong aria-[current=page]:font-semibold aria-[current=page]:text-accent-strong"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
