export const TAMANHOS_FONTE = [90, 100, 110, 125, 150, 175, 200];
export const FONTE_PADRAO = 100;

export const CHAVE_FONTE = "acessibilidade:fonte";
export const CHAVE_CONTRASTE = "acessibilidade:contraste";

// Autocontida (só usa os parâmetros) porque também é enviada como texto ao <head>.
// Sem escolha salva, o contraste segue a preferência do sistema operacional.
function aplicar(
  chaveFonte: string,
  chaveContraste: string,
  tamanhos: number[],
  padrao: number,
) {
  const html = document.documentElement;
  let fonte = padrao;
  let contraste: string | null = null;
  try {
    fonte = Number(localStorage.getItem(chaveFonte));
    contraste = localStorage.getItem(chaveContraste);
  } catch {
    // Armazenamento bloqueado: usa os padrões.
  }
  if (!tamanhos.includes(fonte)) fonte = padrao;
  if (contraste !== "alto" && contraste !== "normal") {
    contraste = matchMedia("(prefers-contrast: more)").matches ? "alto" : "normal";
  }
  html.dataset.fonte = String(fonte);
  html.style.fontSize = `${fonte}%`;
  html.dataset.contraste = contraste;
}

export function aplicarPreferencias() {
  aplicar(CHAVE_FONTE, CHAVE_CONTRASTE, TAMANHOS_FONTE, FONTE_PADRAO);
}

// Roda no <head>, antes da primeira pintura, para a página não piscar.
export const scriptPreferencias = `(${aplicar.toString()})(${[
  CHAVE_FONTE,
  CHAVE_CONTRASTE,
  TAMANHOS_FONTE,
  FONTE_PADRAO,
]
  .map((valor) => JSON.stringify(valor))
  .join(",")})`;
