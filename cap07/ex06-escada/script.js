// Devolve o texto repetido tantas vezes quanto o número pede.
function repetirTexto(texto, vezes) {
  let resultado = "";
  for (let i = 1; i <= vezes; i++) {
    resultado += texto;
  }
  return resultado;
}

// Desenha uma escada de asteriscos, um degrau por linha.
function desenharEscada(degraus) {
  for (let linha = 1; linha <= degraus; linha++) {
    console.log(repetirTexto("*", linha));
  }
}
