import type { Metadata } from "next";
import type { ReactNode } from "react";
import Badge from "@/components/atoms/Badge";
import Button from "@/components/atoms/Button";
import CodeBlock from "@/components/atoms/CodeBlock";
import Card from "@/components/molecules/Card";
import PageHeader from "@/components/molecules/PageHeader";
import PageNav from "@/components/molecules/PageNav";
import Section from "@/components/molecules/Section";
import { rotas } from "@/lib/rotas";

export const metadata: Metadata = {
  title: "Atomic Design",
};

const niveis = [
  {
    nome: "Átomos",
    cor: "bg-blue-600",
    descricao: "Menores peças da interface. Não podem ser divididas sem perder a função.",
    exemplos: "botão, input, label, ícone, etiqueta",
  },
  {
    nome: "Moléculas",
    cor: "bg-blue-700",
    descricao: "Grupos simples de átomos que funcionam juntos como uma unidade.",
    exemplos: "campo de busca (label + input + botão), card",
  },
  {
    nome: "Organismos",
    cor: "bg-blue-800",
    descricao: "Seções completas e relativamente independentes, feitas de moléculas e átomos.",
    exemplos: "cabeçalho, rodapé, lista de produtos",
  },
  {
    nome: "Templates",
    cor: "bg-blue-900",
    descricao: "Estrutura da página: onde cada organismo fica, ainda sem o conteúdo real.",
    exemplos: "layout com header, conteúdo e footer",
  },
  {
    nome: "Páginas",
    cor: "bg-blue-950",
    descricao: "O template preenchido com conteúdo real. É o que o usuário vê.",
    exemplos: "a página inicial, a página de um produto",
  },
];

const estrutura = `
components/
├── atoms/
│   ├── Badge.tsx
│   ├── Button.tsx
│   ├── CodeBlock.tsx
│   └── NavLink.tsx
├── molecules/
│   ├── Card.tsx            ← usa Badge
│   ├── PageHeader.tsx
│   ├── TranspileDemo.tsx   ← usa Button + CodeBlock
│   ├── ComparisonTable.tsx
│   ├── PageNav.tsx
│   └── Section.tsx
└── organisms/
    ├── AccessibilityBar.tsx ← usa Button
    ├── Header.tsx          ← usa NavLink
    └── Footer.tsx

app/
├── layout.tsx              ← template (Header + conteúdo + Footer)
└── */page.tsx              ← páginas
`;

const exemploComposicao = `
// atoms/Badge.tsx — átomo: só exibe um texto estilizado
export default function Badge({ children }: BadgeProps) {
  return <span className="text-xs font-semibold uppercase">{children}</span>;
}

// molecules/Card.tsx — molécula: junta o átomo Badge com título e texto
export default function Card({ titulo, destaque, children }: CardProps) {
  return (
    <div>
      {destaque && <Badge>{destaque}</Badge>}
      <h3>{titulo}</h3>
      <div>{children}</div>
    </div>
  );
}
`;

function Exemplo({ nivel, children }: { nivel: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-blue-300 p-5">
      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600">
        {nivel}
      </p>
      {children}
    </div>
  );
}

