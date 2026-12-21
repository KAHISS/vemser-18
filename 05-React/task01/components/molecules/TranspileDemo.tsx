"use client";

import { useState } from "react";
import Button from "@/components/atoms/Button";
import CodeBlock from "@/components/atoms/CodeBlock";

type TranspileDemoProps = {
  ts: string;
  js: string;
};

// Client Component: usa useState e onClick, então precisa rodar no navegador.
export default function TranspileDemo({ ts, js }: TranspileDemoProps) {
  const [mostrarJs, setMostrarJs] = useState(false);

  return (
    <div className="space-y-3">
      <div className="flex gap-2" role="group" aria-label="Escolher linguagem">
        <Button ativo={!mostrarJs} onClick={() => setMostrarJs(false)}>
          Entrada (.ts)
        </Button>
        <Button ativo={mostrarJs} onClick={() => setMostrarJs(true)}>
          Saída (.js)
        </Button>
      </div>
      {mostrarJs ? (
        <CodeBlock arquivo="usuario.js" codigo={js} />
      ) : (
        <CodeBlock arquivo="usuario.ts" codigo={ts} />
      )}
    </div>
  );
}
