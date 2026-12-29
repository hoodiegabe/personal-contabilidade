import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type SectionProps = {
  id?: string;
  title: string;
  intro?: string;
  tone?: "white" | "surface" | "brand";
  children: ReactNode;
};

const tones = {
  white: "bg-white",
  surface: "bg-surface",
  brand: "on-brand bg-brand text-white",
};

export function Section({ id, title, intro, tone = "white", children }: SectionProps) {
  const headingId = `${id ?? title.toLowerCase().replace(/[^a-z]+/g, "-")}-titulo`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-16 sm:py-24 ${tones[tone]}`}>
      <Container>
        <div className="max-w-2xl">
          <h2
            id={headingId}
            className={`text-3xl leading-tight font-bold sm:text-4xl ${tone === "brand" ? "text-white" : "text-brand"}`}
          >
            {title}
          </h2>
          {intro && (
            <p className={`mt-4 text-lg ${tone === "brand" ? "text-on-brand" : "text-muted"}`}>{intro}</p>
          )}
        </div>
        <div className="mt-10 sm:mt-12">{children}</div>
      </Container>
    </section>
  );
}

export function PageHeader({ title, intro, children }: { title: string; intro: string; children?: ReactNode }) {
  return (
    <div className="border-b border-line bg-surface py-14 sm:py-20">
      <Container>
        <h1 className="max-w-3xl text-4xl leading-[1.12] font-bold text-brand sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p>
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </div>
  );
}
