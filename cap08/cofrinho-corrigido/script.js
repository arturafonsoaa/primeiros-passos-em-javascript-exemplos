// Cofrinho: quanto você junta guardando um pouco mais a cada
// semana.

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

// O depósito de uma semana: o da primeira semana, mais um
// aumento para cada semana que passou desde ela.
function calcularDeposito(semana, primeiro, aumento) {
  return primeiro + aumento * (semana - 1);
}

// Escreve a linha de uma semana.
function mostrarSemana(semana, deposito, total) {
  console.log(`Semana ${semana}: guarda ${deposito},`,
    `total ${total}`);
}

// A frase do fim, com "semana" no singular quando é uma só.
function montarFrase(semanas, total) {
  if (semanas === 1) {
    return `Em 1 semana você junta ${total} reais.`;
  }
  return `Em ${semanas} semanas você junta ${total} reais.`;
}

// Escreve as semanas, uma por linha, e a frase do fim.
function mostrarCofrinho(primeiro, aumento, semanas) {
  let total = 0;
  for (let semana = 1; semana <= semanas; semana++) {
    const deposito = calcularDeposito(semana, primeiro, aumento);
    total += deposito;
    mostrarSemana(semana, deposito, total);
  }
  console.log(montarFrase(semanas, total));
}

// A parte principal: cada pergunta só vem se a anterior foi
// respondida.
const primeiro =
  perguntarNumero("Quanto guardar na semana 1?", 1, 1000);
let aumento = null;
let semanas = null;
if (primeiro !== null) {
  aumento = perguntarNumero("Quanto a mais por semana?", 0, 1000);
}
if (aumento !== null) {
  semanas = perguntarNumero("Por quantas semanas?", 1, 52);
}
if (semanas === null) {
  console.log("Você desistiu.");
} else {
  mostrarCofrinho(primeiro, aumento, semanas);
}
