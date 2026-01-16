// elementos DOM

const itemsProdutos = document.querySelector(".itemsProdutos")
const navItemsCoffes = document.querySelectorAll("#navItemsCoffes li a")
const numCarrinho = document.querySelector(".numCarrinho")

const itemsCafe = [
    { categoria: "expresso", nome: 'Espresso Tradicional', img: 'imagemPrincipal-removebg-preview.png', preco: 20.50 },
    { categoria: "expresso", nome: 'Ristretto', img: 'cafeRistretto-removebg-preview.png', preco: 54.87 },
    { categoria: "expresso", nome: 'Lungo', img: 'Cafelungo-removebg-preview.png', preco: 60.65 },
    { categoria: "expresso", nome: 'Doppio', img: 'cafeDoppio-removebg-preview.png', preco: 35.65 },
    { categoria: "expresso", nome: 'Latte Macchiato', img: 'Latte-Macchiato-removebg-preview.png', preco: 40.99 },

    // cappuccino
    { categoria: "cappuccino", nome: 'Cappuccino clássico', img: 'Cappuccino-caseiro-classico-removebg-preview.png', preco: 35.76 },
    { categoria: "cappuccino", nome: 'Cappuccino Italiano Seco', img: 'cappucciono-italiano-seco-removebg-preview.png', preco: 45.90 },
    { categoria: "cappuccino", nome: 'Cappuccino Molhado', img: 'cappucciono-molhado-removebg-preview.png', preco: 56.90 },
    { categoria: "cappuccino", nome: 'Cappuccino com canela', img: 'cappucciono-com-canela-removebg-preview.png', preco: 76.43 },
    { categoria: "cappuccino", nome: 'Cappuccino Gelado', img: 'Cappuccino-Gelado-removebg-preview.png', preco: 29.90 },

    // latte
    { categoria: "latte", nome: 'Latte clássico', img: 'cafe-latte-tradicional-removebg-preview.png', preco: 56.90 },
    { categoria: "latte", nome: 'Vanilla Latte', img: 'vanilla-late2-removebg-preview.png', preco: 67.34 },
    { categoria: "latte", nome: 'Caramel Latte', img: 'CaramelLatte-removebg-preview.png', preco: 59.99 },
    { categoria: "latte", nome: 'Mocha Latte', img: 'mochaLatte-removebg-preview.png', preco: 69.90 },
    { categoria: "latte", nome: 'Iced Latte', img: 'iced-latte-removebg-preview.png', preco: 58.88 },

    // entries
    { categoria: "entries", nome: 'Croissant', img: 'croissant-removebg-preview.png', preco: 59.90 },
    { categoria: "entries", nome: 'Pain au Chocolat', img: 'pain-au-chocolat-removebg-preview.png', preco: 86.90 },
    { categoria: "entries", nome: 'Danish Pastry', img: 'danish-pastry-removebg-preview.png', preco: 99.90 },
    { categoria: "entries", nome: 'Cinnamon Roll', img: 'cinnamon-roll-removebg-preview.png', preco: 130.90 },
    { categoria: "entries", nome: 'Muffin', img: 'muffin-removebg-preview.png', preco: 86.88 }
]

function listarItems() {

    navItemsCoffes.forEach(menuItem => {

        menuItem.addEventListener("click", () => {

            // aplica classe ativa no menu
            navItemsCoffes.forEach(i => i.classList.remove("active"))
            menuItem.classList.add("active")

            const categoriaSelecionada = menuItem.getAttribute("data-item")

            // limpa antes de listar
            itemsProdutos.innerHTML = ""

            const filtrados = itemsCafe.filter(prod => prod.categoria === categoriaSelecionada)

            filtrados.forEach(prod => {

                const div = document.createElement("div")
                const botaoAdicionarNoCarrinho = document.createElement("button")

                div.classList.add("item-card", "w-50", "bg-light", "border", "border-none")
                div.style.padding = "10px"
                div.style.borderRadius = "10px"
                div.style.marginBottom = "15px"
                div.style.alignItems="center"
                div.style.gap="20px"

                div.innerHTML = `
                    <img src="${prod.img}" style="width:120px;">

                     <img src="five-stars-rating-icon-png-removebg-preview.png" style="width:100px;">

                    <h5>${prod.nome}</h5>
                    <p>R$ ${prod.preco.toFixed(2)}</p>
                `

                botaoAdicionarNoCarrinho.classList.add("text-light")
                botaoAdicionarNoCarrinho.innerHTML = `<i class="fas fa-plus"></i> Adicionar`
                botaoAdicionarNoCarrinho.style.background = "linear-gradient(135deg, #3e2723, #6d4c41, #8d6e63)"
                botaoAdicionarNoCarrinho.style.border = "none"
                botaoAdicionarNoCarrinho.style.borderRadius = "20px"
                botaoAdicionarNoCarrinho.style.width = "100%"
                botaoAdicionarNoCarrinho.style.height = "35px"
                botaoAdicionarNoCarrinho.style.cursor = "pointer"
                botaoAdicionarNoCarrinho.style.transition = "0.3s ease"

                // hover corrigido
                botaoAdicionarNoCarrinho.addEventListener("mouseover", () => {
                    botaoAdicionarNoCarrinho.style.filter = "brightness(1.2)"
                    botaoAdicionarNoCarrinho.style.transform = "scale(1.05)"
                })

                botaoAdicionarNoCarrinho.addEventListener("mouseout", () => {
                    botaoAdicionarNoCarrinho.style.filter = "brightness(1)"
                    botaoAdicionarNoCarrinho.style.transform = "scale(1)"
                })

                // click → atualizar carrinho
                botaoAdicionarNoCarrinho.addEventListener("click", atualizarCarrinho)

                div.appendChild(botaoAdicionarNoCarrinho)
                itemsProdutos.appendChild(div)
            })
        })
    })
}

listarItems()

let num = 0

function atualizarCarrinho() {
    num++
    numCarrinho.textContent = num
}


//---------------------------------------------------------------------------//
// funcao mostrarDiv//
/*----------------------------------------------------------------*/



// elementos DOM
const divComprar = document.querySelector("#comprar")




window.addEventListener("scroll", () => {

    if (window.scrollY >= 100) {
        divComprar.style.opacity = "1";
        window.removeEventListener("scroll", fadeIn);
    }

});


// mudar posicao

// elementos DOM
// elementos DOM
const buttonShopNow = document.querySelector(".buttonShopNow");
const buttonViewMenu = document.querySelector(".buttonViewMenu");

function mudarPosicao() {
    window.scrollBy({
        top: 300,
        behavior: "smooth"
    });
}

[buttonShopNow, buttonViewMenu].forEach((button) => {
    button.addEventListener("click", mudarPosicao);
});
