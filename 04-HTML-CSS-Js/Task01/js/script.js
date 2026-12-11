const RAIZ = document.documentElement;
const botaoAumentarFonte = document.getElementById("aumentar-fonte");
const botaoDiminuirFonte = document.getElementById("diminuir-fonte");

let tamanhoFontePercentual = 100;
const MIN_FONTE = 80;
const MAX_FONTE = 140;
const PASSO_FONTE = 10;

botaoAumentarFonte?.addEventListener("click", function () {
  if (tamanhoFontePercentual < MAX_FONTE) {
    tamanhoFontePercentual += PASSO_FONTE;
  }
  RAIZ.style.fontSize = tamanhoFontePercentual + "%";
});

botaoDiminuirFonte?.addEventListener("click", function () {
  if (tamanhoFontePercentual > MIN_FONTE) {
    tamanhoFontePercentual -= PASSO_FONTE;
  }
  RAIZ.style.fontSize = tamanhoFontePercentual + "%";
});

const botaoVisual = document.getElementById("alternar-visual");

botaoVisual.addEventListener("click", function () {
  const ativado = botaoVisual.getAttribute("aria-pressed") === "true";

  botaoVisual.setAttribute("aria-pressed", !ativado);
  document.body.classList.toggle("alto-contraste", !ativado);
});

const btnFiltroImagem = document.getElementById("btn-filtro-imagem");
const imagemBanner = document.querySelector(".hero-art");
const filtrosImagem = [
  "none",
  "grayscale(100%)",
  "contrast(1.25) saturate(1.2)",
];
const nomesFiltros = ["Original", "Preto e branco", "Contraste"];
let indiceFiltro = 0;

btnFiltroImagem?.addEventListener("click", () => {
  if (!imagemBanner) return;

  indiceFiltro = (indiceFiltro + 1) % filtrosImagem.length;
  imagemBanner.style.filter = filtrosImagem[indiceFiltro];
  btnFiltroImagem.textContent = "Filtro da imagem: " + nomesFiltros[indiceFiltro];
  btnFiltroImagem.setAttribute("aria-pressed", String(indiceFiltro !== 0));
});