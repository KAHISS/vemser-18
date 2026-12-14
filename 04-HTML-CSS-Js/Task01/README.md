# VivaLume Saúde

Site institucional de uma marca fictícia de saúde, feito com HTML, CSS e JavaScript puros. Este README documenta as **decisões de acessibilidade** e a **escolha da paleta de cores**.

## Páginas

| Página | Arquivo |
| --- | --- |
| Início | [index.html](index.html) |
| Planos | [pages/planos.html](pages/planos.html) |
| Contato | [pages/contato.html](pages/contato.html) |

Para rodar, abra o `index.html` no navegador. Não há build nem dependências. A fonte vem do Google Fonts.

---

## Acessibilidade

### Barra de acessibilidade (todas as páginas)

Uma barra no topo oferece três controles, implementados em [js/script.js](js/script.js):

- **A+ / A-**: aumenta ou diminui o texto de 80% a 140%, em passos de 10%. Isso altera o `font-size` do `<html>`. Como o CSS usa `rem` e `clamp()`, o layout inteiro acompanha a mudança.
- **Alto contraste**: ativa a classe `alto-contraste` no `<body>`, que troca as variáveis de cor (veja a seção de cores). O botão usa `aria-pressed`, então leitores de tela anunciam se está ligado ou desligado.
- **Filtro da imagem** (só na home): alterna o banner entre original, preto e branco e contraste aumentado. Também usa `aria-pressed`, e o texto do botão mostra o filtro atual.

### Tipografia

- Fonte **Atkinson Hyperlegible**, criada pelo Braille Institute para melhorar a leitura de pessoas com baixa visão. Seus caracteres são mais fáceis de distinguir entre si (como `I`, `l` e `1`).
- `line-height: 1.6` no corpo do texto.
- Tamanhos em `rem` e `clamp()`, nunca em `px` fixo para texto. Assim o texto respeita a configuração do navegador e o botão A+/A-.

### Navegação por teclado

- **Link "Pular para o conteúdo principal"** (`skip-link`): é o primeiro elemento focável e leva direto ao `<main id="conteudo">`. Ele só aparece quando recebe foco.
- **Foco visível** com `:focus-visible`: contorno de 3px, com `outline-offset`, em links, botões e campos de formulário.
- Alvos de toque e clique com altura mínima de 40 a 48px (`min-height`). A barra de acessibilidade usa 2,5rem.

### HTML semântico

- `lang="pt-BR"` em todas as páginas, para que leitores de tela usem a pronúncia correta.
- Estrutura com `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` e `<address>`.
- Hierarquia de títulos (`h1` > `h2` > `h3`). As seções são ligadas ao título com `aria-labelledby`.
- Cada `<nav>` tem `aria-label="Navegação principal"`, e a barra de acessibilidade é um `role="group"` rotulado.

### Imagens e ícones

- O banner tem `alt` descritivo ("Um homem, uma menina e uma mulher sorrindo juntas em um parque.").
- O logo e os ícones SVG são decorativos e ficam fora da árvore de acessibilidade: `alt=""` ou `aria-hidden="true"`. O nome da marca já está no texto ao lado.
- Os ✓ dos planos têm `aria-hidden`, porque o item da lista já transmite a informação.
- O logo tem `width` e `height` definidos, o que evita deslocamento de layout.

### Formulário de contato

- Todo campo tem `<label for>` associado.
- Os campos obrigatórios usam `required` e `aria-required="true"`. O asterisco é `aria-hidden`, para o leitor de tela não ler "asterisco". A obrigatoriedade é anunciada pelo atributo.
- O campo opcional diz isso no próprio rótulo: "Telefone (opcional)".
- Cada campo tem um texto de ajuda ligado por `aria-describedby`.
- `autocomplete` (`name`, `email`, `tel`) ajuda quem tem dificuldade de digitação e os gerenciadores de senha.
- `type="email"` e `type="tel"` abrem o teclado adequado no celular.
- Há uma região `role="status" aria-live="polite"` para anunciar o resultado do envio sem tirar o foco do usuário.

### Responsividade

- `<meta name="viewport">` configurado, sem bloquear o zoom.
- Media queries em 900px, 700px, 600px e 420px.

---

## Escolha das cores

A paleta usa verde, bege e coral, definidos como variáveis CSS no `:root` de [css/style.css](css/style.css).

