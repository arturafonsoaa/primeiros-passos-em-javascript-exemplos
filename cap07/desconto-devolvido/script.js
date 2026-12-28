// Desconto da loja: 10% a partir de 200 reais, 5% a partir
// de 100, nada abaixo disso.
function calcularDesconto(compra) {
  if (compra >= 200) {
    return compra * 10 / 100;
  } else if (compra >= 100) {
    return compra * 5 / 100;
  } else {
    return 0;
  }
}

const compra = 150;
const total = compra - calcularDesconto(compra);
console.log(`Total: ${total} reais.`);
