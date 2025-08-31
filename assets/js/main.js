const pokemonList = document.getElementById('pokemonList')
const loadMoreButton = document.getElementById('loadMoreButton')
const pokemonModal = document.getElementById("pokemonModal")
const modalBody = document.getElementById("modalBody")
const closeModal = document.getElementById("closeModal")

const maxRecords = 151
const limit = 10
let offset = 0;

function convertPokemonToLi(pokemon) {
    return `
        <li class="pokemon ${pokemon.type}" data-pokemon='${JSON.stringify(pokemon)}'>
            <span class="number">#${pokemon.number}</span>
            <span class="name">${pokemon.name}</span>

            <div class="detail">
                <ol class="types">
                    ${pokemon.types.map((type) => `<li class="type ${type}">${type}</li>`).join('')}
                </ol>
                <img src="${pokemon.photo}" alt="${pokemon.name}">
            </div>
        </li>
    `
}

function loadPokemonItens(offset, limit) {
    pokeApi.getPokemons(offset, limit).then((pokemons = []) => {
        const newHtml = pokemons.map(convertPokemonToLi).join('')
        pokemonList.innerHTML += newHtml
    })
}

loadPokemonItens(offset, limit)

loadMoreButton.addEventListener('click', () => {
    offset += limit
    const qtdRecordsWithNexPage = offset + limit

    if (qtdRecordsWithNexPage >= maxRecords) {
        const newLimit = maxRecords - offset
        loadPokemonItens(offset, newLimit)

        loadMoreButton.parentElement.removeChild(loadMoreButton)
    } else {
        loadPokemonItens(offset, limit)
    }
})

pokemonList.addEventListener("click", (event) => {
    const li = event.target.closest("li.pokemon")
    if (!li) return // se clicou fora, ignora

    const pokemon = JSON.parse(li.dataset.pokemon)
    showPokemonDetails(pokemon)
})


function showPokemonDetails(pokemon) {
    modalBody.innerHTML = `
        <h2>#${pokemon.number} - <span class="name">${pokemon.name}</span></h2>
        <img src="${pokemon.photo}" alt="${pokemon.name}" style="width:150px; height:150px;">
        <p><strong>Tipo: </strong> ${pokemon.types.join(', ')}</p>
    `
    pokemonModal.style.display = "block"
}

closeModal.addEventListener("click", () => {
    pokemonModal.style.display = "none"
})

window.addEventListener("click", (event) => {
    if (event.target === pokemonModal) {
        pokemonModal.style.display = "none"
    }
})
