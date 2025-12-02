document.addEventListener('DOMContentLoaded', () => {

    // 1. Preenche o select de estados assim que a página carrega
    popularEstados();

    // 2. Configura o formulário
    const form = document.querySelector('form');

    if (form) {
        form.addEventListener('submit', (event) => {
            event.preventDefault(); // Impede recarregar a página

            // Pega os valores dos campos
            const nome = document.getElementById('nome').value;
            const sobrenome = document.getElementById('sobrenome').value;
            const email = document.getElementById('email').value;
            const senha = document.getElementById('senha').value;
            const confirmaSenha = document.getElementById('confirma_senha').value;
            const razaoSocial = document.getElementById('razao_social').value;
            const cnpj = document.getElementById('cnpj').value;
            const cpf = document.getElementById('cpf').value;
            const estado = document.getElementById('estado').value;

            // Verifica se as senhas batem
            if (senha !== confirmaSenha) {
                alert("Erro: As senhas não conferem!");
                document.getElementById('senha').style.borderColor = "red";
                document.getElementById('confirma_senha').style.borderColor = "red";
                return;
            }

            // --- INTEGRAÇÃO COM O SISTEMA DE USUÁRIOS (ADMIN) ---
            // Em vez de salvar um único 'usuarioQhub', vamos adicionar à lista 'qhub_users'
            // Assim esse usuário novo vai aparecer na sua tabela de Usuários!

            const users = JSON.parse(localStorage.getItem('qhub_users')) || [];

            // Gera um ID novo
            const maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;

            const novoUsuario = {
                id: maxId + 1,
                name: `${nome} ${sobrenome}`, // Junta nome e sobrenome
                email: email,
                role: 'Admin', // Quem se cadastra sozinho vira Admin (ou mude se preferir)
                razaoSocial: razaoSocial,
                cnpj: cnpj,
                cpf: cpf,
                estado: estado,
                senha: senha // (Apenas para fins didáticos, não faça isso em produção real)
            };

            // Adiciona na lista e salva
            users.push(novoUsuario);
            localStorage.setItem('qhub_users', JSON.stringify(users));

            alert("Conta criada com sucesso! Redirecionando para o login...");
            window.location.href = "../index.html";
        });
    }
});

// --- FUNÇÕES DE MÁSCARA (CPF e CNPJ) ---
// Elas são chamadas pelo oninput="mascara...(this)" no HTML

function mascaraCPF(input) {
    let value = input.value;

    // Remove tudo que não é número
    value = value.replace(/\D/g, "");

    // Limita tamanho (caso o maxlength do HTML falhe)
    if (value.length > 11) value = value.slice(0, 11);

    // Aplica a formatação (000.000.000-00)
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d)/, "$1.$2");
    value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    input.value = value;
}

function mascaraCNPJ(input) {
    let value = input.value;

    // Remove tudo que não é número
    value = value.replace(/\D/g, "");

    // Limita tamanho
    if (value.length > 14) value = value.slice(0, 14);

    // Aplica a formatação (00.000.000/0000-00)
    value = value.replace(/^(\d{2})(\d)/, "$1.$2");
    value = value.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
    value = value.replace(/\.(\d{3})(\d)/, ".$1/$2");
    value = value.replace(/(\d{4})(\d)/, "$1-$2");

    input.value = value;
}

// --- FUNÇÃO DE ESTADOS ---
function popularEstados() {
    const selectEstado = document.getElementById('estado');
    if (!selectEstado) return; // Se não achar o select, para a função

    const estados = [
        { sigla: '', nome: 'Selecione o estado' },
        { sigla: 'AC', nome: 'Acre' }, { sigla: 'AL', nome: 'Alagoas' }, { sigla: 'AP', nome: 'Amapá' },
        { sigla: 'AM', nome: 'Amazonas' }, { sigla: 'BA', nome: 'Bahia' }, { sigla: 'CE', nome: 'Ceará' },
        { sigla: 'DF', nome: 'Distrito Federal' }, { sigla: 'ES', nome: 'Espírito Santo' }, { sigla: 'GO', nome: 'Goiás' },
        { sigla: 'MA', nome: 'Maranhão' }, { sigla: 'MT', nome: 'Mato Grosso' }, { sigla: 'MS', nome: 'Mato Grosso do Sul' },
        { sigla: 'MG', nome: 'Minas Gerais' }, { sigla: 'PA', nome: 'Pará' }, { sigla: 'PB', nome: 'Paraíba' },
        { sigla: 'PR', nome: 'Paraná' }, { sigla: 'PE', nome: 'Pernambuco' }, { sigla: 'PI', nome: 'Piauí' },
        { sigla: 'RJ', nome: 'Rio de Janeiro' }, { sigla: 'RN', nome: 'Rio Grande do Norte' }, { sigla: 'RS', nome: 'Rio Grande do Sul' },
        { sigla: 'RO', nome: 'Rondônia' }, { sigla: 'RR', nome: 'Roraima' }, { sigla: 'SC', nome: 'Santa Catarina' },
        { sigla: 'SP', nome: 'São Paulo' }, { sigla: 'SE', nome: 'Sergipe' }, { sigla: 'TO', nome: 'Tocantins' }
    ];

    estados.forEach(estado => {
        const option = document.createElement('option');
        option.value = estado.sigla;
        option.textContent = estado.nome;
        selectEstado.appendChild(option);
    });
}