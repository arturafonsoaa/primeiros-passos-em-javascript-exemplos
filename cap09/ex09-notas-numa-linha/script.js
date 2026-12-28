// A média de notas digitadas numa linha só, separadas por
// vírgula: "7, 8, 9.5".
//
// O plano:
// 1. Perguntar as notas.
// 2. Separar a resposta nas vírgulas e aparar cada parte.
// 3. Procurar a primeira parte que não vale.
// 4. Converter as partes em números e mostrar a média.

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

// A parte principal.
const resposta = prompt("Notas separadas por vírgula?");
if (resposta === null) {
  console.log("Nenhuma nota.");
} else {
  const partes = resposta.split(",").map(aparar);
  const invalida = acharNotaInvalida(partes);
  if (invalida !== null) {
    console.log(`A nota "${invalida}" não vale.`);
  } else {
    const notas = partes.map(Number);
    console.log(`Média: ${calcularSoma(notas) / notas.length}`);
  }
}
