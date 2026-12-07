// Função que carrega um componente HTML.
async function loadComponent(selector, file) {
    const element = document.querySelector(selector);

    if(!element) return;

    try{
        const response = await fetch(file);

        if(!response.ok) {
            throw new Error(`Erro ao carregar ${file}`);
        }

        const markup = await response.text();
        element.innerHTML = markup.replace(
            /(href|src|action|data-foto-src)=(['"])\/(?!\/)/g,
            (_, attribute, quote) => `${attribute}=${quote}${BASE_PATH}/`,
        );
    } catch (error) {
        console.error(error);
    }
}

// Função que carrega o cabeçalho e o rodapé da página.
document.addEventListener("DOMContentLoaded", async () => {
    await loadComponent("#header", `${BASE_PATH}/components/header.html`)
    await loadComponent("#footer", `${BASE_PATH}/components/footer.html`)
});
