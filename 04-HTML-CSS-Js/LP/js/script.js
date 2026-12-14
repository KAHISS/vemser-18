// EducAI — barra de acessibilidade (tamanho da fonte, alto contraste, imagens P&B)
// Preferências salvas em localStorage na chave "educai:acessibilidade": { fonte, contraste, pb }
(function () {
  "use strict";

  var CHAVE = "educai:acessibilidade";
  var TAMANHOS = [87.5, 100, 112.5, 125, 137.5, 150]; // em % do tamanho padrão do navegador
  var html = document.documentElement;

  var btnMenos = document.getElementById("fonte-menos");
  var btnPadrao = document.getElementById("fonte-padrao");
  var btnMais = document.getElementById("fonte-mais");
  var btnContraste = document.getElementById("alto-contraste");
  var btnPB = document.getElementById("imagens-pb");
  var status = document.getElementById("acessibilidade-status");
  if (!btnMenos || !btnContraste || !btnPB) return;

  function ler() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE)) || {};
    } catch (erro) {
      return {};
    }
  }

  function salvar(prefs) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(prefs));
    } catch (erro) {
      /* armazenamento bloqueado: a opção vale só até recarregar */
    }
  }

  var prefs = ler();
  var indice = TAMANHOS.indexOf(prefs.fonte || 100);
  if (indice === -1) indice = 1;

  function anunciar(texto) {
    // limpa antes para o leitor de tela repetir mensagens iguais
    status.textContent = "";
    window.setTimeout(function () {
      status.textContent = texto;
    }, 50);
  }

  function aplicarFonte() {
    var tamanho = TAMANHOS[indice];
    html.style.fontSize = tamanho === 100 ? "" : tamanho + "%";
    // aria-disabled (e não disabled) para o foco do teclado não se perder no limite
    btnMenos.setAttribute("aria-disabled", indice === 0 ? "true" : "false");
    btnMais.setAttribute("aria-disabled", indice === TAMANHOS.length - 1 ? "true" : "false");
    btnPadrao.setAttribute("aria-disabled", tamanho === 100 ? "true" : "false");
    prefs.fonte = tamanho;
    salvar(prefs);
  }

  function alternar(botao, classe, chave, nome) {
    var ativo = !html.classList.contains(classe);
    html.classList.toggle(classe, ativo);
    botao.setAttribute("aria-pressed", ativo ? "true" : "false");
    prefs[chave] = ativo;
    salvar(prefs);
    anunciar(nome + (ativo ? " ativado." : " desativado."));
  }

  function limite(texto) {
    anunciar(texto);
  }

  btnMenos.addEventListener("click", function () {
    if (indice === 0) return limite("O texto já está no menor tamanho.");
    indice--;
    aplicarFonte();
    anunciar("Tamanho do texto: " + TAMANHOS[indice].toString().replace(".", ",") + "%.");
  });

  btnMais.addEventListener("click", function () {
    if (indice === TAMANHOS.length - 1) return limite("O texto já está no maior tamanho.");
    indice++;
    aplicarFonte();
    anunciar("Tamanho do texto: " + TAMANHOS[indice].toString().replace(".", ",") + "%.");
  });

  btnPadrao.addEventListener("click", function () {
    if (indice === 1) return limite("O texto já está no tamanho padrão.");
    indice = 1;
    aplicarFonte();
    anunciar("Tamanho do texto padrão.");
  });

  btnContraste.addEventListener("click", function () {
    alternar(btnContraste, "alto-contraste", "contraste", "Alto contraste");
  });

  btnPB.addEventListener("click", function () {
    alternar(btnPB, "imagens-pb", "pb", "Imagens em preto e branco");
  });

  // Sincroniza os botões com o que o script do <head> já aplicou
  btnContraste.setAttribute("aria-pressed", html.classList.contains("alto-contraste") ? "true" : "false");
  btnPB.setAttribute("aria-pressed", html.classList.contains("imagens-pb") ? "true" : "false");
  aplicarFonte();
})();

