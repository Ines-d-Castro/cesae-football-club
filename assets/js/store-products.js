// DADOS DAS CATEGORIAS E DOS PRODUTOS
const storeCategories = [
  {
    id: "equipamentos",
    kicker: "01 / EM CAMPO",
    title: "Equipamentos",
    description: "Veste as nossas cores. Descobre os equipamentos do CESAE FC e leva o emblema ao peito.",
    action: "Ver produto",
    products: [
      {
        image: `${BASE_PATH}/assets/img/store-images/camisola-principal.webp`,
        imageAlt: "Camisola principal roxa do CESAE FC, com faixas diagonais em azul, ciano e magenta.",
        label: "Equipamento principal",
        title: "Camisola principal 2025/26",
        description: "Roxo profundo com faixas diagonais em azul, ciano e magenta.",
        details: "Tecido técnico respirável · Corte regular",
        size: "Adulto · S / M / L / XL / XXL",
        price: "69,90 €",
      },
      {
        image: `${BASE_PATH}/assets/img/store-images/camisola-alternativa.webp`,
        imageAlt: "Camisola branca do CESAE FC, com gola roxa, emblema no peito e detalhes coloridos.",
        label: "Equipamento alternativo",
        title: "Camisola alternativa 2025/26",
        description: "Base branca, gola roxa e apontamentos nas cores do clube.",
        details: "Malha leve de poliéster · Manga curta",
        size: "Adulto · S / M / L / XL / XXL",
        price: "64,90 €",
      },
      {
        image: `${BASE_PATH}/assets/img/store-images/casaco-treino.webp`,
        imageAlt: "Casaco de treino roxo do CESAE FC, com fecho frontal, emblema no peito e detalhes ciano.",
        label: "Treino e viagem",
        title: "Casaco de treino CFC",
        description: "Camada extra para os dias de treino e as viagens com a equipa.",
        details: "Fecho integral · Dois bolsos laterais",
        size: "Adulto · S / M / L / XL / XXL",
        price: "79,90 €",
      },
    ],
  },
  {
    id: "acessorios",
    kicker: "02 / TODOS OS DIAS",
    title: "Acessórios",
    description: "O clube contigo, todos os dias. Pequenos detalhes que mostram uma grande paixão.",
    action: "Ver produto",
    products: [
      {
        image: `${BASE_PATH}/assets/img/store-images/cachecol.webp`,
        imageAlt: "Cachecol roxo do CESAE FC, com o nome do clube, faixas ciano e magenta e franjas brancas.",
        label: "Bancada",
        title: "Cachecol de adepto",
        description: "Roxo, ciano e magenta para levantar bem alto nas bancadas.",
        details: "Malha dupla face · Franjas nas pontas",
        size: "Tamanho único · 140 × 20 cm",
        price: "19,90 €",
      },
      {
        image: `${BASE_PATH}/assets/img/store-images/bone.webp`,
        imageAlt: "Boné roxo do CESAE FC com emblema bordado na frente e pala curva.",
        label: "Dia a dia",
        title: "Boné Heritage CFC",
        description: "O toque de clube que completa o teu look, dentro e fora do estádio.",
        details: "Algodão · Pala curva · Emblema bordado",
        size: "Tamanho único · Ajustável atrás",
        price: "17,90 €",
      },
      {
        image: `${BASE_PATH}/assets/img/store-images/garrafa.webp`,
        imageAlt: "Garrafa térmica roxa do CESAE FC com tampa de pega e emblema colorido.",
        label: "Treino e rotina",
        title: "Garrafa térmica CFC",
        description: "Uma garrafa reutilizável para te acompanhar em cada jornada.",
        details: "Aço inoxidável · Parede dupla",
        size: "500 ml · Acabamento roxo mate",
        price: "14,90 €",
      },
    ],
  },
  {
    id: "presentes",
    kicker: "03 / PAIXÃO QUE SE PARTILHA",
    title: "Presentes",
    description: "Surpreende quem vive as nossas cores. Escolhe uma lembrança com significado de clube.",
    action: "Solicitar",
    products: [
      {
        image: `${BASE_PATH}/assets/img/store-images/caixa-surpresa.webp`,
        imageAlt: "Caixa de oferta roxa aberta com caneca, cachecol e porta-chaves do CESAE FC.",
        label: "Conjunto de oferta",
        title: "Caixa de oferta Adepto",
        description: "Três essenciais reunidos numa caixa pronta a surpreender.",
        details: "Inclui caneca, cachecol e porta-chaves",
        size: "Caixa rígida roxa · Laço magenta",
        price: "39,90 €",
      },
      {
        image: `${BASE_PATH}/assets/img/store-images/caneca.webp`,
        imageAlt: "Caneca roxa do CESAE FC com interior branco, asa lateral e emblema colorido.",
        label: "Casa e escritório",
        title: "Caneca Orgulho CFC",
        description: "Começa o dia com o emblema ao lado e a paixão bem presente.",
        details: "Cerâmica · Interior branco · Asa ampla",
        size: "330 ml · Impressão nas cores do clube",
        price: "12,90 €",
      },
      {
        image: `${BASE_PATH}/assets/img/store-images/mini-bola.webp`,
        imageAlt: "Mini bola roxa do CESAE FC com painéis em ciano e magenta e emblema do clube.",
        label: "Para pequenos e grandes",
        title: "Mini bola CFC",
        description: "Uma recordação para colecionar ou oferecer ao próximo craque.",
        details: "Painéis cosidos · Design roxo e ciano",
        size: "Tamanho 1 · Diâmetro aprox. 15 cm",
        price: "16,90 €",
      },
    ],
  },
];

