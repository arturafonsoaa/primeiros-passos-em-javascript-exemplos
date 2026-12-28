// Converte uma temperatura de Celsius para Fahrenheit.
function converterParaFahrenheit(celsius) {
  return celsius * 9 / 5 + 32;
}

// Mostra a conversão numa frase.
function mostrarConversao(celsius) {
  const fahrenheit = converterParaFahrenheit(celsius);
  console.log(`${celsius} °C = ${fahrenheit} °F`);
}

mostrarConversao(37);
mostrarConversao(0);
mostrarConversao(100);
