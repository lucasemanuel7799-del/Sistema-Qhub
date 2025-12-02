// ... (Variáveis globais continuam iguais) ...
const modal = document.getElementById('userModal');
const userForm = document.getElementById('userForm');
const tableBody = document.getElementById('userTableBody');
const modalTitle = document.getElementById('modalTitle');

// --- 1. LOCALSTORAGE ---
function getUsersDB() {
    return JSON.parse(localStorage.getItem('qhub_users')) || [];
}

function setUsersDB(lista) {
    localStorage.setItem('qhub_users', JSON.stringify(lista));
}

// --- 2. CARREGAR TABELA (Com a nova coluna ID) ---
function loadUsers() {
    const users = getUsersDB();
    tableBody.innerHTML = '';

    if (users.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align:center">Nenhum usuário encontrado.</td></tr>';
        return;
    }

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.id}</td> <td>${user.name}</td>
            <td>${user.email}</td>
            <td><span class="badge">${user.role}</span></td>
            <td>
                <button class="action-btn edit" onclick="editUser(${user.id})">
                    <span class="material-icons">edit</span>
                </button>
                <button class="action-btn delete" onclick="deleteUser(${user.id})">
                    <span class="material-icons">delete</span>
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// --- 3. SALVAR (Lógica de ID Sequencial) ---
userForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = document.getElementById('userId').value;
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;
    const role = document.getElementById('userRole').value;

    let users = getUsersDB();

    if (id) {
        // --- EDITAR ---
        const index = users.findIndex(u => u.id == id);
        if (index !== -1) {
            // Mantém o ID antigo, só muda os dados
            users[index] = { id: Number(id), name, email, role };
        }
    } else {
        // --- CRIAR NOVO (Lógica Sequencial) ---
        
        // 1. Pega todos os IDs existentes
        // 2. Acha o maior número. Se não tiver ninguém, o maior é 0.
        // 3. Soma +1.
        const maxId = users.length > 0 ? Math.max(...users.map(u => u.id)) : 0;
        const nextId = maxId + 1;

        const newUser = {
            id: nextId, // ID Sequencial (1, 2, 3...)
            name,
            email,
            role
        };
        users.push(newUser);
    }

    setUsersDB(users);
    closeModal();
    loadUsers();
});

// ... (O resto das funções editUser, deleteUser, openModal permanecem iguais) ...
// Copie as funções editUser, deleteUser, openModal e closeModal do código anterior aqui para baixo
// Caso não tenha salvo, me avise que mando o código completo novamente.

window.editUser = function(id) {
    const users = getUsersDB();
    const user = users.find(u => u.id == id);
    if (user) {
        document.getElementById('userId').value = user.id;
        document.getElementById('userName').value = user.name;
        document.getElementById('userEmail').value = user.email;
        document.getElementById('userRole').value = user.role;
        modalTitle.innerText = 'Editar Usuário';
        openModal();
    }
}

window.deleteUser = function(id) {
    if (confirm("Tem certeza que deseja excluir o usuário #" + id + "?")) {
        let users = getUsersDB();
        users = users.filter(u => u.id != id);
        setUsersDB(users);
        loadUsers();
    }
}

window.openModal = function() { modal.classList.add('active'); }
window.closeModal = function() { 
    modal.classList.remove('active'); 
    userForm.reset(); 
    document.getElementById('userId').value = ''; 
    modalTitle.innerText = 'Novo Usuário'; 
}
modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
loadUsers();