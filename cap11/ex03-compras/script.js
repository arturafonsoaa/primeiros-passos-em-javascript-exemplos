// A lista de compras, desenhada na página a partir do array.
const produtos = ["arroz", "feijão", "café"];

const compras = document.querySelector("#compras");
for (const produto of produtos) {
  const linha = document.createElement("li");
  linha.textContent = produto;
  compras.append(linha);
}
