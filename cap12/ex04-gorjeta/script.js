// Calcula a gorjeta e o total da conta a partir do formulário.

// Ouvinte do envio do formulário: escreve a gorjeta e o total, ou
// um aviso quando um dos campos não tem um número.
function calcularGorjeta(evento) {
  evento.preventDefault();
  const campoConta = document.querySelector("#campoConta");
  const campoPorcentagem =
    document.querySelector("#campoPorcentagem");
  const resultado = document.querySelector("#resultado");
  const conta = Number(campoConta.value);
  const porcentagem = Number(campoPorcentagem.value);
  const numerosValidos = campoConta.value.trim() !== "" &&
    campoPorcentagem.value.trim() !== "" &&
    !Number.isNaN(conta) && !Number.isNaN(porcentagem);
  if (!numerosValidos) {
    resultado.textContent = "Digite números nos dois campos.";
    return;
  }
  const gorjeta = conta * porcentagem / 100;
  const total = conta + gorjeta;
  resultado.textContent = `Gorjeta: R$ ${gorjeta.toFixed(2)}. ` +
    `Total: R$ ${total.toFixed(2)}.`;
}

// A parte principal: o formulário à espera do envio.
const formulario = document.querySelector("#formulario");
formulario.addEventListener("submit", calcularGorjeta);
