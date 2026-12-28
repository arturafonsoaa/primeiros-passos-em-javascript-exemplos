// Monta, no alto da página, o índice dos títulos <h2>.
const titulos = document.querySelectorAll("h2");
const indice = document.querySelector("#indice");
for (let i = 0; i < titulos.length; i++) {
  const linha = document.createElement("li");
  linha.textContent = `${i + 1}. ${titulos[i].textContent}`;
  indice.append(linha);
}
