// O jogo de adivinhar do capítulo 6, na página. Cada envio do
// formulário faz o papel de uma volta do laço.

// O estado: o número secreto, as tentativas que valeram, se a
// pessoa já acertou e a dica que a página mostra.
let numeroSecreto = 0;
let tentativas = 0;
let acertou = false;
let dica = "";

// Um número sorteado de 1 a 100.
function sortearNumero() {
  return Math.floor(Math.random() * 100) + 1;
}

// Desenha a dica e a contagem de tentativas a partir do estado.
function desenharJogo() {
  document.querySelector("#dica").textContent = dica;
  const contagem = document.querySelector("#contagem");
  contagem.textContent = `Tentativas: ${tentativas}`;
}

// Põe o estado no começo de uma partida e desenha o jogo.
function comecarJogo() {
  numeroSecreto = sortearNumero();
  // numeroSecreto = 42; // linha de teste
  tentativas = 0;
  acertou = false;
  dica = "Adivinhe o número, de 1 a 100.";
  desenharJogo();
}

// A dica para um palpite que vale.
function darDica(palpite) {
  if (palpite > numeroSecreto) {
    return `Mais baixo que ${palpite}.`;
  } else if (palpite < numeroSecreto) {
    return `Mais alto que ${palpite}.`;
  } else if (tentativas === 1) {
    return "Você acertou em 1 tentativa.";
  }
  return `Você acertou em ${tentativas} tentativas.`;
}

// Ouvinte do envio do formulário: uma volta do jogo.
function tentarPalpite(evento) {
  evento.preventDefault();
  if (acertou) {
    return;
  }
  const campoPalpite = document.querySelector("#campoPalpite");
  const palpite = Number(campoPalpite.value);
  const palpiteValido = campoPalpite.value.trim() !== "" &&
    palpite >= 1 && palpite <= 100;
  if (palpiteValido) {
    tentativas++;
    acertou = palpite === numeroSecreto;
    dica = darDica(palpite);
  } else {
    dica = "Digite um número de 1 a 100.";
  }
  desenharJogo();
  campoPalpite.value = "";
  campoPalpite.focus();
}

// A parte principal: a primeira partida, o formulário e o botão
// do novo jogo.
comecarJogo();
const formulario = document.querySelector("#formulario");
formulario.addEventListener("submit", tentarPalpite);
const novoJogo = document.querySelector("#novoJogo");
novoJogo.addEventListener("click", comecarJogo);
