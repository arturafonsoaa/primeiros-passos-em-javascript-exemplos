// Funções que percorrem um array.

// Soma os itens do array.
function calcularSoma(lista) {
  let soma = 0;
  for (const item of lista) {
    soma += item;
  }
  return soma;
}

// A média dos itens do array.
function calcularMedia(lista) {
  return calcularSoma(lista) / lista.length;
}

// Quantas notas do array são de 7 para cima.
function contarAprovadas(lista) {
  let aprovadas = 0;
  for (const nota of lista) {
    if (nota >= 7) {
      aprovadas++;
    }
  }
  return aprovadas;
}

// O maior item do array.
function acharMaior(lista) {
  let maior = lista[0];
  for (const item of lista) {
    if (item > maior) {
      maior = item;
    }
  }
  return maior;
}

// O menor item do array.
function acharMenor(lista) {
  let menor = lista[0];
  for (const item of lista) {
    if (item < menor) {
      menor = item;
    }
  }
  return menor;
}
