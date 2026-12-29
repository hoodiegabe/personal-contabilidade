export function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-accent">
            <path d="m3 8.5 3.2 3.2L13 5" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
