import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  titulo: string;
  children: ReactNode;
};

export default function Section({ id, titulo, children }: SectionProps) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      <h2 className="mb-4  text-2xl font-semibold text-blue-950">
        {titulo}
      </h2>
      <div className="space-y-4 leading-7 text-slate-700">{children}</div>
    </section>
  );
}
