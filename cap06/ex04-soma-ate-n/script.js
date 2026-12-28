const limite = Number(prompt("Somar de 1 até qual número?"));
let soma = 0;
for (let i = 1; i <= limite; i++) {
  soma += i;
}
console.log(`A soma de 1 a ${limite} é ${soma}.`);
