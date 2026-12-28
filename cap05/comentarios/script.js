/*
  Benefício da loja: frete grátis a partir de 200 reais;
  abaixo disso, 5% de desconto a partir de 100.
*/
const compra = 250;

// A condição mais exigente vem primeiro: toda compra de 200
// ou mais também passa de 100, e ficaria no desconto.
if (compra >= 200) {
  console.log("Frete grátis.");
} else if (compra >= 100) {
  console.log("Desconto de 5%.");
}
