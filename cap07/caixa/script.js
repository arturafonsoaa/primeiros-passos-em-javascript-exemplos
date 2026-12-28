// O caixa da loja: pergunta o preço de cada item até a pessoa
// fechar a compra com o Cancelar, e mostra o recibo.
//
// O plano:
// 1. Perguntar os preços até a pessoa fechar a compra.
// 2. Somar os preços e contar os itens.
// 3. Calcular o desconto e o total.
// 4. Mostrar o recibo.

// Desconto da loja: 10% a partir de 200 reais, 5% a partir
// de 100, nada abaixo disso.
function calcularDesconto(compra) {
  let percentual = 0;
  if (compra >= 200) {
    percentual = 10;
  } else if (compra >= 100) {
    percentual = 5;
  }
  return compra * percentual / 100;
}

// O total a pagar: a compra menos o desconto.
function calcularTotal(compra) {
  return compra - calcularDesconto(compra);
}

// Mostra o recibo de uma compra, com duas casas decimais.
function mostrarRecibo(compra) {
  const desconto = calcularDesconto(compra);
  const total = calcularTotal(compra);
  console.log(`Compra: ${compra.toFixed(2)} reais`);
  console.log(`Desconto: ${desconto.toFixed(2)} reais`);
  console.log(`Total: ${total.toFixed(2)} reais`);
}

// Pergunta o preço de um item até a resposta valer. Devolve o
// preço, ou null quando a pessoa aperta Cancelar para fechar a
// compra.
function perguntarPreco() {
  const pergunta = "Preço do item? Cancelar fecha a compra.";
  let preco = 0;
  let precoValido = false;
  while (!precoValido) {
    const resposta = prompt(pergunta);
    if (resposta === null) {
      return null;
    }
    preco = Number(resposta);
    precoValido = resposta.trim() !== "" && preco > 0;
    if (!precoValido) {
      console.log("Digite um preço maior que zero.");
    }
  }
  return preco;
}

// A parte principal: soma os preços até a compra fechar.
let subtotal = 0;
let itens = 0;
let preco = perguntarPreco();
while (preco !== null) {
  subtotal += preco;
  itens++;
  preco = perguntarPreco();
}

if (itens === 0) {
  console.log("Nenhum item na compra.");
} else {
  console.log(`Itens: ${itens}`);
  mostrarRecibo(subtotal);
}
