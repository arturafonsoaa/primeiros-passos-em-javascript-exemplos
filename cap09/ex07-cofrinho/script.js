// O cofrinho de verdade: quanto foi guardado em cada semana. A
// semana 1 está no índice 0.
const guardados = [10, 0, 25, 15];

// Soma os itens do array.
function calcularSoma(lista) {
  let soma = 0;
  for (const item of lista) {
    soma += item;
  }
  return soma;
}

// O maior item do array.
function acharMaior(lista) {
  let maior = lista[0];
  for (const item of lista) {
    if (item > maior) {
      maior = item;
    }
  }
  return maior;
}

// A parte principal.
const maior = acharMaior(guardados);
const semana = guardados.indexOf(maior) + 1;
console.log(`Total: ${calcularSoma(guardados)} reais`);
console.log(`Maior: semana ${semana}, com ${maior} reais`);
