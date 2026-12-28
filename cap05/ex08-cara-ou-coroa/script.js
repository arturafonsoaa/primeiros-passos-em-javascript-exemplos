// Cara ou coroa.

// Sorteio: 0 é cara, 1 é coroa.
let sorteio = Math.floor(Math.random() * 2);
// Linha de teste: sem as barras, o sorteio dá sempre cara.
// Troque o 0 por 1 para testar a coroa.
// sorteio = 0;

let lado;
if (sorteio === 0) {
  lado = "cara";
} else {
  lado = "coroa";
}
console.log(lado);
