import type { Metadata } from "next";
import Card from "@/components/molecules/Card";
import CodeBlock from "@/components/atoms/CodeBlock";
import ComparisonTable from "@/components/molecules/ComparisonTable";
import PageHeader from "@/components/molecules/PageHeader";
import PageNav from "@/components/molecules/PageNav";
import Section from "@/components/molecules/Section";
import { rotas } from "@/lib/rotas";

export const metadata: Metadata = {
  title: "Estrutura do Next.js",
};

const appRouter = `
app/
├── layout.tsx          ← layout raiz (html, body, Header, Footer)
├── page.tsx            → /
├── not-found.tsx       ← página 404
├── typescript/
│   └── page.tsx        → /typescript
├── react-vite/
│   └── page.tsx        → /react-vite
├── nextjs/
│   ├── page.tsx        → /nextjs
│   └── loading.tsx     ← tela de carregamento (opcional)
├── blog/[slug]/
│   └── page.tsx        → /blog/qualquer-coisa (rota dinâmica)
└── api/hello/
    └── route.ts        → endpoint GET /api/hello
`;

const pagesRouter = `
pages/
├── _app.tsx            ← envolve todas as páginas
├── _document.tsx       ← estrutura do <html> e <body>
├── index.tsx           → /
├── sobre.tsx           → /sobre
├── blog/[slug].tsx     → /blog/qualquer-coisa
└── api/
    └── hello.ts        → endpoint /api/hello
`;

const pagesData = `
// pages/posts.tsx — dados buscados no servidor a cada requisição
export async function getServerSideProps() {
  const res = await fetch("https://api.exemplo.com/posts");
  const posts = await res.json();
  return { props: { posts } };
}

export default function Posts({ posts }) {
  return <ul>{posts.map((p) => <li key={p.id}>{p.titulo}</li>)}</ul>;
}
`;

const serverComponent = `
// app/posts/page.tsx — Server Component (padrão)
export default async function Posts() {
  const res = await fetch("https://api.exemplo.com/posts");
  const posts = await res.json();

  return (
    <ul>
      {posts.map((p) => <li key={p.id}>{p.titulo}</li>)}
      <BotaoCurtir />  {/* Client Component dentro do Server */}
    </ul>
  );
}
`;

const clientComponent = `
// components/BotaoCurtir.tsx — Client Component
"use client";

import { useState } from "react";

export default function BotaoCurtir() {
  const [curtidas, setCurtidas] = useState(0);
  return (
    <button onClick={() => setCurtidas(curtidas + 1)}>
      👍 {curtidas}
    </button>
  );
}
`;

