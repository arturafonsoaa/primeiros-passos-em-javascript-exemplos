// Pergunta a idade e diz quantos anos faltam para os 100.
const resposta = prompt("Quantos anos você tem?");
const idade = Number(resposta);
if (Number.isNaN(idade)) {
  console.log("Digite a idade em números.");
} else {
  console.log(`Faltam ${100 - idade} anos para os 100.`);
}
