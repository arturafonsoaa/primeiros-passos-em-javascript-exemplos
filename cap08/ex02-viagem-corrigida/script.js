// O custo de uma viagem de carro: combustível e pedágios.

// Quantos reais de combustível, com o preço do litro.
function calcularCombustivel(distancia, consumo, preco) {
  const litros = distancia / consumo;
  return litros * preco;
}

// O custo total: o combustível mais os pedágios.
function calcularCusto(distancia, pedagios) {
  const combustivel = calcularCombustivel(distancia, 12, 6);
  return combustivel + pedagios;
}

// Escreve o custo, com duas casas decimais.
function mostrarCusto(distancia, pedagios) {
  const custo = calcularCusto(distancia, pedagios);
  console.log(`${distancia} km: ${custo.toFixed(2)} reais`);
}

// A parte principal: 300 km, com 45 reais de pedágio.
mostrarCusto(300, 45);
