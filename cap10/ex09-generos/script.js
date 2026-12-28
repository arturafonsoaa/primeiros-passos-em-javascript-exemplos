// Os filmes de uma lista, cada um com o título e o gênero.
const filmes = [
  { titulo: "A viagem", genero: "drama" },
  { titulo: "Noite sem fim", genero: "suspense" },
  { titulo: "O farol", genero: "drama" },
  { titulo: "A última testemunha", genero: "suspense" },
  { titulo: "A casa vazia", genero: "terror" },
  { titulo: "Sinal de alerta", genero: "suspense" }
];

// Quantos filmes há de cada gênero, num objeto com uma
// propriedade para cada gênero.
function contarPorGenero(lista) {
  const contagem = {};
  for (const filme of lista) {
    if (contagem[filme.genero] === undefined) {
      contagem[filme.genero] = 0;
    }
    contagem[filme.genero]++;
  }
  return contagem;
}
