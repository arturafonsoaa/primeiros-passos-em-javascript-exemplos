// Os contatos, cada um com o endereço num objeto próprio.
const contatos = [
  {
    nome: "Ana",
    endereco: { cidade: "Recife", estado: "PE" }
  },
  {
    nome: "Bia",
    endereco: { cidade: "Natal", estado: "RN" }
  },
  {
    nome: "Caio",
    endereco: { cidade: "Recife", estado: "PE" }
  }
];

// Devolve true se o contato mora em Recife.
function ehDeRecife(contato) {
  return contato.endereco.cidade === "Recife";
}

// Os contatos que moram na cidade, num array novo.
function filtrarPorCidade(lista, cidade) {
  const daCidade = [];
  for (const contato of lista) {
    if (contato.endereco.cidade === cidade) {
      daCidade.push(contato);
    }
  }
  return daCidade;
}

// A parte principal: quem mora em Recife, com o filter.
for (const contato of contatos.filter(ehDeRecife)) {
  console.log(contato.nome);
}
