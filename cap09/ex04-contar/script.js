// Quantas vezes o valor aparece no array.
function contarVezes(lista, valor) {
  let vezes = 0;
  for (const item of lista) {
    if (item === valor) {
      vezes++;
    }
  }
  return vezes;
}
