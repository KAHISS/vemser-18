import Link from "next/link";
import NavLink from "@/components/atoms/NavLink";
import type { Rota } from "@/lib/rotas";

type HeaderProps = {
  titulo: string;
  rotas: Rota[];
};

// Server Component: só renderiza HTML; a parte interativa fica no NavLink.
export default function Header({ titulo, rotas }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-blue-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight text-blue-950">
          <span className="text-blue-600">&lt;</span>
          {titulo}
          <span className="text-blue-600"> /&gt;</span>
        </Link>
        <nav aria-label="Navegação principal">
          <ul className="flex flex-wrap gap-1">
            {rotas.map((rota) => (
              <li key={rota.href}>
                <NavLink href={rota.href}>{rota.titulo}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
