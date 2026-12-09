# CESAE Football Club

Projeto de desenvolvimento web para o CESAE Football Club. O site apresenta o clube, a sua história, notícias, jogos e produtos oficiais, com uma interface adaptável a computadores e dispositivos móveis.

**Membros:** Inês Castro, Egwaldino Cassuente e Robson Sousa
**Repositório:** [github.com/Ines-d-Castro/cesae-football-club](https://github.com/Ines-d-Castro/cesae-football-club)

## Sobre o projeto

O site foi criado como página institucional de um clube de futebol fictício. A página inicial reúne os principais conteúdos e encaminha para as secções dedicadas. O projeto inclui:

- Página inicial com destaque, jogos, notícias, loja, história e formulário de contacto.
- Navegação e rodapé partilhados entre páginas.
- Página de notícias com carrossel e artigos.
- Página da história do clube com linha temporal e imagens ampliáveis.
- Loja com produtos divididos em equipamentos, acessórios e presentes, pesquisa e contagem de resultados.
- Páginas de calendário de jogos e de sócios, ainda em desenvolvimento.

Os formulários de contacto e subscrição estão apenas apresentados no front-end; não estão ligados a um serviço de envio.

## Tecnologias e conceitos aplicados

- HTML5 semântico.
- CSS3 para estilos e adaptações responsivas.
- Bootstrap 5.3 para grelha, utilitários e componentes interativos.
- JavaScript para carregar componentes e gerar cartões de jogos, notícias e produtos.
- Google Fonts (Saira Condensed) e imagens locais.

O Bootstrap e a fonte são carregados por CDN, pelo que é necessária uma ligação à Internet para obter esses recursos.

## Estrutura do projeto

```text
cesae-football-club/
├── index.html
├── README.md
├── components/
│   ├── header.html
│   └── footer.html
├── pages/
│   ├── calendar.html
│   ├── history.html
│   ├── membership.html
│   ├── news.html
│   └── store.html
└── assets/
    ├── css/       # Estilos globais e específicos de cada página
    ├── js/        # Componentes e conteúdo gerado por JavaScript
    ├── img/       # Fotografias, produtos e logótipos
    └── icon/      # Ícones da interface
```

## Como visualizar

Como o cabeçalho e o rodapé são carregados com `fetch`, abre o projeto através de um servidor local, em vez de abrir os ficheiros HTML diretamente.

1. Clona o repositório:

   ```bash
   git clone https://github.com/Ines-d-Castro/cesae-football-club.git
   cd cesae-football-club
   ```


2. Abre [http://localhost:5000](http://localhost:5000) no navegador.

Não é necessário instalar dependências nem executar um processo de compilação.


## O que este projeto permite praticar

- Estruturar páginas com HTML semântico e componentes reutilizáveis.
- Criar layouts responsivos com Bootstrap e CSS.
- Gerar cartões a partir de dados com JavaScript.
- Organizar conteúdo de um site institucional em páginas e categorias.

---

© 2026 Cesae FC 2026. Projeto realizado para fins de aprendizagem.
