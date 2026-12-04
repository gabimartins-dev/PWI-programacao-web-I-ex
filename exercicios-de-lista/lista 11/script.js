const campo = document.getElementById("tarefa");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

function atualizarContador() {
  contador.textContent = lista.children.length;
}

function enviarTarefa() {
  const texto = campo.value.trim();

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center";
  li.appendChild(document.createTextNode(texto));

  const botao = document.createElement("button");
  botao.className = "btn-close";
  botao.addEventListener("click", function (evento) {
    evento.stopPropagation(); // não deixa o clique "subir" até o <li>
    li.remove();
    atualizarContador();
  });
  li.appendChild(botao);

  li.addEventListener("click", function () {
    li.classList.toggle("riscar");
  });

  lista.appendChild(li);
  campo.value = "";
  campo.focus();
  atualizarContador();
}

function limparTudo() {
  lista.innerHTML = "";
  campo.value = "";
  atualizarContador();
}

document.getElementById("enviar").addEventListener("click", enviarTarefa);
document.getElementById("limpar").addEventListener("click", limparTudo);
campo.addEventListener("keydown", function (e) {
  if (e.key === "Enter") enviarTarefa();
});