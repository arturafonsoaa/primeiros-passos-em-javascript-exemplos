// Devolve true se o número é par.
function ehPar(numero) {
  return numero % 2 === 0;
}

// Devolve o dobro do número.
function dobrar(numero) {
  return numero * 2;
}

const numeros = [3, 8, 12, 5];
console.log(numeros.map(dobrar));
console.log(numeros.filter(ehPar));
console.log(numeros);
