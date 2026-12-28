// Em quantos meses alguém junta um valor, guardando 150 reais
// por mês, sem juros.
const porMes = 150;
const meta = Number(prompt("Quanto você quer juntar?"));

// Um mês por volta, até o guardado chegar à meta. Com uma meta
// de zero, negativa ou que não é número, a condição já começa
// false, e o laço não roda.
let guardado = 0;
let meses = 0;
while (guardado < meta) {
  guardado += porMes;
  meses++;
}

// Como a renda do capítulo 4: "maior que zero" recusa também
// o NaN de uma resposta que não é número.
const metaValida = meta > 0;
if (!metaValida) {
  console.log("O valor precisa ser um número maior que zero.");
} else if (meses === 1) {
  console.log(`Em 1 mês você junta ${guardado} reais.`);
} else {
  console.log(`Em ${meses} meses você junta ${guardado} reais.`);
}
