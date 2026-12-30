"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { onceInView } from "@/lib/motion";

type Props = { children: ReactNode; className?: string; /** Posição na sequência, para escalonar a entrada. */ order?: number };

/** Anima os filhos com classes `motion-*` (globals.css) quando entra na tela. Sem JavaScript, tudo fica visível. */
export function InView({ children, className, order = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const stop = onceInView(element, {
      before: () => (element.dataset.motion = "wait"),
      callback: () => (element.dataset.motion = "play"),
    });
    return () => {
      stop();
      delete element.dataset.motion;
    };
  }, []);

  return (
    <div ref={ref} data-in-view="" className={className} style={{ "--order": order } as CSSProperties}>
      {children}
    </div>
  );
}
