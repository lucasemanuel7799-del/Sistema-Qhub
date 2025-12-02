document.addEventListener('DOMContentLoaded', () => {
    
    // ============================================================
    // 1. VERIFICAÇÃO DE SEGURANÇA (LOGIN) -- CORRIGIDO
    // ============================================================
    // Agora buscamos a chave correta definida no Login ('qhub_currentUser')
    const usuarioLogado = localStorage.getItem('qhub_currentUser');
    
    if (!usuarioLogado) {
        alert("Acesso negado! Você precisa fazer login.");
        window.location.href = "../index.html"; // Manda de volta pro login
        return; // Para o código aqui
    }

    // Transforma o texto do localStorage de volta em Objeto JS
    const usuarioObj = JSON.parse(usuarioLogado);


    // ============================================================
    // 2. PREENCHER DADOS DO CABEÇALHO -- CORRIGIDO
    // ============================================================
    // Preenche o "Olá, Usuário"
    const spanNome = document.getElementById('nome-usuario');
    
    // ATENÇÃO: No cadastro você salvou como 'name', aqui estava 'nome'. Ajustei para 'name'.
    if (spanNome) spanNome.innerText = usuarioObj.name; 

    // Preenche o "Empresa: X"
    const spanEmpresa = document.getElementById('nome-empresa');
    if (spanEmpresa) spanEmpresa.innerText = usuarioObj.razaoSocial || "Minha Empresa";


    // ============================================================
    // 3. CARREGAR DADOS DO "BANCO" (LocalStorage)
    // ============================================================
    const fornecedores = JSON.parse(localStorage.getItem('fornecedoresQhub')) || [];
    const produtos = JSON.parse(localStorage.getItem('produtosQhub')) || [];


    // ============================================================
    // 4. ATUALIZAR OS CARDS (Resumo/KPIs)
    // ============================================================
    
    // Card 1: Total de Fornecedores
    const elTotalFornecedores = document.getElementById('total-fornecedores');
    if(elTotalFornecedores) elTotalFornecedores.innerText = fornecedores.length;

    // Card 2: Total de Produtos
    const elTotalProdutos = document.getElementById('total-produtos');
    if(elTotalProdutos) elTotalProdutos.innerText = produtos.length;

    // Card 3: Valor Total em Estoque (Preço x Quantidade)
    let valorTotal = 0;
    
    produtos.forEach(produto => {
        // Multiplica o preço pela quantidade em estoque
        const totalItem = parseFloat(produto.preco) * parseInt(produto.estoque);
        valorTotal += totalItem;
    });

    // Formatação bonita para Dinheiro (R$ 1.000,00)
    const valorFormatado = valorTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const elValorEstoque = document.getElementById('valor-estoque');
    if(elValorEstoque) elValorEstoque.innerText = valorFormatado;


    // ============================================================
    // 5. PREENCHER A TABELA (Últimos Produtos)
    // ============================================================
    const tabelaCorpo = document.getElementById('tabela-corpo');
    
    if (tabelaCorpo) {
        tabelaCorpo.innerHTML = ""; // Limpa o "Carregando..."

        if (produtos.length === 0) {
            tabelaCorpo.innerHTML = "<tr><td colspan='5' style='text-align:center'>Nenhum produto cadastrado.</td></tr>";
        } else {
            // Pega os últimos 5 produtos cadastrados
            const ultimosProdutos = produtos.slice().reverse().slice(0, 5);

            ultimosProdutos.forEach(prod => {
                const row = document.createElement('tr');
                
                // Monta o HTML da linha
                row.innerHTML = `
                    <td>${prod.nome}</td>
                    <td>${prod.categoria}</td>
                    <td>R$ ${parseFloat(prod.preco).toFixed(2)}</td>
                    <td>${prod.estoque} un.</td>
                    <td>${prod.fornecedorNome || '-'}</td>
                `;
                
                tabelaCorpo.appendChild(row);
            });
        }
    }

    // ============================================================
    // 6. FUNÇÃO DE SAIR (LOGOUT) -- MELHORADO
    // ============================================================
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault(); 
            
            if(confirm("Deseja realmente sair?")) {
                // Remove a sessão atual para efetivar o logout
                localStorage.removeItem('qhub_currentUser');
                
                // Redireciona para o login
                window.location.href = "../index.html";
            }
        });
    }
});