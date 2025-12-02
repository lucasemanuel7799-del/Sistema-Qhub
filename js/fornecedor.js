document.addEventListener('DOMContentLoaded', () => {

    // ============================================================
    // 1. VERIFICAÇÃO DE SEGURANÇA (Obrigatório em todas as páginas)
    // ============================================================
    const usuarioLogado = localStorage.getItem('qhub_currentUser');
    
    if (!usuarioLogado) {
        alert("Acesso negado! Você precisa fazer login.");
        window.location.href = "../index.html"; // Volta para o login
        return; // Para a execução do código aqui
    }

    // ============================================================
    // 2. INTEGRAÇÃO AUTOMÁTICA DE CEP (ViaCEP)
    // ============================================================
    const inputCep = document.getElementById('cep');
    
    if (inputCep) {
        inputCep.addEventListener('blur', () => {
            // Remove tudo que não é número para validar
            let cep = inputCep.value.replace(/\D/g, '');

            if (cep.length === 8) {
                // Mostra que está carregando (opcional, visual)
                document.getElementById('logradouro').value = "...";
                
                fetch(`https://viacep.com.br/ws/${cep}/json/`)
                    .then(res => res.json())
                    .then(data => {
                        if (!data.erro) {
                            // Preenche os campos automaticamente
                            document.getElementById('logradouro').value = data.logradouro;
                            document.getElementById('bairro').value = data.bairro;
                            document.getElementById('cidade').value = data.localidade;
                            document.getElementById('estado').value = data.uf; 
                            
                            // Joga o foco para o número (para o usuário digitar logo em seguida)
                            document.getElementById('numero').focus();
                        } else {
                            alert("CEP não encontrado.");
                            document.getElementById('logradouro').value = "";
                        }
                    })
                    .catch(() => alert("Erro ao buscar CEP. Verifique sua internet."));
            }
        });
    }

    // ============================================================
    // 3. LÓGICA DE SALVAR O FORMULÁRIO
    // ============================================================
    const form = document.getElementById('form-cadastro-fornecedor');

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); 

            // A. Capturar os valores dos inputs
            const cnpjDigitado = document.getElementById('cnpj').value;

            // B. Pegar a lista existente no LocalStorage
            let listaFornecedores = JSON.parse(localStorage.getItem('fornecedoresQhub')) || [];

            // C. Verificar se o CNPJ já existe (Anti-Duplicidade)
            const fornecedorExiste = listaFornecedores.find(f => f.cnpj === cnpjDigitado);
            if (fornecedorExiste) {
                alert("Erro: Este CNPJ já está cadastrado no sistema!");
                document.getElementById('cnpj').style.borderColor = "red";
                return; // Para aqui e não salva
            }

            // D. Criar o objeto do novo fornecedor
            const novoFornecedor = {
                id: Date.now(), // Gera um ID único baseado no tempo atual
                razaoSocial: document.getElementById('razao-social').value,
                nomeFantasia: document.getElementById('nome-fantasia').value,
                cnpj: cnpjDigitado,
                inscEstadual: document.getElementById('insc-estadual').value,
                contato: document.getElementById('nome-contato').value,
                telefone: document.getElementById('telefone').value,
                email: document.getElementById('email').value,
                endereco: {
                    cep: document.getElementById('cep').value,
                    logradouro: document.getElementById('logradouro').value,
                    numero: document.getElementById('numero').value,
                    complemento: document.getElementById('complemento').value,
                    bairro: document.getElementById('bairro').value,
                    cidade: document.getElementById('cidade').value,
                    estado: document.getElementById('estado').value
                }
            };

            // E. Salvar na lista e atualizar o LocalStorage
            listaFornecedores.push(novoFornecedor);
            localStorage.setItem('fornecedoresQhub', JSON.stringify(listaFornecedores));

            // F. Sucesso e Redirecionamento
            alert('Fornecedor cadastrado com sucesso!');
            
            // Pergunta se quer cadastrar produtos agora ou voltar pro dashboard
            if(confirm("Deseja cadastrar produtos para este fornecedor agora?")) {
                window.location.href = "produto.html"; 
            } else {
                window.location.href = "dashboard.html";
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

/* =======================================================
   FUNÇÕES DE MÁSCARA (Globais)
   Elas precisam estar fora para o HTML oninput="mascaraX(this)" funcionar
   ======================================================= */

// --- CNPJ (00.000.000/0000-00) ---
function mascaraCNPJ(input) {
    let value = input.value;
    value = value.replace(/\D/g, ""); // Remove letras
    if (value.length > 14) value = value.slice(0, 14); // Limita tamanho

    value = value.replace(/^(\d{2})(\d)/, "$1.$2");
    value = value.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
    value = value.replace(/\.(\d{3})(\d)/, ".$1/$2");
    value = value.replace(/(\d{4})(\d)/, "$1-$2");

    input.value = value;
}

// --- TELEFONE ( (00) 00000-0000 ) ---
function mascaraTelefone(input) {
    let value = input.value;
    value = value.replace(/\D/g, ""); 
    if (value.length > 11) value = value.slice(0, 11);

    value = value.replace(/^(\d{2})(\d)/g, "($1) $2"); 
    value = value.replace(/(\d)(\d{4})$/, "$1-$2");    

    input.value = value;
}

// --- CEP ( 00000-000 ) ---
function mascaraCEP(input) {
    let value = input.value;
    value = value.replace(/\D/g, ""); 
    if (value.length > 8) value = value.slice(0, 8);

    value = value.replace(/^(\d{5})(\d)/, "$1-$2"); 

    input.value = value;
}