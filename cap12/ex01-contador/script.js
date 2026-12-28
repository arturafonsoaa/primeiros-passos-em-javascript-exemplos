// Um contador com três botões: +1, -1 e Zerar.

// O estado: a contagem de agora.
let cliques = 0;

// Escreve a contagem na página.
function desenharContador(valor) {
  const contagem = document.querySelector("#contagem");
  contagem.textContent = `Cliques: ${valor}`;
}

// Ouvinte do botão +1.
function somarUm() {
  cliques++;
  desenharContador(cliques);
}

// Ouvinte do botão -1.
function subtrairUm() {
  cliques--;
  desenharContador(cliques);
}

// Ouvinte do botão Zerar.
function zerarContador() {
  cliques = 0;
  desenharContador(cliques);
}

// A parte principal: a contagem ao abrir e os três botões à
// espera do clique.
desenharContador(cliques);
const mais = document.querySelector("#mais");
mais.addEventListener("click", somarUm);
const menos = document.querySelector("#menos");
menos.addEventListener("click", subtrairUm);
const zerar = document.querySelector("#zerar");
zerar.addEventListener("click", zerarContador);
