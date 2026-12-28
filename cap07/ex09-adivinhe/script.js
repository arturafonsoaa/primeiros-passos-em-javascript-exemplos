// Adivinhe o número, em funções: o programa sorteia um número
// de 1 a 100, e a pessoa tenta adivinhar. A cada palpite
// errado, a pergunta seguinte diz se o número é mais alto ou
// mais baixo. Recarregue a página para jogar outra partida.
//
// O plano:
// 1. Sortear o número secreto.
// 2. Perguntar um palpite até ele valer, ou até a pessoa
//    desistir.
// 3. Contar a tentativa e comparar o palpite com o segredo.
// 4. Se errou, montar a dica da próxima pergunta e voltar ao
//    passo 2.
// 5. Mostrar como a partida terminou.

// Sorteia um número inteiro de minimo a maximo.
function sortearNumero(minimo, maximo) {
  const quantidade = maximo - minimo + 1;
  return Math.floor(Math.random() * quantidade) + minimo;
}

// Pergunta um número de minimo a maximo até a resposta valer.
// Devolve o número, ou null se a pessoa cancelar.
function perguntarNumero(pergunta, minimo, maximo) {
  let texto = pergunta;
  let numero = 0;
  let numeroValido = false;
  while (!numeroValido) {
    const resposta = prompt(texto);
    if (resposta === null) {
      return null;
    }
    numero = Number(resposta);
    numeroValido =
      resposta.trim() !== "" &&
      numero >= minimo &&
      numero <= maximo;
    if (!numeroValido) {
      texto = `Digite um número de ${minimo} a ${maximo}.`;
    }
  }
  return numero;
}

// O texto da próxima pergunta, com a dica.
function montarDica(palpite, segredo) {
  if (palpite < segredo) {
    return `Mais alto que ${palpite}. Seu palpite?`;
  } else {
    return `Mais baixo que ${palpite}. Seu palpite?`;
  }
}

// A parte principal: o número secreto e a partida.
let segredo = sortearNumero(1, 100);
// Linha de teste: sem as barras, o número é sempre 42.
// segredo = 42;

let tentativas = 0;
let acertou = false;
let pergunta = "Adivinhe o número, de 1 a 100.";
while (!acertou) {
  const palpite = perguntarNumero(pergunta, 1, 100);
  if (palpite === null) {
    break;
  }
  tentativas++;
  if (palpite === segredo) {
    acertou = true;
  } else {
    pergunta = montarDica(palpite, segredo);
  }
}

// O resultado depende de como o laço terminou.
if (!acertou) {
  console.log(`Você desistiu. O número era ${segredo}.`);
} else if (tentativas === 1) {
  console.log("Você acertou em 1 tentativa.");
} else {
  console.log(`Você acertou em ${tentativas} tentativas.`);
}
