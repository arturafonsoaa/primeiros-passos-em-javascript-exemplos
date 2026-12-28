// A turma em duas listas na página: os aprovados e os que ficaram
// abaixo de 7.
const turma = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5.5 },
  { nome: "Carla", nota: 9.5 },
  { nome: "Davi", nota: 6 },
  { nome: "Elisa", nota: 7 }
];

// Devolve true se o aluno foi aprovado, com 7 ou mais.
function ehAprovado(aluno) {
  return aluno.nota >= 7;
}

// Devolve true se o aluno ficou abaixo de 7.
function ehReprovado(aluno) {
  return aluno.nota < 7;
}

// Desenha os alunos da lista dentro do elemento recebido, um <li>
// por aluno. Com a lista vazia, um <li> só, com o aviso.
function desenharLista(elemento, lista) {
  elemento.textContent = "";
  if (lista.length === 0) {
    const aviso = document.createElement("li");
    aviso.textContent = "Nenhum aluno.";
    elemento.append(aviso);
  }
  for (const aluno of lista) {
    const linha = document.createElement("li");
    linha.textContent = `${aluno.nome}: ${aluno.nota}`;
    elemento.append(linha);
  }
}

// A parte principal: as duas listas ao abrir a página.
const aprovados = document.querySelector("#aprovados");
const abaixo = document.querySelector("#abaixo");
desenharLista(aprovados, turma.filter(ehAprovado));
desenharLista(abaixo, turma.filter(ehReprovado));
