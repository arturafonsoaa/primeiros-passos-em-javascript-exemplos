// A turma, numerada, um aluno por linha.
const turma = [
  { nome: "Ana", nota: 8 },
  { nome: "Bruno", nota: 5.5 },
  { nome: "Carla", nota: 9.5 }
];

for (let i = 0; i <= turma.length; i++) {
  console.log(`${i + 1}. ${turma[i].nome}: ${turma[i].nota}`);
}
