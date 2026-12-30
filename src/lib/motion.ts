/** Executa `callback` uma vez, quando o elemento entra na tela. Respeita "reduzir movimento". */
export function onceInView(element: Element, { before, callback }: { before: () => void; callback: () => void }) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  before();
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      callback();
    },
    { threshold: 0.4 },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
