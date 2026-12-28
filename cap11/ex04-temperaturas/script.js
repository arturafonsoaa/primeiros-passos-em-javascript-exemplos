// As temperaturas da semana na página, com os dias quentes em
// negrito.
const dias = [
  { nome: "Segunda", temperatura: 22 },
  { nome: "Terça", temperatura: 25 },
  { nome: "Quarta", temperatura: 19 },
  { nome: "Quinta", temperatura: 24 },
  { nome: "Sexta", temperatura: 27 },
  { nome: "Sábado", temperatura: 30 },
  { nome: "Domingo", temperatura: 26 }
];

// Devolve true se o dia foi quente, de 25 graus para cima.
function ehQuente(dia) {
  return dia.temperatura >= 25;
}

// Cria o <li> de um dia, com a classe quente quando for o caso.
function criarLinha(dia) {
  const linha = document.createElement("li");
  linha.textContent = `${dia.nome}: ${dia.temperatura} graus`;
  if (ehQuente(dia)) {
    linha.classList.add("quente");
  }
  return linha;
}

// Desenha os dias e o resumo a partir da lista.
function desenharSemana(lista) {
  const semana = document.querySelector("#semana");
  semana.textContent = "";
  for (const dia of lista) {
    semana.append(criarLinha(dia));
  }
  const quentes = lista.filter(ehQuente).length;
  const resumo = document.querySelector("#resumo");
  resumo.textContent = `Dias quentes: ${quentes}`;
}

// A parte principal: a semana ao abrir a página.
desenharSemana(dias);