// EducAI — menu de seções (mobile) e destaque da seção visível
(function () {
  "use strict";

  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu");
  if (!toggle || !menu) return;

  var rotulo = toggle.querySelector(".sr-only");

  function definirMenu(aberto) {
    toggle.setAttribute("aria-expanded", aberto ? "true" : "false");
    rotulo.textContent = aberto ? "Fechar menu de seções" : "Abrir menu de seções";
    menu.classList.toggle("aberto", aberto);
  }

  toggle.addEventListener("click", function () {
    definirMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Fecha ao escolher uma seção
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) definirMenu(false);
  });

  // Fecha com Esc e devolve o foco ao botão
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      definirMenu(false);
      toggle.focus();
    }
  });

  // Fecha ao clicar fora do header
  document.addEventListener("click", function (event) {
    if (!event.target.closest(".site-header")) definirMenu(false);
  });

  // Destaca no menu a seção que está na tela
  if (!("IntersectionObserver" in window)) return;

  var links = {};
  Array.prototype.forEach.call(menu.querySelectorAll("a[href^='#']"), function (link) {
    links[link.getAttribute("href").slice(1)] = link;
  });

  var observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
      if (!entrada.isIntersecting) return;
      Object.keys(links).forEach(function (id) {
        links[id].removeAttribute("aria-current");
      });
      var ativo = links[entrada.target.id];
      if (ativo) ativo.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("main section[id]").forEach(function (secao) {
    observador.observe(secao);
  });
})();

