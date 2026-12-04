// Jogos e conteúdo apresentados na página inicial.
const cards = [
  {
    type: "match",
    date: "13 de dezembro · 18:45",
    competition: "Jogo de preparação",
    venue: "Baku Olympic Stadium",
    homeTeam: {
      name: "Sabah",
      image: "/assets/img/logos/sfc-logo.webp",
    },
    awayTeam: {
      name: "CESAE FC",
      image: "/assets/img/logos/logotipo-cesae-color.webp",
    },
    competitionMark: "/assets/img/logos/champs-logo.webp",
    ticketUrl: "#contactos",
  },
  {
    type: "match",
    date: "20 de dezembro · 16:15",
    competition: "Jogo de preparação",
    venue: "ABANCA-Riazor",
    homeTeam: {
      name: "La Coruña",
      image: "/assets/img/logos/dlc-logo.webp",
    },
    awayTeam: {
      name: "CESAE FC",
      image: "/assets/img/logos/logotipo-cesae-color.webp",
    },
    competitionMark: "/assets/img/logos/laliga-logo.webp",
    ticketUrl: "#contactos",
  },
  {
    type: "feature",
    title: "Próximos jogos",
    image: "/assets/img/jogador-cesae-next-match.webp",
    imageAlt: "Jogador Cesae FC com uma bola em cima do ombro",
    link: "pages/calendar.html",
  },
];

function renderTeam(team) {
  return `
  <div class="d-flex flex-column align-items-center">
    <img class="match-card__cesae-logo" src="${team.image}" alt="${team.name}" />
    <span class="text-center">${team.name}</span>
  </div>
  `;
}

function MatchCard({
  date,
  competition,
  venue,
  homeTeam,
  awayTeam,
  competitionMark,
  ticketUrl,
}) {
  return `
    <article class="match-card">
      <div class="match-card__header">
        ${renderTeam(homeTeam)}
        <img class="match-card__competition-logo" src="${competitionMark}" alt="" />
        ${renderTeam(awayTeam)}
      </div>
      <div class="match-card__body">
        <h2>${date}</h2>
        <p class="match-card__competition-name">${competition}</p>
        <p class="match-card__venue">${venue}</p>
        <a class="match-card__link" href="${ticketUrl}">Comprar ingresso <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  `;
}

function FeatureCard({ title, image, imageAlt, link }) {
  return `
    <article class="fixture-feature" style="--fixture-image: url('${image}')">
      <h2>${title}</h2>
      <span class="visually-hidden">${imageAlt}</span>
      <a href="${link}">Ver calendário <span aria-hidden="true">↗</span></a>
    </article>
  `;
}

function Card(card) {
  if (card.type === "feature") {
    return FeatureCard(card);
  }

  return MatchCard(card);
}

const container = document.querySelector("#cards-container");

if (container) {
  container.innerHTML = cards.map(Card).join("");
}
