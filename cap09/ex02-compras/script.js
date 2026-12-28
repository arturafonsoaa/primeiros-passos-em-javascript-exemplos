// A lista de compras: três itens, e o último fica de fora.
const compras = [];
compras.push("arroz");
compras.push("feijão");
compras.push("café");
compras.pop();
console.log(`Comprar: ${compras.join(", ")}`);
