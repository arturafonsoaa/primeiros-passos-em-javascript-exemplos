// Escreve um cumprimento na página quando o botão é clicado.
function escreverCumprimento() {
  const mensagem = document.querySelector("#mensagem");
  mensagem.textContent = "Olá, Ana.";
}

const cumprimentar = document.querySelector("#cumprimentar");
cumprimentar.addEventListener("Click", escreverCumprimento());
