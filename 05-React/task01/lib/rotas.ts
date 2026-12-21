export type Rota = {
  href: string;
  titulo: string;
  resumo: string;
};

export const rotas: Rota[] = [
  { href: "/", titulo: "Início", resumo: "Visão geral do projeto." },
  {
    href: "/typescript",
    titulo: "TS → JS",
    resumo: "Como o TypeScript é transpilado para JavaScript.",
  },
  {
    href: "/react-vite",
    titulo: "React + Vite",
    resumo: "Estrutura do React puro com Vite, React DOM e React Router.",
  },
  {
    href: "/nextjs",
    titulo: "Next.js",
    resumo: "App Router, Pages Router, Server e Client Components.",
  },
  {
    href: "/atomic-design",
    titulo: "Atomic Design",
    resumo: "Como os componentes deste site foram organizados: átomos, moléculas e organismos.",
  },
];
