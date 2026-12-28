// A turma do boletim, num array de objetos: cada aluno é um
// objeto, com o nome e a nota juntos.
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

// Devolve true se o aluno tirou 10.
function ehNotaDez(aluno) {
  return aluno.nota === 10;
}

// O aluno com esse nome, ou undefined se não houver nenhum.
function procurarAluno(lista, nome) {
  for (const aluno of lista) {
    if (aluno.nome === nome) {
      return aluno;
    }
  }
  return undefined;
}

// Desconto da loja do capítulo 7: 10% a partir de 200 reais,
// 5% a partir de 100, nada abaixo disso.
function calcularDesconto(compra) {
  let percentual = 0;
  if (compra >= 200) {
    percentual = 10;
  } else if (compra >= 100) {
    percentual = 5;
  }
  return compra * percentual / 100;
}
