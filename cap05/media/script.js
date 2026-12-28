// Situação pela média de duas notas, de 0 a 10.

// Notas.
const primeiraNota = Number(prompt("Primeira nota?"));
const segundaNota = Number(prompt("Segunda nota?"));
const media = (primeiraNota + segundaNota) / 2;

// Situação: aprovado com 7 ou mais, recuperação de 5 até
// menos de 7, reprovado abaixo de 5.
if (media >= 7) {
  console.log("Aprovado");
} else if (media >= 5) {
  console.log("Recuperação");
} else {
  console.log("Reprovado");
}