export default function NextPage() {
  return (
    <>
      <PageHeader
        titulo="Estrutura do framework Next.js"
        descricao="Next.js é um framework React criado e mantido pela Vercel. Ele traz o que o React puro não tem: roteamento por arquivos, renderização no servidor, otimização de imagens e fontes, e rotas de API."
      />

      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        <Card titulo="App Router" destaque="Desde a v13">
          Pasta <code>app/</code>. Recomendado para projetos novos.
        </Card>
        <Card titulo="Pages Router" destaque="Original">
          Pasta <code>pages/</code>. Ainda suportado, comum em projetos antigos.
        </Card>
        <Card titulo="Server e Client" destaque="Componentes">
          Onde cada componente roda: no servidor ou no navegador.
        </Card>
      </div>

      <Section id="app-router" titulo="App Router">
        <p>
          No App Router, cada pasta dentro de{" "}
          <code>app/</code> é um segmento da URL, e o arquivo{" "}
          <code>page.tsx</code> torna essa pasta uma rota acessível. Esta própria página
          está em <code>app/nextjs/page.tsx</code>.
        </p>
        <CodeBlock arquivo="estrutura (este projeto + exemplos)" codigo={appRouter} />
        <p>
          Alguns nomes de arquivo têm função própria. O <code>page.tsx</code> é o conteúdo
          da rota, e o <code>layout.tsx</code> é a interface compartilhada, que não é
          recriada ao navegar entre páginas. O <code>loading.tsx</code> aparece enquanto a
          página carrega, o <code>error.tsx</code> quando ocorre um erro e o{" "}
          <code>not-found.tsx</code> quando a página não existe.
        </p>
        <p>
          O <code>route.ts</code> cria uma rota de API, com funções como <code>GET</code> e{" "}
          <code>POST</code>. Já uma pasta com colchetes, como <code>[slug]</code>, é um
          segmento dinâmico, e o valor dele chega à página pela prop <code>params</code>.
        </p>
        <p>
          Os componentes dentro de <code>app/</code> são{" "}
          Server Components por padrão, e os
          dados são buscados direto no componente com <code>async/await</code>.
        </p>
      </Section>

      <Section id="pages-router" titulo="Pages Router">
        <p>
          É o modelo original do Next.js. Cada arquivo{" "}
          dentro de <code>pages/</code> vira uma rota. Não existem Server Components: o
          HTML é gerado no servidor, mas todo o JavaScript dos componentes vai para o
          navegador. A busca de dados no servidor é feita com funções especiais
          exportadas pela página.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="estrutura" codigo={pagesRouter} />
          <CodeBlock arquivo="pages/posts.tsx" codigo={pagesData} />
        </div>
        <p>
          O <code>getStaticProps</code> roda no build e gera HTML estático (SSG). O{" "}
          <code>getStaticPaths</code> também roda no build e define quais rotas dinâmicas
          gerar. O <code>getServerSideProps</code> roda a cada requisição, para renderizar a
          página no servidor (SSR).
        </p>
      </Section>

      <Section titulo="App Router × Pages Router">
        <ComparisonTable
          colunas={["", "App Router", "Pages Router"]}
          linhas={[
            ["Pasta", "app/", "pages/"],
            ["Rota", "pasta + page.tsx", "nome do arquivo"],
            ["Componente padrão", "Server Component", "Client Component"],
            ["Busca de dados", "async/await no componente", "getStaticProps / getServerSideProps"],
            ["Layouts", "layout.tsx aninhados", "_app.tsx (um só)"],
            ["API", "route.ts", "pages/api/*.ts"],
          ]}
        />
        <p>
          Os dois podem conviver no mesmo projeto, o que ajuda a migrar aos poucos. Se a
          mesma rota existir nos dois, o build falha.
        </p>
      </Section>

      <Section id="server-client" titulo="Server Components e Client Components">
        <div className="grid gap-4 sm:grid-cols-2">
          <Card titulo="Server Component" destaque="Padrão no app/">
            <ul className="list-disc space-y-1 pl-5">
              <li>Renderizado no servidor; o código não vai para o navegador.</li>
              <li>Pode ser <code>async</code> e acessar banco, arquivos e segredos.</li>
              <li>Não usa <code>useState</code>, <code>useEffect</code> nem eventos como <code>onClick</code>.</li>
            </ul>
          </Card>
          <Card titulo="Client Component" destaque={'"use client"'}>
            <ul className="list-disc space-y-1 pl-5">
              <li>Marcado com <code>&quot;use client&quot;</code> no topo do arquivo.</li>
              <li>Recebe o JavaScript no navegador e fica interativo (hidratação).</li>
              <li>Usa estado, efeitos, eventos e APIs do navegador.</li>
            </ul>
          </Card>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="app/posts/page.tsx" codigo={serverComponent} />
          <CodeBlock arquivo="components/BotaoCurtir.tsx" codigo={clientComponent} />
        </div>
        <p>
          Neste site: as páginas,{" "}
          <code>Header</code> e <code>Footer</code> são Server Components. O{" "}
          <code>NavLink</code> é Client Component porque usa o hook{" "}
          <code>usePathname</code> para destacar a rota ativa, e o{" "}
          <code>TranspileDemo</code> (na página TS → JS) também é, porque usa{" "}
          <code>useState</code> e <code>onClick</code>.
        </p>
        <p>
          A regra prática: deixe tudo como Server Component e coloque{" "}
          <code>&quot;use client&quot;</code> só nas partes pequenas que precisam de
          interatividade. Assim, menos JavaScript é enviado ao navegador.
        </p>
      </Section>

      <PageNav anterior={rotas[2]} proxima={rotas[4]} />
    </>
  );
}
