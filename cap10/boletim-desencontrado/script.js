// Boletim da turma: a média, a maior e a menor nota, quantos
// alunos ficaram acima da média e quem foi aprovado.

// A turma. O mesmo índice nos dois arrays é o mesmo aluno.
const nomes = ["Ana", "Bruno", "Carla", "Davi", "Elisa"];
const notas = [8, 5.5, 9.5, 6, 7];

// A nota do Fábio, sem o nome dele.
notas.push(10);

// Soma os itens do array.
function calcularSoma(lista) {
  let soma = 0;
  for (const item of lista) {
    soma += item;
  }
  return soma;
}

// A média dos itens do array.
function calcularMedia(lista) {
  return calcularSoma(lista) / lista.length;
}

// O maior item do array.
function acharMaior(lista) {
  let maior = lista[0];
  for (const item of lista) {
    if (item > maior) {
      maior = item;
    }
  }
  return maior;
}

// O menor item do array.
function acharMenor(lista) {
  let menor = lista[0];
  for (const item of lista) {
    if (item < menor) {
      menor = item;
    }
  }
  return menor;
}

// Quantos itens do array são maiores que o limite.
function contarAcimaDe(lista, limite) {
  let quantos = 0;
  for (const item of lista) {
    if (item > limite) {
      quantos++;
    }
  }
  return quantos;
}

// Os nomes de quem tirou 7 ou mais, num array novo. Os dois
// arrays andam juntos: o mesmo índice é o mesmo aluno.
function listarAprovados(nomes, notas) {
  const aprovados = [];
  for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 7) {
      aprovados.push(nomes[i]);
    }
  }
  return aprovados;
}

// A parte principal.
if (notas.length === 0) {
  console.log("Nenhuma nota.");
} else {
  const media = calcularMedia(notas);
  const maior = acharMaior(notas);
  const menor = acharMenor(notas);
  const nomeDaMaior = nomes[notas.indexOf(maior)];
  const nomeDaMenor = nomes[notas.indexOf(menor)];
  const aprovados = listarAprovados(nomes, notas);
  console.log(`Média da turma: ${media.toFixed(1)}`);
  console.log(`Maior nota: ${maior} (${nomeDaMaior})`);
  console.log(`Menor nota: ${menor} (${nomeDaMenor})`);
  console.log(`Acima da média: ${contarAcimaDe(notas, media)}`);
  console.log(`Aprovados: ${aprovados.join(", ")}`);
}
