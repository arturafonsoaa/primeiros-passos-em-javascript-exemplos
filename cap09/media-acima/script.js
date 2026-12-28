// Média das notas: guarda as notas e mostra as que ficaram
// acima da média.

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

// Soma os itens do array.
function calcularSoma(lista) {
  let soma = 0;
  for (const item of lista) {
    soma += item;
  }
  return soma;
}

// Os itens maiores que o limite, num array novo.
function filtrarAcimaDe(lista, limite) {
  const acima = [];
  for (const item of lista) {
    if (item > limite) {
      acima.push(item);
    }
  }
  return acima;
}

// A parte principal: guarda as notas até a pessoa terminar.
const notas = [];
let notaDaVez = perguntarNota();
while (notaDaVez !== null) {
  notas.push(notaDaVez);
  notaDaVez = perguntarNota();
}
if (notas.length === 0) {
  console.log("Nenhuma nota.");
} else {
  const media = calcularSoma(notas) / notas.length;
  console.log(`Média: ${media}`);
  console.log(`Acima da média: ${filtrarAcimaDe(notas, media)}`);
}
