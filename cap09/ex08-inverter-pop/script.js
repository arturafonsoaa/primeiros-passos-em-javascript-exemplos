// Inverte com o pop: tira o último item de cada vez. Funciona,
// mas esvazia o array original.
function inverter(lista) {
  const invertida = [];
  while (lista.length > 0) {
    invertida.push(lista.pop());
  }
  return invertida;
}
