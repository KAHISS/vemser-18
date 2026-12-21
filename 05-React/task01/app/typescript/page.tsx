import type { Metadata } from "next";
import Card from "@/components/molecules/Card";
import CodeBlock from "@/components/atoms/CodeBlock";
import PageHeader from "@/components/molecules/PageHeader";
import PageNav from "@/components/molecules/PageNav";
import Section from "@/components/molecules/Section";
import TranspileDemo from "@/components/molecules/TranspileDemo";
import { rotas } from "@/lib/rotas";

export const metadata: Metadata = {
  title: "Transpilação TS → JS",
};

const codigoTs = `
type Papel = "admin" | "aluno";

interface Usuario {
  nome: string;
  idade: number;
  papel: Papel;
}

enum Status {
  Ativo,
  Inativo,
}

function saudar(usuario: Usuario): string {
  return \`Olá, \${usuario.nome}!\`;
}

const kaique: Usuario = { nome: "Kaique", idade: 25, papel: "aluno" };
console.log(saudar(kaique), Status.Ativo);
`;

const codigoJs = `
// type e interface somem: só existem para o compilador
var Status;
(function (Status) {
    Status[Status["Ativo"] = 0] = "Ativo";
    Status[Status["Inativo"] = 1] = "Inativo";
})(Status || (Status = {}));

function saudar(usuario) {
    return \`Olá, \${usuario.nome}!\`;
}

const kaique = { nome: "Kaique", idade: 25, papel: "aluno" };
console.log(saudar(kaique), Status.Ativo);
`;

const tsconfig = `
{
  "compilerOptions": {
    "target": "ES2022",     // versão do JS gerado
    "module": "ESNext",     // formato dos imports/exports
    "outDir": "./dist",     // onde os .js são gravados
    "strict": true,         // checagem de tipos rigorosa
    "sourceMap": true       // liga o .js ao .ts no debug
  }
}
`;

export default function TypeScriptPage() {
  return (
    <>
      <PageHeader
        titulo="Transpilação do TypeScript para JavaScript"
        descricao="Navegadores e o Node.js executam JavaScript. O TypeScript é um superset do JavaScript com tipos, então precisa ser convertido (transpilado) antes de rodar."
      />

      <Section titulo="O que é transpilar?">
        <p>
          Transpilar é traduzir código de uma
          linguagem para outra de nível parecido. No caso do TypeScript, o processo tem
          duas partes independentes:
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card titulo="1. Checagem de tipos" destaque="Type check">
            O compilador analisa o código e aponta erros como passar um{" "}
            <code>number</code> onde se espera <code>string</code>. Nada disso vai para o
            JavaScript final.
          </Card>
          <Card titulo="2. Emissão do JavaScript" destaque="Emit">
            As anotações de tipo são removidas (<em>type erasure</em>) e a sintaxe é
            convertida para a versão de JavaScript definida em <code>target</code>.
          </Card>
        </div>
        <p>
          Um detalhe importante: por padrão, o <code>tsc</code> gera o JavaScript mesmo
          quando há erros de tipo. Para impedir isso, existe a opção{" "}
          <code>noEmitOnError</code>.
        </p>
      </Section>

      <Section titulo="Antes e depois">
        <p>
          Clique nos botões para comparar o arquivo TypeScript com o JavaScript que o{" "}
          <code>tsc</code> gera. Repare que <code>type</code> e <code>interface</code>{" "}
          desaparecem, enquanto o <code>enum</code> vira código de verdade, porque ele
          existe em tempo de execução.
        </p>
        <TranspileDemo ts={codigoTs} js={codigoJs} />
      </Section>

      <Section titulo="Configuração: tsconfig.json">
        <p>
          O comportamento do compilador fica no <code>tsconfig.json</code>. Rodando{" "}
          <code>npx tsc</code>, os arquivos são lidos de acordo com essa configuração.
        </p>
        <CodeBlock arquivo="tsconfig.json" codigo={tsconfig} />
      </Section>

      <Section titulo="Quem faz a transpilação na prática?">
        <p>
          Em projetos modernos, quem converte o código costuma ser uma ferramenta mais
          rápida que só remove os tipos, sem checá-los. A checagem fica para o editor ou
          para um <code>tsc --noEmit</code> separado.
        </p>
        <p>
          O <code>tsc</code> é o compilador oficial e o único desta lista que checa tipos.
          Na versão 7 ele foi reescrito em Go e ficou bem mais rápido.
        </p>
        <p>
          As outras ferramentas só convertem o código. O Next.js usa o{" "}
          SWC, escrito em Rust. O Vite usou o{" "}
          esbuild, escrito em Go, até a versão
          7, e na versão 8 passou para o{" "}
          Oxc e o{" "}
          Rolldown, escritos em Rust. Em projetos
          mais antigos é comum encontrar o Babel{" "}
          com o <code>@babel/preset-typescript</code>.
        </p>
        <p>
          Versões recentes do Node.js também executam arquivos <code>.ts</code> direto,
          apenas removendo os tipos.
        </p>
      </Section>

      <PageNav anterior={rotas[0]} proxima={rotas[2]} />
    </>
  );
}
