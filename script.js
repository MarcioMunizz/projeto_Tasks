// Selecionando os elementos do HTML
const visor = document.getElementById('numero-tasks');
const btnResetar = document.getElementById('btn-resetar');
const inputTarefa = document.getElementById('nova-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');
const listaTarefas = document.getElementById('lista-tarefas');

let contador = 0;

// Função para adicionar uma nova tarefa na lista
btnAdicionar.addEventListener('click', function() {
    const textoDaTarefa = inputTarefa.value;

    // Só adiciona se o campo não estiver vazio
    if (textoDaTarefa.trim() !== "") {
        
        // 1. Cria um elemento <li> no HTML
        const li = document.createElement('li');
        li.classList.add('tarefa-item');
        li.textContent = textoDaTarefa + " "; // Adiciona o texto que você digitou
        

        // 2. Cria o botão de concluir para essa tarefa específica
        const btnConcluir = document.createElement('button');
        btnConcluir.textContent = '✔️ Concluir';
        btnConcluir.classList.add('btn-concluir');

        // 3. O que acontece quando clica no "✔️ Concluir"
        btnConcluir.addEventListener('click', function() {
            li.classList.add('concluida'); // Adiciona a classe CSS que risca o texto
            
            // Aumenta o contador e atualiza a tela
            contador++;
            visor.textContent = contador;
        });

        // 4. Junta o botão dentro da <li>, e a <li> dentro da <ul>
        li.appendChild(btnConcluir);
        listaTarefas.appendChild(li);

        // 5. Limpa o campo de texto para você digitar a próxima
        inputTarefa.value = "";
    }
});

// Função para resetar tudo
btnResetar.addEventListener('click', function() {
    contador = 0; 
    visor.textContent = contador; 
    listaTarefas.innerHTML = ""; // Apaga todas as tarefas da lista no HTML
});