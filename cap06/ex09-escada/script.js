const degraus = Number(prompt("Quantos degraus?"));
for (let linha = 1; linha <= degraus; linha++) {
  let desenho = "";
  for (let coluna = 1; coluna <= linha; coluna++) {
    desenho += "*";
  }
  console.log(desenho);
}