| Variável | Cor | Papel | Por que |
| --- | --- | --- | --- |
| `--ink` | `#173c36` | Texto principal | Verde muito escuro. Fica mais suave que o preto puro e mantém contraste alto. |
| `--muted` | `#526b65` | Texto secundário | Cinza esverdeado, para hierarquia sem perder legibilidade. |
| `--green` | `#176b58` | Cor da marca, botões | Verde ligado a natureza, calma, equilíbrio e bem-estar. |
| `--green-dark` | `#10513f` | Hover e fundos fortes | Versão mais escura do verde da marca. |
| `--mint` | `#e8f4ec` | Fundos de seções e cards | Verde claro que separa blocos sem usar bordas pesadas. |
| `--cream` | `#fbf8ef` | Fundo da página | Bege quente, associado a acolhimento e conforto. É menos cansativo que branco puro. |
| `--coral` | `#e8795b` | Destaques e foco | Energia e vitalidade. Contrasta com os verdes e chama a atenção para o que importa. |
| `--line` | `#dce8df` | Divisores | Verde bem claro, discreto. |

**Ideia geral:** o setor de saúde pede confiança e calma, então o verde domina. O bege deixa o site acolhedor em vez de clínico. O coral entra em pouca quantidade, para trazer energia e guiar o olhar.

### Contraste (WCAG)

Razões calculadas com a fórmula de luminância relativa da WCAG 2.x:

| Combinação | Razão | Critério AA (texto normal ≥ 4,5:1) |
| --- | --- | --- |
| `ink` sobre `cream` | 11,39:1 | Passa (também AAA) |
| `ink` sobre `white` | 12,10:1 | Passa (também AAA) |
| `muted` sobre `cream` | 5,42:1 | Passa |
| `muted` sobre `mint` | 5,09:1 | Passa |
| `green` sobre `cream` | 6,03:1 | Passa |
| Branco sobre `green` | 6,40:1 | Passa |
| Branco sobre `green-dark` | 9,25:1 | Passa (também AAA) |

Por isso o texto usa tons escuros de verde e os botões usam texto branco sobre verde, nunca sobre coral.

**Ponto de atenção:** o coral `#e8795b` tem contraste de apenas **2,70:1 sobre `cream`** e **2,87:1 sobre branco**. Isso não atinge o mínimo de 3:1 que a WCAG pede para componentes de interface, como o contorno de foco. Por isso ele **não é usado em texto**. Ele aparece em detalhes decorativos (o traço antes dos textos "eyebrow" e a borda lateral da citação). O contorno de foco usa coral e, no modo padrão, está abaixo do ideal. Uma melhoria futura é escurecer o coral do foco ou usar um segundo anel escuro.

### Modo de alto contraste

Ativado pelo botão da barra de acessibilidade. Como as cores são variáveis, a troca é só redefinir os valores em `body.alto-contraste`:

| Variável | Padrão | Alto contraste |
| --- | --- | --- |
| `--ink` | `#173c36` | `#000` |
| `--muted` | `#526b65` | `#1c1c1c` |
| `--green` | `#176b58` | `#00503d` |
| `--green-dark` | `#10513f` | `#00382c` |
| `--mint` e `--cream` | tons suaves | `#fff` |
| `--coral` | `#e8795b` | `#9e2500` |
| `--line` | `#dce8df` | `#000` |

- Texto preto sobre branco: **21:1**.
- O coral vira um vermelho escuro (`#9e2500`), com **7,72:1** sobre branco. Fica acima do AAA, e o contorno de foco passa a ser bem visível.
- Verde `#00503d` sobre branco: **9,48:1**.
- Os fundos viram branco puro e as linhas viram preto, o que separa os blocos com clareza.
- A seção final ("closing") vira preta com texto branco, e os campos do formulário ganham borda preta.

### A cor nunca é o único meio de informação

Estados e significados também usam texto, forma ou posição:

- Os botões de alternância mostram o estado por `aria-pressed` e pelo texto, não só pela cor.
- Os itens dos planos têm ✓ junto do texto.
- Campos obrigatórios têm asterisco e `required`, além do texto de ajuda.

---

## Possíveis melhorias

- Escurecer o coral do contorno de foco no modo padrão, para chegar a 3:1 ou mais.
- Respeitar `prefers-reduced-motion` e `prefers-contrast`. Hoje o `scroll-behavior: smooth` e as transições não consideram essas preferências do sistema.
- Guardar a preferência de fonte e de contraste (por exemplo, em `localStorage`), para que ela persista entre páginas. Hoje ela se perde ao navegar.
- Validar e dar retorno de erro no formulário por script, usando a região `aria-live` que já existe.
