// Desconto da loja: 10% a partir de 200 reais, 5% a partir
// de 100, nada abaixo disso. Esta versão tem um erro.
function calcularDesconto(compra) {
  let percentual = 0;
  if (compra >= 100) {
    percentual = 5;
  } else if (compra >= 200) {
    percentual = 10;
  }
  return compra * percentual / 100;
}
