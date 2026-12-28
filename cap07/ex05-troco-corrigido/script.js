// O troco de uma compra: o valor pago menos o valor da compra.
function calcularTroco(valorPago, valorDaCompra) {
  return valorPago - valorDaCompra;
}

const valorDaCompra = 70;
const valorPago = 100;
const troco = calcularTroco(valorPago, valorDaCompra);
console.log(`Troco: ${troco} reais.`);
