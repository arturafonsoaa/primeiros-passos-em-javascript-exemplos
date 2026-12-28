const degraus = Number(prompt("Quantos degraus?"));
let desenho = "";
for (let linha = 1; linha <= degraus; linha++) {
  desenho += "*";
  console.log(desenho);
}
