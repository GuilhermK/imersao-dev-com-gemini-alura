// Seleciona os elementos do HTML com os quais vamos interagir
const cardContainer = document.querySelector(".card-container");
const searchInput = document.querySelector("#busca");
let dados = [];

// Função para renderizar (desenhar) os cards na tela
function renderizarCards(dadosParaRenderizar) {
    // 1. Limpa o container para não adicionar cards duplicados
    cardContainer.innerHTML = "";

    // 2. Cria um card para cada item nos dados
    for (const dado of dadosParaRenderizar) {
        let article = document.createElement("article");
        article.classList.add("card");

        // 3. Define o conteúdo HTML de cada card usando os dados do JSON
        article.innerHTML = `
            <img src="${dado.imagem}" alt="Imagem do jogo ${dado.nome}" width="260" height="260">
            <div>
                <h2>${dado.nome}</h2>
                <p><strong>Ano:</strong> ${dado.ano}</p>
                <p>${dado.descrição}</p>
                <a href="${dado.link}" target="_blank">Requesitos do jogo</a>
            </div>`;

        // 4. Adiciona o card recém-criado ao container na página
        cardContainer.appendChild(article);
    }
}

// Função principal que inicia o processo
async function iniciar() {
    try {
        // Carrega os dados do arquivo data.json
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        renderizarCards(dados); // Mostra todos os jogos na tela inicialmente

        // Adiciona um "ouvinte" para o evento de digitação no campo de busca
        searchInput.addEventListener("input", () => {
            const termoBuscado = searchInput.value.toLowerCase();
            const dadosFiltrados = dados.filter(dado =>
                dado.nome.toLowerCase().includes(termoBuscado) || // Busca no nome
                dado.descrição.toLowerCase().includes(termoBuscado) || // Busca na descrição
                (dado.tags && dado.tags.some(tag => tag.toLowerCase().includes(termoBuscado))) // Busca nas tags
            );

            renderizarCards(dadosFiltrados); // Renderiza os cards que correspondem à busca
        });
    } catch (error) {
        console.error("Falha ao carregar os dados dos jogos:", error);
    }
}

// Chama a função principal para que tudo comece a funcionar
iniciar();