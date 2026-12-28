// A conta do restaurante, com os 10% do serviço.

// O serviço: 10% do consumo.
function calcularServico(consumo) {
  return (consumo * 10 / 100).toFixed(2);
}

// O total: o consumo mais o serviço.
function calcularTotal(consumo) {
  return consumo + calcularServico(consumo);
}

// Escreve a conta, com duas casas decimais.
function mostrarConta(consumo) {
  const servico = calcularServico(consumo);
  const total = calcularTotal(consumo);
  console.log("total:", total, typeof total);
  console.log(`Serviço: ${servico} reais`);
  console.log(`Total: ${total.toFixed(2)} reais`);
}

// A parte principal: um consumo de 120 reais.
mostrarConta(120);
