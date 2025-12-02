document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ABRIR E FECHAR O MENU ---
    const menuBtn = document.getElementById('menu-btn');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('main');
    const footer = document.querySelector('footer');

    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('toggled');
            if (mainContent) mainContent.classList.toggle('toggled');
            if (footer) footer.classList.toggle('toggled');
        });
    }

    // --- 2. DESTACAR A PÁGINA ATUAL (MENU AZUL) ---
    function ativarLinkCorreto() {
        const paginaAtual = window.location.pathname.split("/").pop();
        const links = document.querySelectorAll(".sidebar a");

        links.forEach(link => {
            link.classList.remove("active");
            // Verifica se o href do link combina com a página atual
            if (link.getAttribute("href") === paginaAtual) {
                link.classList.add("active");
            }
        });
    }
    ativarLinkCorreto();

    // --- 3. EXIBIR NOME DO USUÁRIO (NOVO!) ---
    function carregarNomeUsuario() {
        const elementoNome = document.getElementById('nome-usuario');

        // Aqui simulamos um usuário logado. 
        // Quando criarmos a tela de login, isso virá do localStorage real.
        // Por enquanto, vou definir um padrão ou pegar o que salvamos antes.
        
        const usuarioLogado = JSON.parse(localStorage.getItem('qhub_sessao_usuario'));
        
        if (elementoNome) {
            if (usuarioLogado && usuarioLogado.name) {
                elementoNome.innerText = usuarioLogado.name; // Usa o nome salvo
            } else {
                elementoNome.innerText = "Admin"; // Nome padrão se não tiver ninguém logado
            }
        }
    }
    carregarNomeUsuario();
});