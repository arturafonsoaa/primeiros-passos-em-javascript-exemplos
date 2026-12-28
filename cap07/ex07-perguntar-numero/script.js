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
