// Adivinhe o número: o programa sorteia um número de 1 a 100,
// e a pessoa tenta adivinhar. A cada palpite errado, a
// pergunta seguinte diz se o número é mais alto ou mais baixo.
// Recarregue a página para jogar outra partida.

// O número secreto, de 1 a 100.
let segredo = Math.floor(Math.random() * 100) + 1;
// Linha de teste: sem as barras, o número é sempre 42.
// segredo = 42;

// As variáveis que valem para a partida inteira nascem antes
// do laço.
let tentativas = 0;
let acertou = false;
let pergunta = "Adivinhe o número, de 1 a 100.";

// Uma volta por palpite, até acertar ou desistir.
while (!acertou) {
  const resposta = prompt(pergunta);
  if (resposta === null) {
    break;
  }
  const palpite = Number(resposta);
  const palpiteValido =
    resposta.trim() !== "" && palpite >= 1 && palpite <= 100;

  // Um palpite que não vale ganha um aviso e não conta.
  if (!palpiteValido) {
    pergunta = "Digite um número de 1 a 100.";
    continue;
  }

  tentativas++;
  if (palpite === segredo) {
    acertou = true;
  } else if (palpite < segredo) {
    pergunta = `Mais alto que ${palpite}. Seu palpite?`;
  } else {
    pergunta = `Mais baixo que ${palpite}. Seu palpite?`;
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
