document.getElementById('form-login').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio padrão do formulário

    // 1. Pegar os valores que o usuário digitou
    const emailDigitado = document.getElementById('email').value;
    const senhaDigitada = document.getElementById('senha').value;

    // 2. Buscar a LISTA de usuários (chave 'qhub_users' definida no cadastro)
    // Se não tiver nada, retorna um array vazio []
    const listaUsuarios = JSON.parse(localStorage.getItem('qhub_users')) || [];

    // 3. Procurar dentro da lista se existe alguém com esse email E senha
    // O método .find() varre a lista item por item
    const usuarioEncontrado = listaUsuarios.find(user => 
        user.email === emailDigitado && user.senha === senhaDigitada
    );

    // 4. Verificar o resultado
    if (usuarioEncontrado) {
        alert(`Bem-vindo de volta, ${usuarioEncontrado.name}!`);
        
        // IMPORTANTE: Salvar quem é o usuário logado agora
        // Isso permite que o Dashboard saiba o nome e as permissões de quem entrou
        localStorage.setItem('qhub_currentUser', JSON.stringify(usuarioEncontrado));

        // Redirecionar para o dashboard
        window.location.href = "pages/dashboard.html";
    } else {
        // Se o .find() retornar undefined, significa que não achou ninguém
        alert("E-mail ou senha incorretos!");
        
        // Dica visual: deixa a borda vermelha (opcional)
        document.getElementById('email').style.borderColor = "red";
        document.getElementById('senha').style.borderColor = "red";
    }
});