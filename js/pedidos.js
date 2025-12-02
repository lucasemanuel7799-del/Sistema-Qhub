document.addEventListener('DOMContentLoaded', () => {
    
    // ============================================================
    // 1. VERIFICAÇÃO DE SEGURANÇA (CORRIGIDA)
    // ============================================================
    // Antes estava 'usuarioQhub', mudamos para 'qhub_currentUser'
    const usuarioLogado = localStorage.getItem('qhub_currentUser');
    
    if (!usuarioLogado) {
        alert("Acesso negado! Você precisa fazer login.");
        window.location.href = "../index.html";
        return;
    }

    // Se chegou aqui, está logado. Carrega a tabela.
    carregarTabela();
});

function carregarTabela() {
    // 2. Carregar Produtos do LocalStorage
    const produtos = JSON.parse(localStorage.getItem('produtosQhub')) || [];
    const tabelaCorpo = document.getElementById('lista-pedidos-corpo');

    if (!tabelaCorpo) return; // Segurança caso o ID mude no HTML

    tabelaCorpo.innerHTML = ""; // Limpa a tabela

    // 3. Verifica se tem produtos
    if (produtos.length === 0) {
        tabelaCorpo.innerHTML = "<tr><td colspan='8' style='text-align:center'>Nenhum registro encontrado.</td></tr>";
        return;
    }

    // 4. Preencher a tabela
    produtos.forEach(prod => {
        const row = document.createElement('tr');

        // Lógica de Datas e Status
        const hoje = new Date();
        hoje.setHours(0,0,0,0);
        
        let dataEntregaObj = null;
        if(prod.datas && prod.datas.entrega) {
            const dataEntregaParts = prod.datas.entrega.split('-'); 
            dataEntregaObj = new Date(dataEntregaParts[0], dataEntregaParts[1] - 1, dataEntregaParts[2]);
        }

        let statusTexto = "Desconhecido";
        let corStatus = "gray";

        if (dataEntregaObj) {
            if (dataEntregaObj < hoje) {
                statusTexto = "✅ Entregue";
                corStatus = "green";
            } else if (dataEntregaObj.getTime() === hoje.getTime()) {
                statusTexto = "🚚 Chega Hoje";
                corStatus = "blue";
            } else {
                statusTexto = "⏳ Em Pedido";
                corStatus = "orange";
            }
        }

        function formatarData(dataString) {
            if(!dataString) return "-";
            const partes = dataString.split('-');
            return `${partes[2]}/${partes[1]}/${partes[0]}`;
        }

        row.innerHTML = `
            <td>${prod.nome}</td>
            <td>${prod.fornecedorNome || '-'}</td>
            <td>R$ ${parseFloat(prod.preco).toFixed(2)}</td>
            <td style="text-align: center;">${prod.estoque}</td>
            <td style="text-align: center;">${formatarData(prod.datas ? prod.datas.envio : '')}</td>
            <td style="text-align: center;">${formatarData(prod.datas ? prod.datas.entrega : '')}</td>
            <td style="font-weight: bold; color: ${corStatus}; text-align: center;">
                ${statusTexto}
            </td>
            <td style="text-align: center;">
                <button onclick="deletarProduto(${prod.id})" style="background:none; border:none; cursor:pointer; color:red; font-weight:bold;">
                    🗑️ Excluir
                </button>
            </td>
        `;

        tabelaCorpo.appendChild(row);
    });
}

// --- FUNÇÃO DE DELETAR (GLOBAL) ---
window.deletarProduto = function(id) {
    if (confirm("Tem certeza que deseja excluir este produto?")) {
        
        let produtos = JSON.parse(localStorage.getItem('produtosQhub')) || [];

        // Filtra removendo o item com o ID selecionado
        const novaLista = produtos.filter(produto => produto.id !== id);

        localStorage.setItem('produtosQhub', JSON.stringify(novaLista));

        alert("Produto excluído com sucesso!");
        carregarTabela(); 
    }
};