"use client";

import { useEffect, useRef } from "react";
import { onceInView } from "@/lib/motion";

const DURATION = 1600;

/** Conta até o número contido em `value` ("+140", "Desde 1980"). Leitores de tela recebem só o valor final. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const target = Number(value.match(/\d+/)?.[0]);
    if (!element || !target) return;
    // Anos partem de perto do valor final; quantidades partem do zero.
    const start = target >= 1900 && target < 2100 ? target - 80 : 0;
    const write = (n: number) => (element.textContent = value.replace(/\d+/, String(n)));
    let frame = 0;
    const stop = onceInView(element, {
      before: () => write(start),
      callback: () => {
        const begin = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(Math.max((now - begin) / DURATION, 0), 1);
          write(Math.round(start + (target - start) * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
    });
    return () => {
      stop();
      cancelAnimationFrame(frame);
      write(target);
    };
  }, [value]);

  return (
    <>
      <span ref={ref} data-count={value} aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}
