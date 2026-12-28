// Diz se o dia está quente ou frio, pela temperatura.
function classificarTemperatura(graus) {
  if (graus >= 30) {
    return "calor";
  } else if (graus >= 20) {
    return "agradável";
  } else if (graus >= 10) {
    return "frio";
  } else {
    return "muito frio";
  }
}

// A parte principal: a temperatura de hoje.
const graus = 5;
console.log(`Hoje: ${classificarTemperatura(graus)}`);
