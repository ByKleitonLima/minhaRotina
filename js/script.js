let listElement = document.querySelector("#app ul");
let inputElement = document.querySelector("#app input");
let buttonElement = document.querySelector("#app button");
let semTarefasElement = document.querySelector(".semTarefas");
let contadorElement = document.querySelector(".value-left p");
let concluidasElement = document.querySelector(".value-right p");

let tarefas = [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function carregarTarefas() {
    const salvas = localStorage.getItem("tarefas");
    if (!salvas) return;
    try {
        const parsed = JSON.parse(salvas);
        if (Array.isArray(parsed)) {
            tarefas = parsed.map((t) =>
                typeof t === "string" ? { text: t, done: false } : t
            );
        }
    } catch (e) {
        console.error("Erro ao carregar tarefas do localStorage", e);
    }
}

function renderTarefas() {

    listElement.innerHTML = "";

    contadorElement.innerText = tarefas.length;
    concluidasElement.innerText = tarefas.filter((t) => t.done).length;

    if (tarefas.length === 0) {
        semTarefasElement.style.display = "flex";
    } else {
        semTarefasElement.style.display = "none";
    }

    tarefas.forEach((todo, index) => {

        let liElement = document.createElement("li");
        liElement.classList.add("tarefa");
        if (todo.done) liElement.classList.add("concluida");

        let check = document.createElement("input");
        check.type = "checkbox";
        check.checked = !!todo.done;
        check.onchange = function () {
            tarefas[index].done = check.checked;
            salvarTarefas();
            renderTarefas();
        };

        let span = document.createElement("span");
        span.innerText = todo.text;

        let btnDelete = document.createElement("button");
        btnDelete.innerText = "🗑️";

        btnDelete.onclick = function () {
            tarefas.splice(index, 1);
            salvarTarefas();
            renderTarefas();
        };

        liElement.appendChild(check);
        liElement.appendChild(span);
        liElement.appendChild(btnDelete);

        listElement.appendChild(liElement);
    });
}

function adicionarTarefa() {
    if (inputElement.value === "") {
        alert("Digite alguma tarefa");
        return false;
    } else {
        let novaTarefa = inputElement.value.trim();
        if (!novaTarefa) {
            alert("Digite alguma tarefa");
            return false;
        }

        tarefas.push({ text: novaTarefa, done: false });
        inputElement.value = "";
        salvarTarefas();
        renderTarefas();
    }
}

buttonElement.onclick = adicionarTarefa;
carregarTarefas();
renderTarefas();
