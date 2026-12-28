// As funções da média de notas numa linha só, sem a parte
// principal, para testar no console da página.

// Tira os espaços do começo e do fim do texto.
function aparar(texto) {
  return texto.trim();
}

// Devolve true se o texto é uma nota de 0 a 10.
function ehNotaValida(texto) {
  const nota = Number(texto);
  return texto !== "" && nota >= 0 && nota <= 10;
}

// A primeira parte que não é uma nota válida, ou null se todas
// valem.
function acharNotaInvalida(partes) {
  for (const parte of partes) {
    if (!ehNotaValida(parte)) {
      return parte;
    }
  }
  return null;
}

// Soma os itens do array.
function calcularSoma(lista) {
  let soma = 0;
  for (const item of lista) {
    soma += item;
  }
  return soma;
}
