// Dados dos cards de notícias da página inicial.
const homeNews = [
  {
    image: `${BASE_PATH}/assets/img/Taca-ProMov.png`,
    imageAlt: "A equipa do CESAE FC celebra a conquista da Taça Pro Mov",
    category: "Liga Pro Mov",
    badge: "success",
    title: "Uma taça, uma equipa, uma conquista inesquecível",
    text: "O CESAE FC conquistou a Taça Pro Mov numa final cheia de emoção. Uma vitória que ficará na memória do clube e dos adeptos.",
    footer: "Liga Pro Mov",
  },
  {
    image: `${BASE_PATH}/assets/img/Entrevista-Capitão.png`,
    imageAlt: "Entrevista com o capitão da equipa",
    category: "Media",
    badge: "warning",
    title: "Egwaldino Cassuente: a voz do capitão",
    text: "Dentro e fora das quatro linhas, Egwaldino lidera com dedicação e confiança. O capitão fala sobre o percurso e os objetivos da equipa.",
    footer: "Flash Interview",
  },
  {
    image: `${BASE_PATH}/assets/img/Lesão.png`,
    imageAlt: "Notícia sobre a lesão do jogador Robson",
    category: "Equipa",
    badge: "danger",
    title: "Robson lesionado",
    text: "O nosso camisola 10 saiu lesionado no último jogo. A equipa médica acompanha a sua recuperação.",
    footer: "Equipa",
  },
  {
    image: `${BASE_PATH}/assets/img/Conferencia-Imprensa.png`,
    imageAlt: "Conferência de imprensa do CESAE FC",
    category: "Media",
    badge: "warning",
    title: "Conferência de imprensa",
    text: "A direção anunciou mudanças para a próxima época e prepara um novo capítulo para a equipa.",
    footer: "Conferência",
  },
];

// Função que cria um card de notícia.
function renderHomeNewsCard(card) {
  return `
    <div class="col-md-6">
      <article class="card h-100 shadow-sm rounded-4 overflow-hidden">
        <div class="ratio ratio-16x9">
          <img src="${card.image}" class="w-100 h-100 object-fit-cover" alt="${card.imageAlt}" />
        </div>
        <div class="card-body">
          <span class="badge text-bg-${card.badge} mb-2 fs-6">${card.category}</span>
          <h3 class="card-title h5 fw-bold fs-3">${card.title}</h3>
          <p class="card-text fs-5 fw-normal">${card.text}</p>
        </div>
        <div class="card-footer bg-transparent border-0 d-flex justify-content-between">
          <small class="text-body-secondary fs-5">${card.footer}</small>
          <a href="${BASE_PATH}/pages/news.html#${card}" class="text-primary fw-semibold fs-5">Ler notícia ↗</a>
        </div>
      </article>
    </div>
  `;
}

// Procurar o elemento onde os cards serão apresentados.
const homeNewsContainer = document.querySelector("#home-news-cards");

// Apresentar os cards quando o elemento existe.
if (homeNewsContainer) {
  homeNewsContainer.innerHTML = homeNews.map(renderHomeNewsCard).join("");
}
