// Funções para passar aos métodos do array.

// Escreve um cumprimento para o nome.
function cumprimentar(nome) {
  console.log(`Olá, ${nome}.`);
}

// Desconto da loja do capítulo 7: 10% a partir de 200 reais,
// 5% a partir de 100, nada abaixo disso.
function calcularDesconto(compra) {
  let percentual = 0;
  if (compra >= 200) {
    percentual = 10;
  } else if (compra >= 100) {
    percentual = 5;
  }
  return compra * percentual / 100;
}

// Devolve true se a nota aprova, de 7 para cima.
function ehAprovada(nota) {
  return nota >= 7;
}
