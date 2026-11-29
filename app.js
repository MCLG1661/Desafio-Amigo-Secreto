let listaAmigos = [];

// Função para adicionar novo amigo
function adicionarAmigo() {
    const nomeInput = document.getElementById('amigo');
    const generoSelect = document.getElementById('generoAmigo');
    const nome = nomeInput.value.trim();
    const genero = generoSelect.value;

    if (nome === '') {
        alert('Por favor, insira um nome válido.');
        return;
    }

    listaAmigos.push({
        nome: nome,
        genero: genero
    });

    atualizarLista();
    nomeInput.value = '';
    nomeInput.focus();
}

// Função para remover um amigo específico
function removerAmigo(index) {
    const amigoRemovido = listaAmigos[index].nome;
    if (confirm(`Remover "${amigoRemovido}" da lista?`)) {
        listaAmigos.splice(index, 1);
        atualizarLista();
        
        // Limpa o resultado se estiver mostrando o amigo removido
        document.getElementById('resultado').innerHTML = '';
    }
}

// Função para limpar toda a lista
function limparLista() {
    if (listaAmigos.length === 0) {
        alert('A lista já está vazia.');
        return;
    }

    if (confirm('Tem certeza que deseja limpar TODOS os itens da lista?')) {
        listaAmigos = [];
        atualizarLista();
        document.getElementById('resultado').innerHTML = '';
    }
}

// Função para atualizar a exibição da lista
function atualizarLista() {
    const listaElement = document.getElementById('listaAmigos');
    listaElement.innerHTML = '';

    if (listaAmigos.length === 0) {
        listaElement.innerHTML = '<li class="empty-message">Nenhum amigo adicionado ainda</li>';
        return;
    }

    listaAmigos.forEach((pessoa, index) => {
        const li = document.createElement('li');
        li.className = 'list-item';
        
        const span = document.createElement('span');
        span.textContent = `${pessoa.nome} (${pessoa.genero === 'feminino' ? 'Amiga' : 'Amigo'})`;
        
        const removeBtn = document.createElement('button');
        removeBtn.textContent = '×';
        removeBtn.className = 'remove-btn';
        removeBtn.onclick = () => removerAmigo(index);
        removeBtn.title = 'Remover este amigo';
        removeBtn.setAttribute('aria-label', `Remover ${pessoa.nome}`);
        
        li.appendChild(span);
        li.appendChild(removeBtn);
        listaElement.appendChild(li);
    });
}

// Função para sortear
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert('Adicione pelo menos um participante antes de sortear.');
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const sorteado = listaAmigos[indiceAleatorio];
    const termo = sorteado.genero === 'feminino' ? 'Amiga secreta' : 'Amigo secreto';

    const legenda = document.createElement('p');
    legenda.textContent = `O(a) ${termo} é:`;
    const nome = document.createElement('p');
    nome.className = 'result-name';
    nome.textContent = sorteado.nome;
    document.getElementById('resultado').replaceChildren(legenda, nome);
}

// Evento para adicionar com Enter
document.getElementById('amigo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        adicionarAmigo();
    }
});

// Inicializa a lista vazia
atualizarLista();
