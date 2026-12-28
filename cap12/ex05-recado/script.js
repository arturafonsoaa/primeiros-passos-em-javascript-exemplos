// Mostra, a cada letra, quantos caracteres faltam no recado.

const limite = 40;

// O texto da contagem para um recado.
function descreverContagem(recado) {
  const faltam = limite - recado.length;
  const excesso = recado.length - limite;
  if (faltam === 1) {
    return "Falta 1 caractere.";
  } else if (faltam >= 0) {
    return `Faltam ${faltam} caracteres.`;
  } else if (excesso === 1) {
    return "1 caractere a mais.";
  } else {
    return `${excesso} caracteres a mais.`;
  }
}

// Ouvinte do campo: escreve a contagem a cada mudança.
function atualizarContagem() {
  const campoRecado = document.querySelector("#campoRecado");
  const contagem = document.querySelector("#contagem");
  contagem.textContent = descreverContagem(campoRecado.value);
}

// A parte principal: a contagem do campo vazio e o campo à
// espera de cada letra.
atualizarContagem();
const campoRecado = document.querySelector("#campoRecado");
campoRecado.addEventListener("input", atualizarContagem);