// FUNÇÃO QUE CRIA OS CARTÕES DE PRODUTO
function renderStoreProduct(product, category) {
  return `
    <div class="store-product-item">
      <article class="store-product-card card h-100 rounded-4 overflow-hidden shadow-sm">
        <div class="ratio ratio-4x3">
          <img src="${product.image}" class="w-100 h-100 object-fit-cover" alt="${product.imageAlt}" />
        </div>
        <div class="card-body d-flex flex-column p-4">
          <p class="small fw-bold text-primary text-uppercase mb-2">${product.label}</p>
          <h3 class="store-product-title card-title h4 fw-bold mb-3">${product.title}</h3>
          <p class="card-text text-secondary mb-3">${product.description}</p>
          <p class="store-product-details small mb-2">${product.details}</p>
          <p class="text-secondary small mb-4">${product.size}</p>
          <p class="h3 fw-bold mb-3">${product.price}</p>
          <a href="${BASE_PATH}/#contactos" class="btn btn-dark store-product-action rounded-pill w-100 text-uppercase fw-bold py-2">
            ${category.action}
          </a>
        </div>
      </article>
    </div>
  `;
}

// FUNÇÃO QUE CRIA AS SECÇÕES DE CATEGORIA
function renderStoreCategory(category) {
  const productCount = String(category.products.length).padStart(2, "0");

  return `
    <section id="${category.id}" class="store-category" aria-labelledby="${category.id}-title">
      <div class="store-category-heading d-flex flex-column flex-sm-row justify-content-between align-items-sm-end gap-3 mb-3">
        <div>
          <p class="small text-primary fw-bold text-uppercase mb-2">${category.kicker}</p>
          <h2 id="${category.id}-title" class="store-category-title display-6 fw-bold text-uppercase mb-2">${category.title}</h2>
          <p class="text-secondary mb-0">${category.description}</p>
          <span class="store-category-line d-block mt-3"></span>
        </div>
        <span class="store-category-count small text-secondary fw-bold text-uppercase">${productCount} produtos</span>
      </div>
      <div class="store-product-list d-flex flex-wrap justify-content-center gap-4">
        ${category.products.map((product) => renderStoreProduct(product, category)).join("")}
      </div>
    </section>
  `;
}

// RENDEZISAR AS CATEGORIAS DA LOJA
const storeCategoriesContainer = document.querySelector("#store-categories");

if (storeCategoriesContainer) {
  storeCategoriesContainer.innerHTML = storeCategories.map(renderStoreCategory).join("");

  const searchInput = document.querySelector("#store-product-search");
  const searchStatus = document.querySelector("#store-search-status");
  searchStatus.textContent = "Não foram encontrados produtos com esse nome.";

  searchInput?.addEventListener("input", () => {
    const query = searchInput.value.trim().toLocaleLowerCase("pt-PT");
    let matchingProducts = 0;

    storeCategoriesContainer.querySelectorAll(".store-category").forEach((category) => {
      let visibleProducts = 0;

      category.querySelectorAll(".store-product-item").forEach((product) => {
        product.hidden = !product.textContent.toLocaleLowerCase("pt-PT").includes(query);
        if (!product.hidden) visibleProducts++;
      });

      category.hidden = Boolean(query) && visibleProducts === 0;
      category.querySelector(".store-category-count").textContent =
        `${String(visibleProducts).padStart(2, "0")} produtos`;
      matchingProducts += visibleProducts;
    });

    searchStatus.hidden = !query || matchingProducts > 0;
  });
}
