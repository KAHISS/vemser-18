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
    └── banner-educai-600/900/1223.webp  # banner do hero (responsivo via srcset)
```

## Seções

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
- Banner em WebP com `srcset`/`sizes` (o celular baixa a versão de 600px, cerca de 26 KB)
- Todas as imagens com `width`/`height` (CLS = 0)
- Banner com `fetchpriority="high"` (LCP de 1,3 s no mobile)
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
