// As tarefas do dia, cada uma com o título e se já foi feita.
const tarefas = [
  { titulo: "Pagar a conta de luz", feita: true },
  { titulo: "Comprar pão", feita: false },
  { titulo: "Ligar para a escola", feita: false }
];

// Devolve true se a tarefa ainda não foi feita.
function ehPendente(tarefa) {
  return !tarefa.feita;
}

// A parte principal: a primeira tarefa que falta fazer.
const proxima = tarefas.find(ehPendente);
if (proxima === undefined) {
  console.log("Nada pendente.");
} else {
  console.log(`Próxima: ${proxima.titulo}`);
}
