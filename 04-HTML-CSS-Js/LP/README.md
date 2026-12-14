# EducAI — Landing Page

Landing page de conversão (mobile-first) para a **EducAI — Plataforma de Cursos Pré-Vestibular com Inteligência Artificial**.

> Marca e dados fictícios, criados para o módulo de HTML, CSS e JS do Vem Ser DBC.

## Estrutura

```
LP/
├── index.html            # página única
├── favicon.ico           # favicon 16/32/48 px
├── css/style.css         # estilos mobile-first (breakpoints 48em e 64em)
├── js/script.js          # validação acessível + localStorage
└── img/
    ├── logo-educai.webp         # logo (header)
    ├── logo-educai-branca.webp  # logo com texto branco (footer escuro)
    ├── favicon.png / apple-touch-icon.png
    └── banner-educai-480/700/900/1223.webp  # banner do hero (responsivo via srcset)
```

## Seções

0. Barra de acessibilidade (topo): diminuir / padrão / aumentar fonte, alto contraste e imagens em preto e branco
1. Navbar: logo, menu de seções (Início, Benefícios, Resultados, Dúvidas) e CTA "Começar agora"
   - No celular o menu abre por um botão (hambúrguer) com `aria-expanded`; fecha com Esc, ao clicar fora ou ao escolher uma seção
   - A seção visível fica destacada no menu (`IntersectionObserver` + `aria-current`)
2. Hero: H1, subtítulo, CTA principal e banner da estudante usando a plataforma
3. Benefícios: Tutor com IA, Plano de estudos inteligente, Simulados e análise de desempenho
4. Prova social: indicadores e depoimentos **identificados como fictícios**
5. FAQ com `<details>`/`<summary>` (funciona sem JavaScript)
6. Formulário: nome, e-mail, curso desejado + CTA "Quero começar a estudar"
7. Footer com o slogan da marca

## Paleta

| Cor | Hex | Uso |
| --- | --- | --- |
| Roxo | `#632BDE` | principal |
| Laranja | `#FF914D` | botões e destaques |
| Roxo profundo | `#21123F` | títulos, footer e **texto dos botões laranja** |
| Lavanda | `#EDE5FF` | seções secundárias |
| Branco | `#FFFFFF` | fundo |

Texto branco sobre o laranja tem contraste de só 2,2:1 (reprova na WCAG). Por isso os botões usam texto roxo profundo (7,7:1).

## localStorage

O formulário não envia nada para servidor; os dados ficam no navegador.

| Chave | Conteúdo |
| --- | --- |
| `educai:inscricoes` | lista de inscrições enviadas `[{ nome, email, curso, data }]` |
| `educai:rascunho` | o que foi digitado e ainda não enviado (volta se a página recarregar) |

- Inscrição com e-mail já existente **atualiza** o registro em vez de duplicar.
- Um contador mostra quantas inscrições estão salvas, e o botão **"Apagar dados salvos neste navegador"** limpa as duas chaves.
- Todo acesso ao `localStorage` fica dentro de `try/catch`: se o navegador bloquear o armazenamento (modo privado, cota cheia), a página continua funcionando.
- Para conferir: F12 → **Application** → **Local Storage** → `http://localhost...`

## HTML semântico

| Elemento | Onde |
| --- | --- |
| `<header>` / `<nav>` / `<main>` / `<footer>` | estrutura da página (landmarks) |
| `<section aria-labelledby>` | cada seção, ligada ao seu título |
| `<header>` dentro da seção | abertura de cada seção (etiqueta + título + texto) e o texto do hero |
| `<figure>` | banner do hero |
| `<ul>` / `<li>` | menu, benefícios, exames, depoimentos, lista de vantagens |
| `<dl>` / `<dt>` / `<dd>` | indicadores (rótulo + número) |
| `<figure>` + `<blockquote>` + `<figcaption>` | depoimentos |
| `<details>` / `<summary>` | FAQ (abre e fecha sem JavaScript) |
| `<form>` + `<label>` | formulário |
| `<time>` / `<small>` | anos dos depoimentos e copyright |

Títulos em ordem (H1 → H2 → H3); onde não há título visível, há um `<h3 class="sr-only">` para leitores de tela.
As `div`s que restaram são só de layout (`.container`, grades), que é o uso recomendado.

## Barra de acessibilidade

| Botão | O que faz |
| --- | --- |
| **A− / A / A+** | muda o tamanho do texto de 87,5% a 150% (toda a página usa `rem`, então tudo acompanha) |
| **Alto contraste** | fundo preto, texto branco e destaques em amarelo (contraste de até 21:1); logo e banner trocam para versões próprias do modo (`logo-educai-contraste.webp` e `banner-educai-contraste-*.webp`), baixadas só quando o modo é ativado |
| **Imagens em preto e branco** | aplica `filter: grayscale(1)` nas imagens do conteúdo |

- As escolhas ficam salvas em `localStorage` (chave `educai:acessibilidade`) e são aplicadas por um script no `<head>` **antes** de a página aparecer, sem "piscar".
- Sem escolha salva, o alto contraste segue a preferência do sistema (`prefers-contrast: more`).
- Botões de alternância usam `aria-pressed`; nos limites da fonte, `aria-disabled` mantém o foco do teclado no botão.
- Cada mudança é anunciada para leitores de tela por uma região `role="status"`.
- Com a fonte em 150% no celular, a página não gera rolagem horizontal (grades com `auto-fit`).

## Como rodar

Abra o `index.html` no navegador ou use a extensão **Live Server** do VS Code. Pelo terminal:

```bash
npx serve .
```

## Como testar

| Ferramenta | Como usar |
| --- | --- |
| **Lighthouse** | Chrome → aba anônima → F12 → aba *Lighthouse* → Mobile e Desktop → *Analyze page load* |
| **PageSpeed Insights** | Exige URL pública: publique no **GitHub Pages** (Settings → Pages) e cole a URL em https://pagespeed.web.dev |
| **WAVE** | Extensão WAVE no Chrome (funciona com localhost) ou a URL pública em https://wave.webaim.org |

Resultado do Lighthouse local: **100 / 100 / 100 / 100** (Desempenho, Acessibilidade, Boas práticas e SEO) no mobile e no desktop.

## O que foi feito para cada ferramenta

**Desempenho**
- Sem fontes externas: usa a fonte do sistema (`system-ui`), então nada bloqueia o carregamento por causa da fonte
- Banner em WebP com `srcset`/`sizes` em 4 tamanhos (o celular baixa a versão de 700px, cerca de 25 KB)
- Todas as imagens com `width`/`height` (CLS = 0)
- Banner com `fetchpriority="high"`
- Header com fundo sólido, sem `backdrop-filter` (desfoque pesa em computadores mais simples)
- JS com `defer` e sem bibliotecas

**Acessibilidade (Lighthouse + WAVE)**
- `lang="pt-BR"`, link "Pular para o conteúdo", landmarks (`header`, `main`, `footer`)
- Ordem de títulos sem saltos (H1 → H2 → H3)
- Contraste AA em todos os textos; foco visível em todos os elementos interativos
- Áreas de toque com pelo menos 44px
- Formulário com `label`, `autocomplete`, mensagens de erro ligadas via `aria-describedby`, `aria-invalid` e status em `role="status"`
- Ícones decorativos com `aria-hidden="true"`; banner e logo com `alt` descritivo
- Respeita `prefers-reduced-motion`

**SEO e Boas práticas**
- `title`, `meta description`, `theme-color`, Open Graph e favicon
- Textos de link descritivos e nenhum erro no console
