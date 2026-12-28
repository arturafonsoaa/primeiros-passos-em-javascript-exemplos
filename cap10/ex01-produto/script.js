// Um produto da papelaria: o nome, o preço e o estoque.
const produto = { nome: "Caderno", preco: 18.5, estoque: 40 };

console.log(`${produto.nome}: R$ ${produto.preco.toFixed(2)}`);

// Três cadernos vendidos.
produto.estoque = produto.estoque - 3;
console.log(produto);
