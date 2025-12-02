document.addEventListener('DOMContentLoaded', () => {

    // ============================================================
    // 1. VERIFICAÇÃO DE SEGURANÇA (Obrigatório)
    // ============================================================
    const usuarioLogado = localStorage.getItem('qhub_currentUser');
    
    if (!usuarioLogado) {
        alert("Acesso negado! Você precisa fazer login.");
        window.location.href = "../index.html"; 
        return;
    }

    // ============================================================
    // 2. CARREGAR FORNECEDORES NO SELECT
    // ============================================================
    carregarFornecedoresNoSelect();

    // ============================================================
    // 3. LOGICA DE SALVAR O PRODUTO
    // ============================================================
    const form = document.getElementById('form-cadastro-produto');

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();

            // Pegando os valores dos inputs
            const nome = document.getElementById('prod-nome').value;
            const sku = document.getElementById('sku-produto').value;
            const categoria = document.getElementById('prod-categoria').value; 
            const qtd = parseInt(document.getElementById('prod-qtd').value);
            const dataEnvio = document.getElementById('prod-envio').value;
            const dataEntrega = document.getElementById('prod-entrega').value;
            
            // TRATAMENTO DE PREÇO (Troca vírgula por ponto para não dar erro)
            let valorString = document.getElementById('prod-valor').value;
            const preco = parseFloat(valorString.replace(',', '.'));

            // Pegando dados do Fornecedor (Select)
            const select = document.getElementById('select-fornecedor');
            const idFornecedor = select.value;
            
            // Pega o texto da opção selecionada (Nome da empresa)
            // O '?' evita erro se não tiver nada selecionado
            const nomeFornecedor = select.options[select.selectedIndex] ? select.options[select.selectedIndex].text : "Desconhecido";

            // Validação simples
            if(!idFornecedor) {
                alert("Erro: Selecione um fornecedor válido!");
                select.style.borderColor = "red";
                return;
            }

            const novoProduto = {
                id: Date.now(), // ID único
                nome: nome,
                sku: sku,
                categoria: categoria,
                preco: preco,
                estoque: qtd,
                fornecedorId: idFornecedor,
                fornecedorNome: nomeFornecedor, 
                datas: {
                    envio: dataEnvio,
                    entrega: dataEntrega
                }
            };

            // Salvar no LocalStorage
            let listaProdutos = JSON.parse(localStorage.getItem('produtosQhub')) || [];
            listaProdutos.push(novoProduto);
            localStorage.setItem('produtosQhub', JSON.stringify(listaProdutos));

            alert("Produto cadastrado com sucesso!");
            
            // Pergunta se quer ir ver a lista
            if(confirm("Deseja ver a lista de pedidos agora?")) {
                window.location.href = "pedidos.html";
            } else {
                form.reset();
                carregarFornecedoresNoSelect(); // Recarrega o select
            }
        });
    }

    // ============================================================
    // 4. BOTÃO CANCELAR
    // ============================================================
    const btnCancel = document.querySelector('.btn-cancel');
    if(btnCancel) {
        btnCancel.addEventListener('click', () => {
            window.location.href = "dashboard.html";
        });
    }
});

// --- FUNÇÃO PARA POPULAR O SELECT ---
function carregarFornecedoresNoSelect() {
    const select = document.getElementById('select-fornecedor');
    if(!select) return; // Segurança caso o HTML não tenha carregado

    // 1. Pegar a lista
    const fornecedores = JSON.parse(localStorage.getItem('fornecedoresQhub')) || [];

    // 2. Limpar o select
    select.innerHTML = "";

    // 3. Verifica se tem fornecedores
    if (fornecedores.length === 0) {
        const option = document.createElement('option');
        option.text = "Nenhum fornecedor cadastrado (Cadastre um antes)";
        select.appendChild(option);
        // Opcional: Desabilita o botão de salvar se não tiver fornecedor
        const btnSalvar = document.querySelector('.btn-submit');
        if(btnSalvar) btnSalvar.disabled = true;
        return; 
    }

    // 4. Opção padrão
    const optionPadrao = document.createElement('option');
    optionPadrao.value = "";
    optionPadrao.text = "Selecione um fornecedor...";
    select.appendChild(optionPadrao);

    // 5. Preenche a lista
    fornecedores.forEach(fornecedor => {
        const option = document.createElement('option');
        option.value = fornecedor.id; 
        option.text = fornecedor.nomeFantasia || fornecedor.razaoSocial; 
        select.appendChild(option);
    });
}