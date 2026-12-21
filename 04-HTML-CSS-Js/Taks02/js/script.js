const API_URL = 'https://pokeapi.co/api/v2/pokemon';
const PRECO_POR_PONTO = 1; // R$ 1,00 por ponto de atributo
const WHATSAPP_LOJA = '5577999075573'; // Código do país + DDD + número

const TIPOS = {
    normal: 'Normal',
    fire: 'Fogo',
    water: 'Água',
    electric: 'Elétrico',
    grass: 'Planta',
    ice: 'Gelo',
    fighting: 'Lutador',
    poison: 'Venenoso',
    ground: 'Terrestre',
    flying: 'Voador',
    psychic: 'Psíquico',
    bug: 'Inseto',
    rock: 'Pedra',
    ghost: 'Fantasma',
    dragon: 'Dragão',
    dark: 'Sombrio',
    steel: 'Aço',
    fairy: 'Fada'
};

const ATRIBUTOS = {
    hp: 'Vida',
    attack: 'Ataque',
    defense: 'Defesa',
    'special-attack': 'Ataque especial',
    'special-defense': 'Defesa especial',
    speed: 'Velocidade'
};

const formBusca = document.getElementById('form-busca');
const campoBusca = document.getElementById('busca-nome');
const mensagemBusca = document.getElementById('mensagem-busca');
const resultadoBusca = document.getElementById('resultado-busca');
const selectPokemon = document.getElementById('pokemon');
const formPedido = document.getElementById('form-pedido');
const linkWhatsapp = document.getElementById('link-whatsapp');

let buscaAtual = 0;

// Deixar o nome no formato da API: "Mr. Mime" vira "mr-mime"
function formatarNomeParaApi(nome) {
    return nome
        .trim()
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ.'’]/g, '')
        .replace(/\s+/g, '-');
}

// Deixar o nome legível: "mr-mime" vira "Mr Mime"
function formatarNomeParaTela(nome) {
    return nome
        .split('-')
        .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
        .join(' ');
}

function formatarPreco(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// O preço é a soma dos seis atributos base
function calcularPreco(stats) {
    const totalDePontos = stats.reduce((total, item) => total + item.base_stat, 0);
    return totalDePontos * PRECO_POR_PONTO;
}

// Buscar um pokemon pelo nome; devolve null se ele não existir
async function buscarPokemon(nome) {
    const response = await fetch(`${API_URL}/${encodeURIComponent(nome)}`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Erro HTTP ${response.status}`);
    }

    return response.json();
}

// Renderizar card de pokemon
function renderPokemonCard(pokemon) {
    const nome = formatarNomeParaTela(pokemon.name);
    const valor = calcularPreco(pokemon.stats);
    const preco = formatarPreco(valor);
    const tipos = pokemon.types.map((item) => TIPOS[item.type.name] ?? item.type.name).join(' e ');
    const imagem = pokemon.sprites.other['official-artwork'].front_default ?? pokemon.sprites.front_default;

    const atributos = pokemon.stats
        .map((item) => `
            <div>
                <dt>${ATRIBUTOS[item.stat.name] ?? item.stat.name}</dt>
                <dd>${item.base_stat}</dd>
            </div>`)
        .join('');

    // A API informa altura em decímetros e peso em hectogramas
    resultadoBusca.innerHTML = `
        <article class="produto ${pokemon.types[0].type.name}" aria-labelledby="produto-nome">
            <div class="produto-imagem">
                ${imagem ? `<img src="${imagem}" alt="Ilustração oficial do Pokémon ${nome}" width="475" height="475">` : '<p>Imagem indisponível</p>'}
            </div>
            <div class="produto-info">
                <h3 id="produto-nome">${nome}</h3>
                <p class="produto-tipo">Tipo: ${tipos}</p>
                <dl class="produto-dados">
                    <div>
                        <dt>Altura</dt>
                        <dd>${(pokemon.height / 10).toLocaleString('pt-BR')} m</dd>
                    </div>
                    <div>
                        <dt>Peso</dt>
                        <dd>${(pokemon.weight / 10).toLocaleString('pt-BR')} kg</dd>
                    </div>
                    ${atributos}
                </dl>
                <p class="produto-preco">${preco}</p>
                <a class="botao" href="#pedido">Comprar ${nome}</a>
            </div>
        </article>
    `;

    resultadoBusca.querySelector('.botao').addEventListener('click', () => {
        selecionarNoPedido(pokemon.name, nome, valor);
    });
}

// Colocar o pokemon escolhido no formulário de pedido
function selecionarNoPedido(id, nome, preco) {
    const jaExiste = [...selectPokemon.options].some((opcao) => opcao.value === id);

    if (!jaExiste) {
        const opcao = new Option(`${nome} (${formatarPreco(preco)})`, id);
        opcao.dataset.nome = nome;
        opcao.dataset.preco = preco;
        selectPokemon.add(opcao);
    }

    selectPokemon.value = id;
}

// Montar o link do WhatsApp com o pedido já escrito
function montarLinkWhatsapp() {
    const dados = new FormData(formPedido);
    const { nome, preco } = selectPokemon.selectedOptions[0].dataset;
    const quantidade = Number(dados.get('quantidade'));

    const mensagem = [
        'Olá! Quero fazer um pedido na PokéLoja.',
        '',
        `Nome: ${dados.get('nome').trim()}`,
        `E-mail: ${dados.get('email')}`,
        `Pokémon: ${nome}`,
        `Quantidade: ${quantidade}`,
        `Preço unitário: ${formatarPreco(Number(preco))}`,
        `Total: ${formatarPreco(Number(preco) * quantidade)}`
    ].join('\n');

    return `https://wa.me/${WHATSAPP_LOJA}?text=${encodeURIComponent(mensagem)}`;
}

// O navegador só dispara o submit quando todos os campos estão válidos
formPedido.addEventListener('submit', (event) => {
    event.preventDefault();

    const link = montarLinkWhatsapp();

    // O link na confirmação serve de alternativa se a nova aba for bloqueada
    linkWhatsapp.href = link;
    window.location.hash = 'confirmacao';
    window.open(link, '_blank', 'noopener');
});

formBusca.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nomeDigitado = campoBusca.value.trim();
    const nome = formatarNomeParaApi(nomeDigitado);

    // Identifica esta busca para ignorar respostas atrasadas de buscas anteriores
    buscaAtual += 1;
    const estaBusca = buscaAtual;

    resultadoBusca.innerHTML = '';

    if (!nome) {
        mensagemBusca.textContent = 'Digite o nome de um Pokémon.';
        return;
    }

    mensagemBusca.textContent = 'Buscando...';

    try {
        const pokemon = await buscarPokemon(nome);

        if (estaBusca !== buscaAtual) {
            return;
        }

        if (!pokemon) {
            mensagemBusca.textContent = `Nenhum Pokémon encontrado para "${nomeDigitado}". Confira o nome e tente de novo.`;
            return;
        }

        renderPokemonCard(pokemon);
        mensagemBusca.textContent = `${formatarNomeParaTela(pokemon.name)} encontrado.`;
    } catch (error) {
        console.error('Erro ao buscar o pokémon:', error);

        if (estaBusca === buscaAtual) {
            mensagemBusca.textContent = 'Não foi possível fazer a busca. Verifique sua conexão e tente de novo.';
        }
    }
});
