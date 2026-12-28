let total = 0;
let parcela = 1;
for (let i = 1; i <= 4; i++) {
  total += parcela;
  parcela *= 2;
}
console.log(`total: ${total}, parcela: ${parcela}`);
