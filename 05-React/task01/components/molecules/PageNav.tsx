import Link from "next/link";
import type { Rota } from "@/lib/rotas";

type PageNavProps = {
  anterior?: Rota;
  proxima?: Rota;
};

export default function PageNav({ anterior, proxima }: PageNavProps) {
  return (
    <nav aria-label="Navegação entre páginas" className="mt-12 flex justify-between gap-4 border-t border-blue-200 pt-6">
      {anterior ? (
        <Link href={anterior.href} className="text-sm text-slate-600 hover:text-blue-600">
          ← {anterior.titulo}
        </Link>
      ) : (
        <span />
      )}
      {proxima && (
        <Link href={proxima.href} className="text-sm text-slate-600 hover:text-blue-600">
          {proxima.titulo} →
        </Link>
      )}
    </nav>
  );
}
