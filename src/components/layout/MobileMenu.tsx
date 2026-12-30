"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Chevron } from "@/components/ui/Chevron";
import type { NavItem } from "./nav";

type Props = { items: NavItem[]; portalUrl: string | null };

export function MobileMenu({ items, portalUrl }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="xl:hidden"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="menu-celular"
        onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center rounded-md text-brand"
      >
        <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-6">
          <path d={open ? "M5 5l14 14M19 5 5 19" : "M3 6h18M3 12h18M3 18h18"} />
        </svg>
      </button>
      <nav
        id="menu-celular"
        aria-label="Principal"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-line bg-white shadow-lg"
      >
        <ul className="px-5 py-3 sm:px-8">
          {items.map((item) => (
            <li key={item.href} className="border-b border-line last:border-0">
              {item.children ? (
                <details className="group">
                  <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between text-lg font-medium text-brand [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <Chevron className="mr-3.5 size-4" />
                  </summary>
                  <ul className="pb-3 pl-4">
                    {[{ href: item.href, label: `Todos os ${item.label.toLowerCase()}` }, ...item.children].map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : (
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-13 items-center text-lg font-medium text-brand"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
          {portalUrl && (
            <li className="py-3">
              <a
                href={portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center rounded-md border border-brand text-lg font-semibold text-brand"
              >
                Área do Cliente
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}
