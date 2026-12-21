"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

// Client Component: precisa do hook usePathname para saber a rota ativa.
export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const ativo = pathname === href;

  return (
    <Link
      href={href}
      aria-current={ativo ? "page" : undefined}
      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        ativo
          ? "bg-blue-600 text-white"
          : "text-slate-700 hover:bg-blue-100 hover:text-blue-800"
      }`}
    >
      {children}
    </Link>
  );
}
