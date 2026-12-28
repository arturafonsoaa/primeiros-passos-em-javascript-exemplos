// Os pontos de um jogo de cinco fases: a primeira vale 10,
// e cada fase vale o dobro da anterior.
let valor = 10;
let pontos = 0;
for (let fase = 1; fase <= 5; fase++) {
  valor *= 2;
  console.log("fase:", fase, "valor:", valor);
  pontos += valor;
}
console.log(`Pontos: ${pontos}`);
