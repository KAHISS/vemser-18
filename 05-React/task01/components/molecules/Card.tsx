import type { ReactNode } from "react";
import Link from "next/link";
import Badge from "@/components/atoms/Badge";

type CardProps = {
  titulo: string;
  children: ReactNode;
  href?: string;
  destaque?: string;
};

export default function Card({ titulo, children, href, destaque }: CardProps) {
  const conteudo = (
    <>
      {destaque && <Badge>{destaque}</Badge>}
      <h3 className="text-lg font-semibold text-blue-950">{titulo}</h3>
      <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>
    </>
  );

  const estilo =
    "block h-full rounded-xl border border-blue-200 bg-white p-5 transition";

  if (href) {
    return (
      <Link href={href} className={`${estilo} hover:-translate-y-0.5 hover:border-blue-500`}>
        {conteudo}
        <span className="mt-4 inline-block text-sm font-medium text-blue-600">
          Ler mais →
        </span>
      </Link>
    );
  }

  return <div className={estilo}>{conteudo}</div>;
}
