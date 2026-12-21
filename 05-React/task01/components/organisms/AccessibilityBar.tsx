"use client";

import { useEffect, useLayoutEffect, useRef, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";
import Button from "@/components/atoms/Button";
import {
  CHAVE_CONTRASTE,
  CHAVE_FONTE,
  FONTE_PADRAO,
  TAMANHOS_FONTE,
  aplicarPreferencias,
} from "@/lib/acessibilidade";

// O <html> guarda o estado atual: o script do layout o define antes da hidratação
// e a barra só lê e altera os atributos.
function observar(aoMudar: () => void) {
  const observador = new MutationObserver(aoMudar);
  observador.observe(document.documentElement, {
    attributeFilter: ["data-fonte", "data-contraste"],
  });
  return () => observador.disconnect();
}

const lerFonte = () => Number(document.documentElement.dataset.fonte) || FONTE_PADRAO;
const lerContraste = () => document.documentElement.dataset.contraste === "alto";

function salvar(chave: string, valor: string) {
  try {
    localStorage.setItem(chave, valor);
  } catch {
    // Armazenamento bloqueado: a escolha vale só até recarregar a página.
  }
}

function mudarFonte(tamanho: number) {
  const html = document.documentElement;
  html.style.fontSize = `${tamanho}%`;
  html.dataset.fonte = String(tamanho);
  salvar(CHAVE_FONTE, String(tamanho));
}

function mudarContraste(alto: boolean) {
  const valor = alto ? "alto" : "normal";
  document.documentElement.dataset.contraste = valor;
  salvar(CHAVE_CONTRASTE, valor);
}

// Move o foco sem gravar #conteudo na URL. Com o hash, recarregar a página
// levaria o leitor de tela direto ao conteúdo, pulando a barra e o menu.
function irParaConteudo(evento: MouseEvent<HTMLAnchorElement>) {
  const conteudo = document.getElementById("conteudo");
  if (!conteudo) return;
  evento.preventDefault();
  conteudo.focus({ preventScroll: true });
  conteudo.scrollIntoView();
}

function foiRecarregada() {
  const [navegacao] = performance.getEntriesByType("navigation");
  return (navegacao as PerformanceNavigationTiming | undefined)?.type === "reload";
}

export default function AccessibilityBar() {
  const fonte = useSyncExternalStore(observar, lerFonte, () => FONTE_PADRAO);
  const altoContraste = useSyncExternalStore(observar, lerContraste, () => false);

  // Em desenvolvimento, o Strict Mode limpa os atributos do <html>; reaplica aqui.
  useLayoutEffect(aplicarPreferencias, []);

  // Ao recarregar, a leitura recomeça pelo link de pular. O preventScroll mantém
  // a posição da rolagem para quem não usa leitor de tela.
  const linkPular = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (!foiRecarregada()) return;
    if (location.hash === "#conteudo") {
      history.replaceState(null, "", location.pathname + location.search);
    }
    const focado = document.activeElement;
    if (!focado || focado === document.body || focado.id === "conteudo") {
      linkPular.current?.focus({ preventScroll: true });
    }
  }, []);

  const indice = TAMANHOS_FONTE.indexOf(fonte);
  const menor = TAMANHOS_FONTE[indice - 1];
  const maior = TAMANHOS_FONTE[indice + 1];

  return (
    <section
      aria-label="Barra de acessibilidade"
      className="border-b border-blue-200 bg-blue-50"
    >
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2">
        <a
          ref={linkPular}
          href="#conteudo"
          onClick={irParaConteudo}
          className="py-2 text-sm font-medium text-blue-800 underline underline-offset-4"
        >
          Ir para o conteúdo
        </a>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Tamanho da fonte" className="flex flex-wrap items-center gap-2">
            <Button
              rotulo="A−, diminuir fonte"
              desabilitado={!menor}
              onClick={() => mudarFonte(menor)}
            >
              A−
            </Button>
            <span role="status" className="min-w-12 text-center text-sm text-slate-700">
              <span className="sr-only">Tamanho da fonte: </span>
              {fonte}%
            </span>
            <Button
              rotulo="A+, aumentar fonte"
              desabilitado={!maior}
              onClick={() => mudarFonte(maior)}
            >
              A+
            </Button>
            <Button
              rotulo="Restaurar tamanho da fonte"
              desabilitado={fonte === FONTE_PADRAO}
              onClick={() => mudarFonte(FONTE_PADRAO)}
            >
              Restaurar
            </Button>
          </div>
          <Button ativo={altoContraste} onClick={() => mudarContraste(!altoContraste)}>
            Alto contraste
          </Button>
        </div>
      </div>
    </section>
  );
}
