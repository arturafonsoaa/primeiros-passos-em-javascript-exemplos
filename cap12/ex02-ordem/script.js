// Em que ordem as linhas aparecem no console?
console.log("1. O programa começou.");

function responder() {
  console.log("2. O botão foi clicado.");
}

const botao = document.querySelector("#botao");
console.log("3. O botão foi encontrado.");
botao.addEventListener("click", responder);
console.log("4. O programa terminou.");
