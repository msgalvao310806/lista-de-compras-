const input = document.getElementById("iteminput");
const botao = document.getElementById("addbtn");
const lista = document.getElementById("lista");

function adicionarItem() {
  const texto = input.value;

  if (texto === "") {
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  const remover = document.createElement("span");

  span.innerText = texto;
  remover.innerText = "❌";
  remover.classList.add("remove");

  
  span.addEventListener("click", function () {
    li.classList.toggle("comprado");
  });

  
  remover.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(remover);
  lista.appendChild(li);

  input.value = "";
}


botao.addEventListener("click", adicionarItem);

input.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    adicionarItem();
  }
});
