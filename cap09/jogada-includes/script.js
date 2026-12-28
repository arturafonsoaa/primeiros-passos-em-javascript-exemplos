// Pergunta a jogada até ela valer. Devolve um dos itens do array
// jogadas, ou null se a pessoa cancelar.
function perguntarJogada(jogadas) {
  let jogada = "";
  let jogadaValida = false;
  while (!jogadaValida) {
    const resposta = prompt("Pedra, papel ou tesoura?");
    if (resposta === null) {
      return null;
    }
    jogada = resposta.trim().toLowerCase();
    jogadaValida = jogadas.includes(jogada);
    if (!jogadaValida) {
      console.log(
        "Jogada inválida: use pedra, papel ou tesoura."
      );
    }
  }
  return jogada;
}

// Sorteia um dos itens do array jogadas.
function sortearJogada(jogadas) {
  const sorteio = Math.floor(Math.random() * jogadas.length);
  return jogadas[sorteio];
}
