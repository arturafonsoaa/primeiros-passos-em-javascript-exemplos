for (let linha = 1; linha <= 5; linha++) {
  let texto = "";
  for (let coluna = 1; coluna <= 5; coluna++) {
    texto += `${linha * coluna} `;
  }
  console.log(texto.trim());
}
