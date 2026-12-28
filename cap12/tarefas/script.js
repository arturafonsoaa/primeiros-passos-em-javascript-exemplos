// Lista de tarefas: acrescentar, marcar como feita e remover.

// O plano: o estado, os eventos e quem desenha.
// - o estado: o array tarefas, com o título de cada tarefa e se
//   ela já foi feita;
// - o envio do formulário: uma tarefa nova no fim do array;
// - o "Feita" ou o "Desfazer" de uma linha: o feita da tarefa
//   passa ao contrário;
// - o "Remover" de uma linha: a tarefa sai do array;
// - depois de cada mudança, a desenharTarefas desenha a lista e o
//   resumo de novo.

// O estado: as tarefas, na ordem em que entraram.
const tarefas = [
  { titulo: "Pagar a conta de luz", feita: true },
  { titulo: "Comprar pão", feita: false },
  { titulo: "Ligar para a escola", feita: false }
];

// Devolve true se a tarefa ainda não foi feita.
function ehPendente(tarefa) {
  return !tarefa.feita;
}

// O texto do resumo para uma lista de tarefas.
function descreverResumo(lista) {
  const faltam = lista.filter(ehPendente).length;
  if (lista.length === 0) {
    return "Nenhuma tarefa.";
  } else if (faltam === 0) {
    return "Tudo feito.";
  } else if (faltam === 1) {
    return `Falta 1 de ${lista.length} tarefas.`;
  }
  return `Faltam ${faltam} de ${lista.length} tarefas.`;
}

// Cria o <li> de uma tarefa, com a classe feita quando é o caso e
// os dois botões, cada um com o índice da tarefa. Devolve o <li>,
// ainda fora da página.
function criarLinha(tarefa, indice) {
  const linha = document.createElement("li");
  linha.textContent = `${tarefa.titulo} `;
  const marcar = document.createElement("button");
  if (tarefa.feita) {
    linha.classList.add("feita");
    marcar.textContent = "Desfazer";
  } else {
    marcar.textContent = "Feita";
  }
  marcar.dataset.indice = indice;
  marcar.addEventListener("click", marcarTarefa);
  const remover = document.createElement("button");
  remover.textContent = "Remover";
  remover.dataset.indice = indice;
  remover.addEventListener("click", removerTarefa);
  linha.append(marcar);
  linha.append(remover);
  return linha;
}

// Desenha a lista e o resumo a partir das tarefas.
function desenharTarefas(lista) {
  const listaDeTarefas =
    document.querySelector("#listaDeTarefas");
  listaDeTarefas.textContent = "";
  for (let i = 0; i < lista.length; i++) {
    listaDeTarefas.append(criarLinha(lista[i], i));
  }
  const resumo = document.querySelector("#resumo");
  resumo.textContent = descreverResumo(lista);
}

// Ouvinte do envio do formulário: acrescenta a tarefa digitada.
function acrescentarTarefa(evento) {
  evento.preventDefault();
  const campoTarefa = document.querySelector("#campoTarefa");
  const aviso = document.querySelector("#aviso");
  const titulo = campoTarefa.value.trim();
  if (titulo === "") {
    aviso.textContent = "Escreva a tarefa.";
    campoTarefa.focus();
    return;
  }
  aviso.textContent = "";
  tarefas.push({ titulo: titulo, feita: false });
  desenharTarefas(tarefas);
  campoTarefa.value = "";
  campoTarefa.focus();
}

// Ouvinte do "Feita" e do "Desfazer": inverte o feita da tarefa.
function marcarTarefa(evento) {
  const indice = Number(evento.target.dataset.indice);
  const tarefa = tarefas[indice];
  tarefa.feita = !tarefa.feita;
  desenharTarefas(tarefas);
}

// Ouvinte do "Remover": tira a tarefa da lista.
function removerTarefa(evento) {
  const indice = Number(evento.target.dataset.indice);
  tarefas.splice(indice, 1);
  desenharTarefas(tarefas);
}

// A parte principal: a lista ao abrir a página e o formulário à
// espera do envio.
desenharTarefas(tarefas);
const formulario = document.querySelector("#formulario");
formulario.addEventListener("submit", acrescentarTarefa);
