// Soma os itens do array.
function calcularSoma(lista) {
  let soma = 0;
  for (let i = 1; i < lista.length; i++) {
    soma += lista[i];
  }
  return soma;
}

console.log(calcularSoma([8, 5, 9]));
