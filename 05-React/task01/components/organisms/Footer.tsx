import Link from "next/link";
import type { Rota } from "@/lib/rotas";

type FooterProps = {
  autor: string;
  ano: number;
  rotas: Rota[];
};

export default function Footer({ autor, ano, rotas }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-blue-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {ano} {autor} · VemSer · Módulo React
        </p>
        <ul className="flex flex-wrap gap-4">
          {rotas.map((rota) => (
            <li key={rota.href}>
              <Link href={rota.href} className="hover:text-blue-600">
                {rota.titulo}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
