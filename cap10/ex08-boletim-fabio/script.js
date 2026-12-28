// Boletim da turma, com cada aluno num objeto: a média, a maior
// e a menor nota, quantos ficaram acima da média e os aprovados.

// A turma.
const turma = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5.5 },
  { nome: "Carla", nota: 9.5 },
  { nome: "Davi", nota: 6 },
  { nome: "Elisa", nota: 7 },
  { nome: "Fábio", nota: 10 }
];

// A média das notas dos alunos.
function calcularMedia(lista) {
  let soma = 0;
  for (const aluno of lista) {
    soma += aluno.nota;
  }
  return soma / lista.length;
}

// O aluno com a maior nota; num empate, o que vem primeiro.
function acharAlunoDaMaiorNota(lista) {
  let escolhido = lista[0];
  for (const aluno of lista) {
    if (aluno.nota > escolhido.nota) {
      escolhido = aluno;
    }
  }
  return escolhido;
}

// O aluno com a menor nota; num empate, o que vem primeiro.
function acharAlunoDaMenorNota(lista) {
  let escolhido = lista[0];
  for (const aluno of lista) {
    if (aluno.nota < escolhido.nota) {
      escolhido = aluno;
    }
  }
  return escolhido;
}

// Quantos alunos tiraram mais que o limite.
function contarAcimaDe(lista, limite) {
  let quantos = 0;
  for (const aluno of lista) {
    if (aluno.nota > limite) {
      quantos++;
    }
  }
  return quantos;
}

// Devolve true se o aluno foi aprovado, com 7 ou mais.
function ehAprovado(aluno) {
  return aluno.nota >= 7;
}

// Os nomes dos alunos aprovados, num array novo.
function listarAprovados(lista) {
  const nomes = [];
  for (const aluno of lista.filter(ehAprovado)) {
    nomes.push(aluno.nome);
  }
  return nomes;
}

// A parte principal.
if (turma.length === 0) {
  console.log("Nenhuma nota.");
} else {
  const media = calcularMedia(turma);
  const maior = acharAlunoDaMaiorNota(turma);
  const menor = acharAlunoDaMenorNota(turma);
  const aprovados = listarAprovados(turma);
  console.log(`Média da turma: ${media.toFixed(1)}`);
  console.log(`Maior nota: ${maior.nota} (${maior.nome})`);
  console.log(`Menor nota: ${menor.nota} (${menor.nome})`);
  console.log(`Acima da média: ${contarAcimaDe(turma, media)}`);
  console.log(`Aprovados: ${aprovados.join(", ")}`);
}
