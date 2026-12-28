// Pedra, papel e tesoura: uma rodada contra o computador.
// Recarregue a página para jogar outra.

// Jogada da pessoa. O Cancelar devolve null, que vira a
// string vazia para o trim funcionar e a jogada ser recusada.
let resposta = prompt("Pedra, papel ou tesoura?");
if (resposta === null) {
  resposta = "";
}
const jogada = resposta.trim().toLowerCase();

// A jogada vale?
const jogadaValida =
  jogada === "pedra" ||
  jogada === "papel" ||
  jogada === "tesoura";

// Jogada do computador: 0, 1 ou 2, sorteado.
const sorteio = Math.floor(Math.random() * 3);
let jogadaDoComputador;
if (sorteio === 0) {
  jogadaDoComputador = "pedra";
} else if (sorteio === 1) {
  jogadaDoComputador = "papel";
} else {
  jogadaDoComputador = "tesoura";
}
// Linha de teste: sem as barras, o computador joga sempre
// tesoura. Troque a jogada para percorrer a tabela de casos.
// jogadaDoComputador = "tesoura";

// Quem ganhou. A jogada inválida vem primeiro, porque nada
// depois dela faz sentido; o else são as vitórias do
// computador, o que sobra depois dos empates e das vitórias
// da pessoa.
const placar =
  `Você: ${jogada}. Computador: ${jogadaDoComputador}.`;
if (!jogadaValida) {
  console.log("Jogada inválida: use pedra, papel ou tesoura.");
} else if (jogada === jogadaDoComputador) {
  console.log(placar);
  console.log("Empate.");
} else if (
  (jogada === "pedra" && jogadaDoComputador === "tesoura") ||
  (jogada === "tesoura" && jogadaDoComputador === "papel") ||
  (jogada === "papel" && jogadaDoComputador === "pedra")
) {
  console.log(placar);
  console.log("Você venceu.");
} else {
  console.log(placar);
  console.log("O computador venceu.");
}
