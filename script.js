const produtos = [
    {
        id: 1,
        nome: "Fone Aurora Pro",
        categoria: "tecnologia",
        descricao: "Fone sem fio com cancelamento de ruído.",
        preco: 299.90,
        antigo: 399.90,
        emoji: "🎧",
        promocao: true
    },
    {
        id: 2,
        nome: "Smartwatch Pulse",
        categoria: "tecnologia",
        descricao: "Relógio inteligente com monitoramento diário.",
        preco: 349.90,
        antigo: 449.90,
        emoji: "⌚",
        promocao: true
    },
    {
        id: 3,
        nome: "Câmera Compacta",
        categoria: "tecnologia",
        descricao: "Câmera portátil para registrar seus melhores momentos.",
        preco: 799.90,
        antigo: null,
        emoji: "📷",
        promocao: false
    },
    {
        id: 4,
        nome: "Caixa de Som Mini",
        categoria: "tecnologia",
        descricao: "Som potente em um formato compacto.",
        preco: 159.90,
        antigo: 199.90,
        emoji: "🔊",
        promocao: true
    },
    {
        id: 5,
        nome: "Luminária Moon",
        categoria: "casa",
        descricao: "Iluminação decorativa com diferentes intensidades.",
        preco: 119.90,
        antigo: null,
        emoji: "🌙",
        promocao: false
    },
    {
        id: 6,
        nome: "Caneca Minimal",
        categoria: "casa",
        descricao: "Caneca elegante para café e bebidas quentes.",
        preco: 49.90,
        antigo: 59.90,
        emoji: "☕",
        promocao: true
    },
    {
        id: 7,
        nome: "Almofada Cloud",
        categoria: "casa",
        descricao: "Almofada macia para deixar seu ambiente aconchegante.",
        preco: 79.90,
        antigo: null,
        emoji: "☁️",
        promocao: false
    },
    {
        id: 8,
        nome: "Mochila Urban",
        categoria: "moda",
        descricao: "Mochila moderna para trabalho, estudo e viagens.",
        preco: 189.90,
        antigo: 229.90,
        emoji: "🎒",
        promocao: true
    },
    {
        id: 9,
        nome: "Tênis Street",
        categoria: "moda",
        descricao: "Tênis casual confortável para o dia a dia.",
        preco: 249.90,
        antigo: null,
        emoji: "👟",
        promocao: false
    },
    {
        id: 10,
        nome: "Jaqueta Urban",
        categoria: "moda",
        descricao: "Jaqueta leve com design contemporâneo.",
        preco: 279.90,
        antigo: 349.90,
        emoji: "🧥",
        promocao: true
    },
    {
        id: 11,
        nome: "Óculos Classic",
        categoria: "acessorios",
        descricao: "Óculos de sol com armação clássica.",
        preco: 139.90,
        antigo: null,
        emoji: "🕶️",
        promocao: false
    },
    {
        id: 12,
        nome: "Relógio Classic",
        categoria: "acessorios",
        descricao: "Relógio elegante para completar seu visual.",
        preco: 219.90,
        antigo: 279.90,
        emoji: "⌚",
        promocao: true
    }
];

let carrinho = [];
let categoriaAtual = "todos";

const gradeProdutos = document.getElementById("gradeProdutos");
const pesquisaProduto = document.getElementById("pesquisaProduto");
const nenhumProduto = document.getElementById("nenhumProduto");
const contadorCarrinho = document.getElementById("contadorCarrinho");
const resumoCarrinho = document.getElementById("resumoCarrinho");
const totalCarrinho = document.getElementById("totalCarrinho");

function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function renderizarProdutos() {
    const pesquisa = pesquisaProduto.value.toLowerCase().trim();

    const filtrados = produtos.filter(produto => {
        const pertenceCategoria =
            categoriaAtual === "todos" ||
            produto.categoria === categoriaAtual;

        const correspondePesquisa =
            produto.nome.toLowerCase().includes(pesquisa) ||
            produto.descricao.toLowerCase().includes(pesquisa);

        return pertenceCategoria && correspondePesquisa;
    });

    gradeProdutos.innerHTML = "";

    filtrados.forEach(produto => {
        const card = document.createElement("article");
        card.className = "produto";

        card.innerHTML = `
            <div class="produto-imagem">
                ${produto.promocao ? '<span class="selo">OFERTA</span>' : ""}
                <span aria-hidden="true">${produto.emoji}</span>
            </div>

            <div class="produto-info">
                <span class="categoria">${produto.categoria}</span>
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>

                <div class="preco">
                    <span class="preco-atual">
                        ${formatarPreco(produto.preco)}
                    </span>

                    ${
                        produto.antigo
                            ? `<span class="preco-antigo">
                                ${formatarPreco(produto.antigo)}
                               </span>`
                            : ""
                    }
                </div>

                <button
                    class="botao-adicionar"
                    onclick="adicionarCarrinho(${produto.id})"
                >
                    🛒 Adicionar ao carrinho
                </button>
            </div>
        `;

        gradeProdutos.appendChild(card);
    });

    nenhumProduto.style.display =
        filtrados.length === 0 ? "block" : "none";
}

function adicionarCarrinho(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    const itemExistente = carrinho.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    document.getElementById("compra").scrollIntoView({
        behavior: "smooth"
    });
}

function removerCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    resumoCarrinho.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    if (carrinho.length === 0) {
        resumoCarrinho.innerHTML =
            '<p class="carrinho-vazio">Seu carrinho está vazio.</p>';
    }

    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;

        total += subtotal;
        quantidadeTotal += item.quantidade;

        const elemento = document.createElement("div");
        elemento.className = "item-carrinho";

        elemento.innerHTML = `
            <div class="item-carrinho-info">
                <strong>${item.nome}</strong>
                <small>
                    ${item.quantidade}x ${formatarPreco(item.preco)}
                </small>
            </div>

            <strong>${formatarPreco(subtotal)}</strong>

            <button
                class="botao-remover"
                onclick="removerCarrinho(${item.id})"
                aria-label="Remover ${item.nome}"
                title="Remover produto"
            >
                ✕
            </button>
        `;

        resumoCarrinho.appendChild(elemento);
    });

    contadorCarrinho.textContent = quantidadeTotal;
    totalCarrinho.textContent = formatarPreco(total);
}

document.querySelectorAll(".filtro").forEach(botao => {
    botao.addEventListener("click", () => {
        document.querySelectorAll(".filtro").forEach(item => {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        categoriaAtual = botao.dataset.categoria;

        renderizarProdutos();
    });
});

pesquisaProduto.addEventListener("input", renderizarProdutos);

document.getElementById("abrirCarrinho").addEventListener("click", () => {
    document.getElementById("compra").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("formCompra").addEventListener("submit", event => {
    event.preventDefault();

    if (carrinho.length === 0) {
        alert("Adicione pelo menos um produto ao carrinho.");
        return;
    }

    const mensagem = document.getElementById("mensagemCompra");

    mensagem.textContent =
        "Pedido simulado realizado com sucesso! Obrigado pela compra. 🎉";

    event.target.reset();
});

renderizarProdutos();
atualizarCarrinho();
