import CodeBlock from "@/components/atoms/CodeBlock";
import Card from "@/components/molecules/Card";
import PageHeader from "@/components/molecules/PageHeader";
import Section from "@/components/molecules/Section";
import { rotas } from "@/lib/rotas";

const destaques: Record<string, string> = {
  "/typescript": "Tema 1",
  "/react-vite": "Tema 2",
  "/nextjs": "Tema 3",
  "/atomic-design": "Organização",
};

const cssTradicional = `
/* card.css */
.card {
  padding: 1.25rem;
  background: white;
  border-radius: 0.75rem;
}

/* no componente */
<div className="card">Olá</div>
`;

const cssTailwind = `
<div className="rounded-xl bg-white p-5">
  Olá
</div>
`;

const globalsCss = `
@import "tailwindcss";

@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
`;

export default function Home() {
  const temas = rotas.filter((rota) => rota.href !== "/");

  return (
    <>
      <PageHeader
        titulo="Do TypeScript ao Next.js"
        descricao="Um mini site para entender o caminho do código: do TypeScript que escrevemos até o JavaScript que o navegador executa, passando pelo React puro com Vite e pelo framework Next.js."
      />

      <Section titulo="Temas">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {temas.map((rota) => (
            <Card
              key={rota.href}
              href={rota.href}
              titulo={rota.titulo}
              destaque={destaques[rota.href]}
            >
              {rota.resumo}
            </Card>
          ))}
        </div>
      </Section>

      <Section id="tailwind" titulo="Tailwind CSS">
        <p>
          O Tailwind é um framework CSS <strong className="text-blue-950">utility-first</strong>,
          criado por Adam Wathan e mantido pela Tailwind Labs. Em vez de inventar nomes de
          classes e escrever o CSS em outro arquivo, combinamos classes prontas e pequenas
          direto no JSX, e cada uma faz uma coisa só.
        </p>
        <div className="grid gap-4 lg:grid-cols-2">
          <CodeBlock arquivo="CSS tradicional" codigo={cssTradicional} />
          <CodeBlock arquivo="Com Tailwind" codigo={cssTailwind} />
        </div>
        <p>
          Os nomes seguem um padrão. Em <code>p-5</code>, o <code>p</code> é de padding e
          cada unidade vale 0.25rem, então o espaçamento é de 1.25rem. Em{" "}
          <code>bg-blue-50</code>, o número é o tom da cor: 50 é o mais claro e 950 o mais
          escuro.
        </p>
        <p>
          Prefixos dizem quando a classe vale. <code>hover:bg-blue-700</code> só age com o
          mouse em cima, e <code>sm:grid-cols-2</code> cria duas colunas em telas a partir
          de 40rem (640px). Sem prefixo, a classe vale para todos os tamanhos de tela.
        </p>
        <p>
          No build, o Tailwind procura nomes de classes nos arquivos do projeto e gera só o
          CSS das que encontrou. Por isso os nomes precisam estar inteiros no código: algo
          como <code>{"`bg-${cor}-500`"}</code> não funciona.
        </p>
        <CodeBlock arquivo="app/globals.css" codigo={globalsCss} />
        <p>
          Na versão 4, a configuração fica no próprio CSS: o <code>@import</code> carrega o
          Tailwind e o <code>@theme</code> define fontes, cores e outros valores do projeto.
          O arquivo <code>tailwind.config.js</code>, comum na versão 3, deixou de ser
          necessário.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card titulo="Vantagens" destaque="Por que usar">
            Estilo e componente ficam no mesmo lugar, o visual segue uma escala padrão e o
            CSS final contém só o que foi usado.
          </Card>
          <Card titulo="Cuidados" destaque="Pontos de atenção">
            O <code>className</code> pode ficar longo e é preciso aprender os nomes. Criar
            componentes, como o <code>Card</code>, evita repetir as mesmas classes.
          </Card>
        </div>
      </Section>
    </>
  );
}
