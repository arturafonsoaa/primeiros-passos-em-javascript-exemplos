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

// Desenha o boletim e o resumo a partir da lista de alunos.
function desenharTurma(lista) {
  const boletim = document.querySelector("#boletim");
  boletim.textContent = "";
  for (let i = 0; i < lista.length; i++) {
    boletim.append(criarLinha(lista[i], i));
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
  desenharTurma(turma);
  campoNome.value = "";
  campoNota.value = "";
  campoNome.focus();
}

// Ouvinte do botão "Remover" de cada linha: tira da turma o aluno
// do índice guardado no botão e desenha o boletim de novo.
function removerAluno(evento) {
  const indice = Number(evento.target.dataset.indice);
  turma.splice(indice, 1);
  desenharTurma(turma);
}

// A parte principal: o boletim ao abrir a página e o formulário à
// espera do envio.
desenharTurma(turma);
const formulario = document.querySelector("#formulario");
formulario.addEventListener("submit", acrescentarAluno);
