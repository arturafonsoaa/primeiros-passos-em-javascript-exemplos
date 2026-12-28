// O quiz: uma pergunta de cada vez, com as alternativas em
// botões. No fim, quantas a pessoa acertou, e um botão para jogar
// de novo.
//
// O plano:
// 1. As perguntas: o enunciado, as alternativas e o índice da
//    alternativa certa de cada uma. Elas não mudam.
// 2. O estado: a pergunta da vez, os acertos e a escolha da
//    pessoa nesta pergunta.
// 3. As funções que respondem, sem mexer na página:
//    ehRespostaCerta, descreverProgresso e descreverResultado.
// 4. As funções que criam e desenham: criarAlternativa,
//    desenharPergunta, desenharCorrecao, desenharFim e
//    desenharQuiz, que escolhe entre a pergunta e o fim.
// 5. Os ouvintes: escolherAlternativa, irParaProxima e
//    comecarQuiz, que também abre o quiz.
// 6. A parte principal: começar o quiz.

// As perguntas do quiz.
const perguntas = [
  {
    enunciado: "Qual palavra cria uma variável que não muda?",
    alternativas: ["let", "const", "function"],
    certa: 1
  },
  {
    enunciado: "Qual é o índice do primeiro item de um array?",
    alternativas: ["0", "1", "-1"],
    certa: 0
  },
  {
    enunciado: "Quantas voltas dá for (let i = 0; i < 3; i++)?",
    alternativas: ["2", "3", "4"],
    certa: 1
  },
  {
    enunciado: "Qual método põe um item no fim de um array?",
    alternativas: ["pop", "push", "join"],
    certa: 1
  },
  {
    enunciado: "Qual evento acontece no envio de um formulário?",
    alternativas: ["click", "input", "submit"],
    certa: 2
  }
];

// O estado: o índice da pergunta da vez, os acertos, o índice da
// alternativa escolhida nesta pergunta, ou null enquanto a pessoa
// não escolheu, e as perguntas da partida, em ordem sorteada.
let atual = 0;
let acertos = 0;
let escolha = null;
let perguntasDaPartida = [];

// Devolve um array novo com os itens da lista em ordem sorteada,
// sem mudar a lista.
function sortearOrdem(lista) {
  // return lista; // linha de teste: a ordem da lista
  const restantes = [];
  for (const item of lista) {
    restantes.push(item);
  }
  const sorteados = [];
  while (restantes.length > 0) {
    const indice = Math.floor(Math.random() * restantes.length);
    sorteados.push(restantes[indice]);
    restantes.splice(indice, 1);
  }
  return sorteados;
}

// Devolve true se o índice é o da alternativa certa da pergunta.
function ehRespostaCerta(pergunta, indice) {
  return indice === pergunta.certa;
}

// O texto do progresso, como "Pergunta 2 de 5".
function descreverProgresso(numero, total) {
  return `Pergunta ${numero} de ${total}`;
}

// O texto do resultado, como "Você acertou 4 de 5 perguntas.".
function descreverResultado(numeroDeAcertos, total) {
  return `Você acertou ${numeroDeAcertos} de ${total} perguntas.`;
}

// Cria o <li> de uma alternativa, com um botão que guarda o
// índice dela. Devolve o <li>, ainda fora da página.
function criarAlternativa(texto, indice) {
  const linha = document.createElement("li");
  const botao = document.createElement("button");
  botao.textContent = texto;
  botao.dataset.indice = indice;
  botao.addEventListener("click", escolherAlternativa);
  linha.append(botao);
  return linha;
}

// Desenha a pergunta da vez: o progresso, o enunciado e uma
// alternativa para cada item do array.
function desenharPergunta() {
  const pergunta = perguntasDaPartida[atual];
  const progresso = document.querySelector("#progresso");
  const enunciado = document.querySelector("#enunciado");
  const alternativas = document.querySelector("#alternativas");
  progresso.textContent =
    descreverProgresso(atual + 1, perguntasDaPartida.length);
  enunciado.textContent = pergunta.enunciado;
  alternativas.textContent = "";
  for (let i = 0; i < pergunta.alternativas.length; i++) {
    const texto = pergunta.alternativas[i];
    alternativas.append(criarAlternativa(texto, i));
  }
}

// Desenha a correção e o botão que leva adiante, depois da
// escolha. Antes dela, os dois ficam vazios.
function desenharCorrecao() {
  const correcao = document.querySelector("#correcao");
  const acoes = document.querySelector("#acoes");
  correcao.textContent = "";
  acoes.textContent = "";
  if (escolha === null) {
    return;
  }
  if (ehRespostaCerta(perguntasDaPartida[atual], escolha)) {
    correcao.textContent = "Certo.";
  } else {
    correcao.textContent = "Errado.";
  }
  const botao = document.createElement("button");
  if (atual === perguntasDaPartida.length - 1) {
    botao.textContent = "Ver resultado";
  } else {
    botao.textContent = "Próxima";
  }
  botao.addEventListener("click", irParaProxima);
  acoes.append(botao);
}

// Desenha o fim do quiz: o resultado e o botão de jogar de novo.
function desenharFim() {
  const progresso = document.querySelector("#progresso");
  const enunciado = document.querySelector("#enunciado");
  const alternativas = document.querySelector("#alternativas");
  const correcao = document.querySelector("#correcao");
  const acoes = document.querySelector("#acoes");
  progresso.textContent = "";
  enunciado.textContent = "Fim do quiz.";
  alternativas.textContent = "";
  correcao.textContent =
    descreverResultado(acertos, perguntasDaPartida.length);
  acoes.textContent = "";
  const botao = document.createElement("button");
  botao.textContent = "Jogar de novo";
  botao.addEventListener("click", comecarQuiz);
  acoes.append(botao);
}

// Desenha a página inteira a partir do estado: a pergunta da vez
// ou, depois da última, o fim do quiz.
function desenharQuiz() {
  if (atual === perguntasDaPartida.length) {
    desenharFim();
  } else {
    desenharPergunta();
    desenharCorrecao();
  }
}

// Ouvinte do clique numa alternativa: guarda a escolha, conta o
// acerto e desenha a página de novo. Depois da primeira escolha,
// os cliques nesta pergunta não mudam nada.
function escolherAlternativa(evento) {
  if (escolha !== null) {
    return;
  }
  escolha = Number(evento.target.dataset.indice);
  if (ehRespostaCerta(perguntasDaPartida[atual], escolha)) {
    acertos++;
  }
  desenharQuiz();
}

// Ouvinte do botão "Próxima" ou "Ver resultado": passa para a
// pergunta seguinte, ainda sem escolha, ou para o fim.
function irParaProxima() {
  atual++;
  escolha = null;
  desenharQuiz();
}

// Põe o estado no começo do quiz, com as perguntas sorteadas, e
// desenha a página. É o ouvinte do botão "Jogar de novo" e a
// chamada da parte principal.
function comecarQuiz() {
  perguntasDaPartida = sortearOrdem(perguntas);
  atual = 0;
  acertos = 0;
  escolha = null;
  desenharQuiz();
}

// A parte principal: o quiz começa quando a página abre.
comecarQuiz();
