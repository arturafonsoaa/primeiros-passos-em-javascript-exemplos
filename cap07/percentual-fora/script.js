function calcularDesconto(compra) {
  let percentual = 0;
  if (compra >= 200) {
    percentual = 10;
  } else if (compra >= 100) {
    percentual = 5;
  }
  return compra * percentual / 100;
}

console.log(calcularDesconto(250));
console.log(percentual);
