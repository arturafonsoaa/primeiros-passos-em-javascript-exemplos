function calcularPreco(quantidade, precoUnitario) {
  return quantidade * precoUnitario;
}

function mostrarPreco(quantidade, precoUnitario) {
  console.log(`Total: ${quantidade * precoUnitario}`);
}

const calculado = calcularPreco(3, 2);
const mostrado = mostrarPreco(3, 2);
console.log(calculado, mostrado);
