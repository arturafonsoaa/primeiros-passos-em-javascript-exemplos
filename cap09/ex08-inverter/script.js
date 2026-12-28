// Devolve um array novo com os itens na ordem contrária. O
// original fica como estava.
function inverter(lista) {
  const invertida = [];
  for (let i = lista.length - 1; i >= 0; i--) {
    invertida.push(lista[i]);
  }
  return invertida;
}
