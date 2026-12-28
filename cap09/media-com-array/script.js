// Média das notas: guarda cada nota num array.

// Pergunta uma nota até a resposta valer. Devolve a nota, ou
// null quando a pessoa aperta Cancelar.
function perguntarNota() {
  let nota = 0;
  let notaValida = false;
  while (!notaValida) {
    const resposta = prompt("Nota de 0 a 10? Cancelar termina.");
    if (resposta === null) {
      return null;
    }
    nota = Number(resposta);
    notaValida =
      resposta.trim() !== "" &&
      nota >= 0 &&
      nota <= 10;
    if (!notaValida) {
      console.log("A nota precisa ser um número de 0 a 10.");
    }
  }
  return nota;
}

// A parte principal: guarda as notas até a pessoa terminar.
const notas = [];
let notaDaVez = perguntarNota();
while (notaDaVez !== null) {
  notas.push(notaDaVez);
  notaDaVez = perguntarNota();
}
console.log(notas);
