const taxaDeEntrega = 8;

function calcularTotalComEntrega(compra) {
  return compra + taxaDeEntrega;
}

console.log(calcularTotalComEntrega(50));
