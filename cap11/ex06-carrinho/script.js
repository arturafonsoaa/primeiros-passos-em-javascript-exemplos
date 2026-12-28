// O carrinho de compras do capítulo 10, na página.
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

// Cria o <li> de um item: o nome, a quantidade e o subtotal.
function criarLinha(item) {
  const subtotal = item.preco * item.quantidade;
  const valor = subtotal.toFixed(2);
  const linha = document.createElement("li");
  linha.textContent =
    `${item.nome} (${item.quantidade}): R$ ${valor}`;
  return linha;
}

// Desenha os itens e o total a partir do carrinho.
function desenharCarrinho(lista) {
  const compras = document.querySelector("#compras");
  compras.textContent = "";
  for (const item of lista) {
    compras.append(criarLinha(item));
  }
  const valorTotal = calcularTotal(lista);
  const total = document.querySelector("#total");
  total.textContent = `Total: R$ ${valorTotal.toFixed(2)}`;
}

// A parte principal: o carrinho ao abrir a página.
desenharCarrinho(carrinho);