// EducAI — formulário de conversão com validação acessível e localStorage
// Chaves usadas no localStorage:
//   educai:inscricoes -> lista de inscrições enviadas [{ nome, email, curso, data }]
//   educai:rascunho   -> o que foi digitado e ainda não enviado { nome, email, curso }
(function () {
  "use strict";

  var form = document.getElementById("form-inscricao");
  if (!form) return;

  var CHAVE_INSCRICOES = "educai:inscricoes";
  var CHAVE_RASCUNHO = "educai:rascunho";

  var status = document.getElementById("form-status");
  var contador = document.getElementById("form-contador");
  var botaoLimpar = document.getElementById("limpar-dados");
  var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  /* ---------- Acesso seguro ao localStorage ----------
     Em modo privado, com cota cheia ou com o armazenamento bloqueado,
     o localStorage pode lançar erro. A página continua funcionando. */
  var armazenamento = {
    ler: function (chave, padrao) {
      try {
        var valor = window.localStorage.getItem(chave);
        return valor ? JSON.parse(valor) : padrao;
      } catch (erro) {
        return padrao;
      }
    },
    salvar: function (chave, valor) {
      try {
        window.localStorage.setItem(chave, JSON.stringify(valor));
        return true;
      } catch (erro) {
        return false;
      }
    },
    remover: function (chave) {
      try {
        window.localStorage.removeItem(chave);
      } catch (erro) {
        /* ignora */
      }
    }
  };

  /* ---------- Validação ---------- */
  var regras = {
    nome: function (valor) {
      return valor.trim().length < 3 ? "Informe seu nome completo (pelo menos 3 letras)." : "";
    },
    email: function (valor) {
      if (!valor.trim()) return "Informe seu e-mail.";
      return regexEmail.test(valor.trim()) ? "" : "Digite um e-mail válido, como nome@exemplo.com.";
    },
    curso: function (valor) {
      return valor ? "" : "Selecione o curso desejado.";
    }
  };

  var nomes = Object.keys(regras);

  function validar(nome) {
    var campo = form.elements[nome];
    var mensagem = regras[nome](campo.value);
    document.getElementById("erro-" + nome).textContent = mensagem;
    campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
    return !mensagem;
  }

  function valoresDoForm() {
    return {
      nome: form.elements.nome.value.trim(),
      email: form.elements.email.value.trim().toLowerCase(),
      curso: form.elements.curso.value
    };
  }

  /* ---------- Rascunho ---------- */
  function salvarRascunho() {
    var dados = {
      nome: form.elements.nome.value,
      email: form.elements.email.value,
      curso: form.elements.curso.value
    };
    if (dados.nome || dados.email || dados.curso) {
      armazenamento.salvar(CHAVE_RASCUNHO, dados);
    } else {
      armazenamento.remover(CHAVE_RASCUNHO);
    }
    atualizarPainel();
  }

  function restaurarRascunho() {
    var rascunho = armazenamento.ler(CHAVE_RASCUNHO, null);
    if (!rascunho) return;
    nomes.forEach(function (nome) {
      if (typeof rascunho[nome] === "string") form.elements[nome].value = rascunho[nome];
    });
    // Se o curso salvo não existe mais no select, o valor fica vazio sozinho
  }

  /* ---------- Contador e botão de apagar ---------- */
  function atualizarPainel() {
    var total = armazenamento.ler(CHAVE_INSCRICOES, []).length;
    var temRascunho = !!armazenamento.ler(CHAVE_RASCUNHO, null);

    if (total > 0) {
      contador.textContent = total === 1
        ? "1 inscrição salva neste navegador."
        : total + " inscrições salvas neste navegador.";
      contador.hidden = false;
    } else {
      contador.textContent = "";
      contador.hidden = true;
    }
    botaoLimpar.hidden = !(total > 0 || temRascunho);
  }

  /* ---------- Eventos dos campos ---------- */
  nomes.forEach(function (nome) {
    var campo = form.elements[nome];
    var evento = campo.tagName === "SELECT" ? "change" : "input";

    campo.addEventListener("blur", function () {
      if (campo.value) validar(nome);
    });

    campo.addEventListener(evento, function () {
      if (campo.getAttribute("aria-invalid") === "true") validar(nome);
      salvarRascunho();
    });
  });

  /* ---------- Envio ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "";

    var primeiroInvalido = null;
    nomes.forEach(function (nome) {
      if (!validar(nome) && !primeiroInvalido) primeiroInvalido = form.elements[nome];
    });

    if (primeiroInvalido) {
      primeiroInvalido.focus();
      return;
    }

    var dados = valoresDoForm();
    dados.data = new Date().toISOString();

    // Se o e-mail já existe, atualiza a inscrição em vez de duplicar
    var inscricoes = armazenamento.ler(CHAVE_INSCRICOES, []);
    var indice = -1;
    inscricoes.forEach(function (item, i) {
      if (item.email === dados.email) indice = i;
    });
    var jaInscrito = indice !== -1;
    if (jaInscrito) {
      inscricoes[indice] = dados;
    } else {
      inscricoes.push(dados);
    }

    var salvou = armazenamento.salvar(CHAVE_INSCRICOES, inscricoes);
    armazenamento.remover(CHAVE_RASCUNHO);

    var primeiroNome = dados.nome.split(/\s+/)[0];
    var mensagem = jaInscrito
      ? "Bem-vindo de volta, " + primeiroNome + "! Atualizamos sua inscrição para " + dados.curso + "."
      : "Tudo certo, " + primeiroNome + "! Seu plano de estudos para " + dados.curso +
        " está sendo preparado. Confira seu e-mail.";
    if (!salvou) mensagem += " (Não foi possível salvar neste navegador.)";
    status.textContent = mensagem;

    form.reset();
    nomes.forEach(function (nome) {
      form.elements[nome].removeAttribute("aria-invalid");
    });
    atualizarPainel();
  });

  /* ---------- Apagar dados salvos ---------- */
  botaoLimpar.addEventListener("click", function () {
    armazenamento.remover(CHAVE_INSCRICOES);
    armazenamento.remover(CHAVE_RASCUNHO);
    form.reset();
    nomes.forEach(function (nome) {
      form.elements[nome].removeAttribute("aria-invalid");
      document.getElementById("erro-" + nome).textContent = "";
    });
    status.textContent = "Os dados salvos neste navegador foram apagados.";
    atualizarPainel();
    form.elements.nome.focus();
  });

  /* ---------- Início ---------- */
  restaurarRascunho();
  atualizarPainel();
})();
