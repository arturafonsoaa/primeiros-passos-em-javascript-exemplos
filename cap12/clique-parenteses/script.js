// O boletim da turma, desenhado na página a partir do array.

// A turma do capítulo 10: cada aluno é um objeto.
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

// Cria o <li> de um aluno, com a classe abaixo quando a nota é
// menor que 7. Devolve o <li>, ainda fora da página.
function criarLinha(aluno) {
  const linha = document.createElement("li");
  linha.textContent = `${aluno.nome}: ${aluno.nota}`;
  if (ehReprovado(aluno)) {
    linha.classList.add("abaixo");
  }
  return linha;
}

// Desenha o boletim e o resumo a partir da lista de alunos.
function desenharTurma(lista) {
  const boletim = document.querySelector("#boletim");
  boletim.textContent = "";
  for (const aluno of lista) {
    boletim.append(criarLinha(aluno));
  }
  const abaixo = lista.filter(ehReprovado).length;
  const resumo = document.querySelector("#resumo");
  resumo.textContent =
    `${lista.length} alunos, ${abaixo} abaixo de 7.`;
}

// Ouvinte do clique no botão: por enquanto, só avisa no console.
function avisarClique() {
  console.log("O botão foi clicado.");
}

// A parte principal: o boletim ao abrir a página e o botão à
// espera do clique.
desenharTurma(turma);
const acrescentar = document.querySelector("#acrescentar");
acrescentar.addEventListener("click", avisarClique());
console.log("A parte principal terminou.");
