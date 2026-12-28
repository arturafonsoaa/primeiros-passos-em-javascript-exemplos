// Devolve true se a nota aprova, de 7 para cima.
function ehAprovada(nota) {
  return nota >= 7;
}

const notas = [8, 5.5, 9.5, 6, 7];
const aprovadas = notas.filter(ehAprovada());
console.log(aprovadas);
