// Dados dos cards da loja.
const storeCards = [
  {
    title: "EQUIPAMENTOS",
    image: `${BASE_PATH}/assets/img/store-images/equipamentos.webp`,
    imageAlt: "Equipamentos oficiais do CESAE FC",
    description: "Veste as nossas cores e leva o emblema do CESAE FC ao peito.",
    link: `${BASE_PATH}/pages/store.html`,
  },
  {
    title: "ACESSÓRIOS",
    image: `${BASE_PATH}/assets/img/store-images/acessorios.webp`,
    imageAlt: "Acessórios oficiais do CESAE FC",
    description: "O clube contigo, todos os dias. Explora os acessórios que mostram a tua paixão pelo CESAE FC.",
    link: `${BASE_PATH}/pages/store.html`,
  },
  {
    title: "PRESENTES",
    image: `${BASE_PATH}/assets/img/store-images/presentes.webp`,
    imageAlt: "Presentes oficiais do CESAE FC",
    description: "Surpreende quem partilha a mesma paixão. Encontra o presente ideal para um verdadeiro adepto.",
    link: `${BASE_PATH}/pages/store.html`,
  },
];

// Função que cria um card da loja.
function renderStoreCard(card) {
  return `
    <div class="store-card-item mb-5">
      <article class="card h-100 shadow-sm border-0 rounded-4 overflow-hidden">
        <div class="ratio ratio-4x3">
          <img src="${card.image}" class="w-100 h-100 object-fit-cover" alt="${card.imageAlt}" />
        </div>
        <div class="card-body d-flex flex-column p-4">
          <h2 class="card-title h4 text-dark text-uppercase fw-bold mb-3 fs-2">${card.title}</h2>
          <p class="card-text text-body-secondary lh-base mb-4 fs-5">${card.description}</p>
          <a href="${card.link}" class="card-link mt-auto text-decoration-none text-dark fw-bold fs-6">VISITAR A LOJA OFICIAL <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    </div>
  `;
}

// Procurar o elemento onde os cards serão apresentados.
const storeCardsContainer = document.querySelector("#store-cards");

// Apresentar os cards quando o elemento existe.
if (storeCardsContainer) {
  storeCardsContainer.innerHTML = storeCards.map(renderStoreCard).join("");
}
