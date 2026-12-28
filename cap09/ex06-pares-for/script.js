// Devolve true se o número é par.
function ehPar(numero) {
  return numero % 2 === 0;
}

// Os números pares do array, num array novo: o filter com
// ehPar, escrito com um laço.
function filtrarPares(lista) {
  const pares = [];
  for (const numero of lista) {
    if (ehPar(numero)) {
      pares.push(numero);
    }
  }
  return pares;
}

const numeros = [3, 8, 12, 5];
console.log(filtrarPares(numeros));
