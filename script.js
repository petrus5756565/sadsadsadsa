// Aguarda o HTML carregar completamente
document.addEventListener("DOMContentLoaded", () => {
    const botao = document.getElementById("btn-action");

    // Adiciona um evento de clique ao botão
    botao.addEventListener("click", () => {
        alert("Olá! Você interagiu com o site gerado do Figma!");
    });
});
