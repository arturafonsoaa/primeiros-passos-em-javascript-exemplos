// Pedra, papel e tesoura, melhor de cinco: rodadas contra o
// computador até alguém vencer três. O empate não conta, e o
// Cancelar encerra a partida. Recarregue a página para jogar
// outra.
//
// O plano:
// 1. Perguntar a jogada da pessoa até ela valer.
// 2. Sortear a jogada do computador.
// 3. Decidir quem venceu a rodada.
// 4. Mostrar o resultado da rodada e o placar.
// 5. Repetir até alguém chegar a três vitórias.
// 6. Mostrar como a partida terminou.

// Pergunta a jogada até ela valer. Devolve "pedra", "papel" ou
// "tesoura", ou null se a pessoa cancelar.
function perguntarJogada() {
  let jogada = "";
  let jogadaValida = false;
  while (!jogadaValida) {
    const resposta = prompt("Pedra, papel ou tesoura?");
    if (resposta === null) {
      return null;
    }
    jogada = resposta.trim().toLowerCase();
    jogadaValida =
      jogada === "pedra" ||
      jogada === "papel" ||
      jogada === "tesoura";
    if (!jogadaValida) {
      console.log(
        "Jogada inválida: use pedra, papel ou tesoura."
      );
    }
  }
  return jogada;
}

// Sorteia a jogada do computador.
function sortearJogada() {
  // Linha de teste: sem as barras, o computador joga sempre
  // tesoura. Troque a jogada para percorrer a tabela de casos.
  // return "tesoura";
  const sorteio = Math.floor(Math.random() * 3);
  if (sorteio === 0) {
    return "pedra";
  } else if (sorteio === 1) {
    return "papel";
  } else {
    return "tesoura";
  }
}

// Decide quem venceu a rodada. Devolve "empate", "pessoa" ou
// "computador".
function decidirVencedor(jogada, jogadaDoComputador) {
  const pessoaVenceu =
    (jogada === "pedra" && jogadaDoComputador === "tesoura") ||
    (jogada === "tesoura" && jogadaDoComputador === "papel") ||
    (jogada === "papel" && jogadaDoComputador === "pedra");
  if (jogada === jogadaDoComputador) {
    return "empate";
  } else if (pessoaVenceu) {
    return "pessoa";
  } else {
    return "computador";
  }
}

// Mostra as duas jogadas e quem venceu a rodada.
function mostrarResultado(jogada, jogadaDoComputador, vencedor) {
  const jogadas =
    `Você: ${jogada}. Computador: ${jogadaDoComputador}.`;
  console.log(jogadas);
  if (vencedor === "empate") {
    console.log("Empate.");
  } else if (vencedor === "pessoa") {
    console.log("Você venceu a rodada.");
  } else {
    console.log("O computador venceu a rodada.");
  }
}

// A parte principal: uma rodada por volta, até alguém chegar a
// três vitórias.
let vitoriasDaPessoa = 0;
let vitoriasDoComputador = 0;
while (vitoriasDaPessoa < 3 && vitoriasDoComputador < 3) {
  const jogada = perguntarJogada();
  if (jogada === null) {
    break;
  }
  const jogadaDoComputador = sortearJogada();
  const vencedor = decidirVencedor(jogada, jogadaDoComputador);
  mostrarResultado(jogada, jogadaDoComputador, vencedor);
  if (vencedor === "pessoa") {
    vitoriasDaPessoa++;
  } else if (vencedor === "computador") {
    vitoriasDoComputador++;
  }
  const placar = `${vitoriasDaPessoa} x ${vitoriasDoComputador}`;
  console.log(`Placar: você ${placar} computador.`);
}

// O fim da partida: alguém chegou a três, ou a pessoa desistiu.
if (vitoriasDaPessoa === 3) {
  console.log("Você venceu a partida.");
} else if (vitoriasDoComputador === 3) {
  console.log("O computador venceu a partida.");
} else {
  console.log("Você desistiu da partida.");
}
