// Jogos e conteúdo apresentados na página inicial.
const cards = [
  {
    type: "match",
    date: "13 de dezembro · 18:45",
    competition: "Jogo de preparação",
    venue: "Baku Olympic Stadium",
    homeTeam: {
      name: "Sabah",
      image: `${BASE_PATH}/assets/img/logos/sfc-logo.webp`,
    },
    awayTeam: {
      name: "CESAE FC",
      image: `${BASE_PATH}/assets/img/logos/logotipo-cesae-color.webp`,
    },
    competitionMark: `${BASE_PATH}/assets/img/logos/champs-logo.webp`,
    ticketUrl: "#contactos",
  },
  {
    type: "match",
    date: "20 de dezembro · 16:15",
    competition: "Jogo de preparação",
    venue: "ABANCA-Riazor",
    homeTeam: {
      name: "La Coruña",
      image: `${BASE_PATH}/assets/img/logos/dlc-logo.webp`,
    },
    awayTeam: {
      name: "CESAE FC",
      image: `${BASE_PATH}/assets/img/logos/logotipo-cesae-color.webp`,
    },
    competitionMark: `${BASE_PATH}/assets/img/logos/laliga-logo.webp`,
    ticketUrl: "#contactos",
  },
  {
    type: "next-mach",
    title: "Próximos jogos",
    imageAlt: "Jogador Cesae FC com uma bola em cima do ombro",
    link: `${BASE_PATH}/pages/calendar.html`,
  },
];

// Função que cria o elemento visual de uma equipa.
function renderTeam(team) {
  return `
  <div class="d-flex flex-column align-items-center">
    <img class="match-card-team-logo" src="${team.image}" alt="${team.name}" />
    <span class="text-center text-uppercase">${team.name}</span>
  </div>
  `;
}

// Função que cria o card de um jogo.
function MatchCard({
  date,
  venue,
  homeTeam,
  awayTeam,
  ticketUrl,
  competition,
  competitionMark,
}) {
  return `
    <article class="match-card d-flex flex-column bg-white mb-5">
      <div class="match-card-header d-flex align-items-center justify-content-between gap-2 text-white">
        ${renderTeam(homeTeam)}
        <img class="match-card-competition-logo h-25 object-fit-cover" src="${competitionMark}" alt="Imagem da competição" />
        ${renderTeam(awayTeam)}
      </div>
      <div class="match-card-body d-flex flex-fill flex-column align-items-start p-4">
        <p class="fs-4">${date}</p>
        <p class="match-card-competition-name fs-6">${competition}</p>
        <p class="match-card-venue fs-4">${venue}</p>
        <a class="match-card-link fs-5 fw-semibold mt-auto text-primary" href="${ticketUrl}">Comprar ingresso <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `;
}

// Função que cria o card com ligação para o calendário.
function NextMacthCard({ title, imageAlt, link }) {
  return `
    <article class="next-mach d-flex flex-column align-items-start text-white">
      <p class="text-uppercase fw-bold fs-1">${title}</p>
      <span class="visually-hidden">${imageAlt}</span>
      <a href="${link}" class = "fs-5 fw-semibold mt-auto text-white">Ver calendário <span aria-hidden="true">↗</span></a>
    </article>
  `;
}

// Função que escolhe o tipo de card a apresentar.
function Card(card) {
  if (card.type === "next-mach") {
    return NextMacthCard(card);
  }

  return MatchCard(card);
}

// Procurar o elemento onde os cards serão apresentados.
const container = document.querySelector("#cards-container");

// Apresentar os cards quando o elemento existe.
if (container) {
  container.innerHTML = cards.map(Card);
}
