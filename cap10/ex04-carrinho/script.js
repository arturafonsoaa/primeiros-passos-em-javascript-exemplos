// O carrinho de compras: cada item com o nome, o preço de uma
// unidade e a quantidade.
const carrinho = [
  { nome: "Arroz", preco: 25, quantidade: 2 },
  { nome: "Feijão", preco: 8.5, quantidade: 3 },
  { nome: "Café", preco: 18, quantidade: 1 }
];

// O total do carrinho: o preço vezes a quantidade de cada item.
function calcularTotal(lista) {
  let total = 0;
  for (const item of lista) {
    total += item.preco * item.quantidade;
  }
  return total;
}