export default function AtomicDesignPage() {
  return (
    <>
      <PageHeader
        titulo="Atomic Design"
        descricao="Uma metodologia para criar interfaces a partir de peças pequenas que se combinam em peças maiores. É o padrão usado para organizar os componentes deste site."
      />

      <Section titulo="Origem">
        <p>
          O Atomic Design foi criado por Brad Frost,
          que o apresentou em 2013 e depois o detalhou no livro <em>Atomic Design</em>{" "}
          (2016). A ideia vem da química: toda matéria é formada por átomos, que se juntam
          em moléculas, que formam organismos mais complexos.
        </p>
        <p>
          Na interface é igual. Em vez de pensar em &quot;páginas&quot;, pensamos em um{" "}
          sistema de componentes que, combinados,
          montam qualquer página. Isso combina bem com o React, onde tudo já é componente.
        </p>
      </Section>

      <Section titulo="Os 5 níveis">
        <ol className="space-y-3">
          {niveis.map((nivel, i) => (
            <li
              key={nivel.nome}
              className="flex gap-4 rounded-lg border border-blue-200 bg-white p-4"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white ${nivel.cor}`}
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-semibold text-blue-950">{nivel.nome}</h3>
                <p className="text-sm text-slate-600">{nivel.descricao}</p>
                <p className="mt-1 text-sm text-slate-600">
                  <span className="text-slate-600">Exemplos:</span> {nivel.exemplos}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section titulo="Na prática, com os componentes deste site">
        <p>
          Os exemplos abaixo são os componentes reais do projeto, importados e
          renderizados aqui.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <Exemplo nivel="Átomos · Badge, Button">
            <div className="flex flex-wrap items-center gap-3">
              <Badge>Sou um Badge</Badge>
              <Button ativo>Botão ativo</Button>
              <Button>Botão inativo</Button>
            </div>
          </Exemplo>
          <Exemplo nivel="Molécula · Card (Badge + título + texto)">
            <Card titulo="Sou um Card" destaque="Molécula">
              Recebo título, destaque e conteúdo por props.
            </Card>
          </Exemplo>
          <Exemplo nivel="Átomo · CodeBlock">
            <CodeBlock arquivo="exemplo.ts" codigo={`const nivel: string = "átomo";`} />
          </Exemplo>
          <Exemplo nivel="Organismo · Header e Footer">
            <p className="text-sm text-slate-600">
              Estão no topo e no fim desta página. O <code>Header</code> monta a lista
              de átomos <code>NavLink</code> a partir das rotas recebidas por props.
            </p>
          </Exemplo>
        </div>
        <CodeBlock arquivo="composição: átomo → molécula" codigo={exemploComposicao} />
      </Section>

      <Section titulo="Estrutura de pastas do projeto">
        <p>
          Átomos, moléculas e organismos ficam em <code>components/</code>. Os dois últimos
          níveis já existem no App Router: o <code>layout.tsx</code> faz o papel de
          template, e cada <code>page.tsx</code> é uma página.
        </p>
        <CodeBlock arquivo="estrutura" codigo={estrutura} />
      </Section>

      <Section titulo="Hoje: mais conceito do que pastas">
        <p>
          Hoje em dia, o Atomic Design é mais usado como{" "}
          conceito do que como uma separação
          literal em pastas <code>atoms/</code>, <code>molecules/</code> e{" "}
          <code>organisms/</code>. O que fica é a forma de pensar: criar peças pequenas e
          reutilizáveis e combiná-las em peças maiores.
        </p>
        <p>
          Nas pastas, é comum organizar pelo uso. Os componentes genéricos, como botões e
          cards, ficam em <code>components/ui/</code>, e os que pertencem a uma
          funcionalidade ficam junto dela, como em <code>features/carrinho/</code>. Assim
          ninguém precisa decidir se algo é molécula ou organismo para saber onde salvar o
          arquivo.
        </p>
        <p>
          Este site usa as pastas literais por ser um projeto de estudo: elas deixam cada
          nível fácil de enxergar.
        </p>
      </Section>

      <Section titulo="Regras práticas">
        <p>
          A regra principal é que cada nível só usa os níveis abaixo dele. Um átomo tem
          apenas HTML e estilos, sem outros componentes do projeto. Uma molécula junta
          átomos, mas não usa organismos. Um organismo combina átomos e moléculas.
        </p>
        <p>
          O template posiciona os organismos sem ter o conteúdo fixo de uma página. A página
          usa o template e coloca nele os dados reais.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card titulo="Vantagens" destaque="Por que usar">
            Reaproveitamento, visual consistente, componentes fáceis de achar e de testar
            isoladamente, e uma base pronta para um design system.
          </Card>
          <Card titulo="Cuidados" destaque="Pontos de atenção">
            Nem sempre é óbvio se algo é molécula ou organismo. O importante é a equipe
            combinar um critério e manter. Em projetos pequenos, não precisa usar os 5
            níveis.
          </Card>
        </div>
      </Section>

      <PageNav anterior={rotas[3]} proxima={rotas[0]} />
    </>
  );
}
