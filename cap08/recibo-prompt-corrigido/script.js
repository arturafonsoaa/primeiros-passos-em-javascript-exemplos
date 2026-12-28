// Desconto da loja: 10% a partir de 200 reais, 5% a partir
// de 100, nada abaixo disso.
function calcularDesconto(compra) {
  let percentual = 0;
  if (compra >= 200) {
    percentual = 10;
  } else if (compra >= 100) {
    percentual = 5;
  }
  return compra * percentual / 100;
}

// O total a pagar: a compra menos o desconto.
function calcularTotal(compra) {
  return compra - calcularDesconto(compra);
}

// Mostra o recibo de uma compra, com duas casas decimais.
function mostrarRecibo(compra) {
  const desconto = calcularDesconto(compra);
  const total = calcularTotal(compra);
  console.log(`Compra: ${compra.toFixed(2)} reais`);
  console.log(`Desconto: ${desconto.toFixed(2)} reais`);
  console.log(`Total: ${total.toFixed(2)} reais`);
}

// A parte principal: o recibo da compra que a pessoa digitar.
mostrarRecibo(Number(prompt("Valor da compra?")));
