// O boletim da turma, desenhado na página a partir do array.

// O estado tem duas partes: a turma e o filtro escolhido, que
// pode ser "todos", "aprovados" ou "abaixo".
let filtro = "todos";
const turma = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5.5 },
  { nome: "Carla", nota: 9.5 },
  { nome: "Davi", nota: 6 },
  { nome: "Elisa", nota: 7 }
];

// Devolve true se o aluno ficou abaixo de 7.
function ehReprovado(aluno) {
  return aluno.nota < 7;
}

// Devolve true se o aluno aparece com esse filtro.
function passaNoFiltro(aluno, escolha) {
  if (escolha === "aprovados") {
    return !ehReprovado(aluno);
  } else if (escolha === "abaixo") {
    return ehReprovado(aluno);
  }
  return true;
}

// A média das notas dos alunos.
function calcularMedia(lista) {
  let soma = 0;
  for (const aluno of lista) {
    soma += aluno.nota;
  }
  return soma / lista.length;
}

// Cria o <li> de um aluno, com a classe abaixo quando a nota é
// menor que 7 e um botão que remove o aluno. Devolve o <li>,
// ainda fora da página.
function criarLinha(aluno, indice) {
  const linha = document.createElement("li");
  linha.textContent = `${aluno.nome}: ${aluno.nota} `;
  if (ehReprovado(aluno)) {
    linha.classList.add("abaixo");
  }
  const botao = document.createElement("button");
  botao.textContent = "Remover";
  botao.dataset.indice = indice;
  botao.addEventListener("click", removerAluno);
  linha.append(botao);
  return linha;
}

// Desenha o boletim, só com os alunos que passam no filtro, e o
// resumo da turma inteira. O índice de cada botão é o do aluno na
// lista inteira, e não a posição dele na página.
function desenharTurma(lista, escolha) {
  const boletim = document.querySelector("#boletim");
  boletim.textContent = "";
  for (let i = 0; i < lista.length; i++) {
    if (passaNoFiltro(lista[i], escolha)) {
      boletim.append(criarLinha(lista[i], i));
    }
  }
  const resumo = document.querySelector("#resumo");
  if (lista.length === 0) {
    resumo.textContent = "Nenhum aluno.";
  } else {
    const media = calcularMedia(lista).toFixed(1);
    const abaixo = lista.filter(ehReprovado).length;
    resumo.textContent = `Alunos: ${lista.length}. ` +
      `Média: ${media}. Abaixo de 7: ${abaixo}.`;
  }
}

// O aviso para o que a pessoa digitou, ou "" se o aluno pode
// entrar na turma.
function conferirAluno(nome, textoDaNota) {
  const nota = Number(textoDaNota);
  const notaValida =
    textoDaNota.trim() !== "" && nota >= 0 && nota <= 10;
  if (nome.trim() === "") {
    return "Digite o nome do aluno.";
  }
  if (!notaValida) {
    return "A nota precisa ser um número de 0 a 10.";
  }
  return "";
}

// Ouvinte do envio do formulário: confere o que a pessoa digitou,
// acrescenta o aluno, desenha o boletim de novo e deixa os campos
// prontos para o próximo aluno.
function acrescentarAluno(evento) {
  evento.preventDefault();
  const campoNome = document.querySelector("#campoNome");
  const campoNota = document.querySelector("#campoNota");
  const aviso = document.querySelector("#aviso");
  const problema =
    conferirAluno(campoNome.value, campoNota.value);
  aviso.textContent = problema;
  if (problema !== "") {
    return;
  }
  const nome = campoNome.value.trim();
  const nota = Number(campoNota.value);
  turma.push({ nome: nome, nota: nota });
  desenharTurma(turma, filtro);
  campoNome.value = "";
  campoNota.value = "";
  campoNome.focus();
}

// Ouvinte do botão "Remover" de cada linha: tira da turma o aluno
// do índice guardado no botão e desenha o boletim de novo.
function removerAluno(evento) {
  const indice = Number(evento.target.dataset.indice);
  turma.splice(indice, 1);
  desenharTurma(turma, filtro);
}

// Ouvintes dos três botões do filtro.
function mostrarTodos() {
  filtro = "todos";
  desenharTurma(turma, filtro);
}

function mostrarAprovados() {
  filtro = "aprovados";
  desenharTurma(turma, filtro);
}

function mostrarAbaixo() {
  filtro = "abaixo";
  desenharTurma(turma, filtro);
}

// A parte principal: o boletim ao abrir a página e o formulário à
// espera do envio.
desenharTurma(turma, filtro);
const formulario = document.querySelector("#formulario");
formulario.addEventListener("submit", acrescentarAluno);
const todos = document.querySelector("#todos");
todos.addEventListener("click", mostrarTodos);
const aprovados = document.querySelector("#aprovados");
aprovados.addEventListener("click", mostrarAprovados);
const abaixo = document.querySelector("#abaixo");
abaixo.addEventListener("click", mostrarAbaixo);
