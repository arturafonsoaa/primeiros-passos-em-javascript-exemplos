let nota = 0;
let notaValida = false;
while (!notaValida) {
  const resposta = prompt("Nota da prova, de 0 a 10?");
  if (resposta === null) {
    break;
  }
  nota = Number(resposta);
  notaValida = resposta.trim() !== "" && nota >= 0 && nota <= 10;
  if (!notaValida) {
    console.log("A nota precisa ser um número de 0 a 10.");
  }
}
if (notaValida) {
  console.log(`Nota registrada: ${nota}.`);
} else {
  console.log("Você desistiu de informar a nota.");
}
