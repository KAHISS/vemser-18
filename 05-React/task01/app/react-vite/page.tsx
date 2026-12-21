import type { Metadata } from "next";
import Card from "@/components/molecules/Card";
import CodeBlock from "@/components/atoms/CodeBlock";
import PageHeader from "@/components/molecules/PageHeader";
import PageNav from "@/components/molecules/PageNav";
import Section from "@/components/molecules/Section";
import { rotas } from "@/lib/rotas";

export const metadata: Metadata = {
  title: "React puro com Vite",
};

const estrutura = `
meu-app/
├── index.html          ← ponto de entrada, com <div id="root">
├── package.json
├── vite.config.ts      ← configuração do Vite e plugins
├── tsconfig.json
├── public/             ← arquivos servidos como estão (favicon, imagens)
└── src/
    ├── main.tsx        ← monta o React dentro do #root (React DOM)
    ├── App.tsx         ← componente raiz
    ├── index.css
    ├── assets/
    ├── components/     ← componentes reutilizáveis (criado por você)
    └── pages/          ← telas usadas pelo React Router (criado por você)
`;

const indexHtml = `
<!doctype html>
<html lang="pt-BR">
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;

const mainTsx = `
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
`;

const routerTsx = `
import { BrowserRouter, Routes, Route, Link } from "react-router";
import Home from "./pages/Home";
import Sobre from "./pages/Sobre";
import Usuario from "./pages/Usuario";

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Início</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/usuarios/:id" element={<Usuario />} />
      </Routes>
    </BrowserRouter>
  );
}
`;

export default function ReactVitePage() {
  return (
    <>
      <PageHeader
        titulo="Estrutura do React puro com Vite"
        descricao="React é uma biblioteca de interfaces, não um framework. Com Vite, montamos uma SPA (Single Page Application) e escolhemos as outras peças, como o roteador."
      />

      <Section titulo="Criando o projeto">
        <p>
          O Vite é uma ferramenta de build e servidor de desenvolvimento. Ele cria o
          projeto a partir de um template:
        </p>
        <CodeBlock arquivo="terminal" codigo="npm create vite@latest meu-app -- --template react-ts" />
        <p>
          Em desenvolvimento, o Vite serve os arquivos como módulos ES nativos e atualiza
          a tela na hora (HMR). No build de produção, a versão 8 usa o{" "}
          Rolldown para gerar os arquivos finais
          na pasta <code>dist/</code>.
        </p>
      </Section>

      <Section titulo="Estrutura de pastas">
        <CodeBlock arquivo="estrutura" codigo={estrutura} />
        <p>
          Diferente do Next.js, aqui não existe roteamento por pastas. As pastas{" "}
          <code>components/</code> e <code>pages/</code> são só uma convenção de
          organização. Quem decide as rotas é o código.
        </p>
      </Section>

      <Section id="react-dom" titulo="React DOM">
        <p>
          O pacote <code>react</code> descreve a interface (componentes, hooks, JSX). Quem
          leva isso para o navegador é o <code>react-dom</code>, o{" "}
          <em>renderizador</em> para a web. Ele cria e atualiza os elementos reais do DOM
          a partir do que os componentes retornam.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <CodeBlock arquivo="index.html" codigo={indexHtml} />
          <CodeBlock arquivo="src/main.tsx" codigo={mainTsx} />
        </div>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <code>createRoot</code> (de <code>react-dom/client</code>) cria a raiz do
            React dentro de um elemento HTML.
          </li>
          <li>
            <code>root.render()</code> desenha o componente <code>App</code> e tudo que
            está dentro dele.
          </li>
          <li>
            Quando o estado muda, o React compara a nova árvore com a anterior e o React
            DOM aplica só as diferenças no DOM real.
          </li>
          <li>
            Também existe <code>react-dom/server</code>, usado para gerar HTML no servidor
            (é o que frameworks como o Next.js usam por baixo).
          </li>
        </ul>
      </Section>

      <Section id="react-router" titulo="React Router">
        <p>
          Como o React não traz roteamento, numa SPA com Vite usamos uma biblioteca para
          isso. A mais usada é o React Router: ela troca o componente exibido conforme a
          URL, sem recarregar a página.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <Card titulo="Versão" destaque="npm · dez/2026">
            Versão atual: 8.x (8.5.5). A v7
            (nov/2024) juntou o Remix ao React Router. Desde então o pacote principal é{" "}
            <code>react-router</code>; o <code>react-router-dom</code> ficou na 7.x.
          </Card>
          <Card titulo="Fabricante" destaque="Quem mantém">
            Criado por Michael Jackson e Ryan Florence, os criadores do Remix. É mantido
            pela equipe do Remix (empresa comprada pela Shopify em 2022), em código
            aberto, no repositório <code>remix-run/react-router</code>.
          </Card>
          <Card titulo="Aplicação" destaque="Como é usado">
            Desde a v7 pode ser usado em três modos: declarativo{" "}
            (<code>&lt;Routes&gt;</code>), data (
            <code>createBrowserRouter</code> com loaders) e framework{" "}
            (com plugin do Vite, SSR e rotas por arquivo).
          </Card>
        </div>
        <CodeBlock arquivo="src/App.tsx (modo declarativo)" codigo={routerTsx} />
        <p>
          No exemplo, o <code>&lt;BrowserRouter&gt;</code> liga o roteador à URL do
          navegador. Dentro dele, <code>&lt;Routes&gt;</code> e <code>&lt;Route&gt;</code>{" "}
          definem qual componente aparece em cada caminho, e o <code>&lt;Link&gt;</code>{" "}
          navega sem recarregar a página.
        </p>
        <p>
          Também há hooks para usar dentro dos componentes. O <code>useParams()</code> lê
          parâmetros da URL, como o <code>:id</code> em <code>/usuarios/:id</code>. O{" "}
          <code>useNavigate()</code> muda de página pelo código, por exemplo depois de
          enviar um formulário.
        </p>
      </Section>

      <PageNav anterior={rotas[1]} proxima={rotas[3]} />
    </>
  );
}
