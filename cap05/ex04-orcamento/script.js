// Orçamento do mês: quanto sobra, ou quanto falta, depois de
// três gastos.

// Perguntas.
const renda = Number(prompt("Renda do mês?"));
const aluguel = Number(prompt("Gasto com aluguel?"));
const mercado = Number(prompt("Gasto com mercado?"));
const transporte = Number(prompt("Gasto com transporte?"));
const sobra = renda - aluguel - mercado - transporte;

// Resultado. A renda cancelada, vazia ou com vírgula não passa
// de "maior que zero": vira 0 ou NaN no Number.
// Um gasto cancelado vira 0 e é aceito: um mês sem
// transporte existe.
const rendaValida = renda > 0;
if (!rendaValida) {
  console.log("A renda precisa ser um número maior que zero.");
} else if (Number.isNaN(sobra)) {
  console.log("Algum gasto não é um número.");
} else if (sobra < 0) {
  console.log(`Faltam ${0 - sobra} reais.`);
} else if (sobra === 0) {
  console.log("A renda foi toda usada.");
} else {
  console.log(`Sobram ${sobra} reais.`);
}
