// Agenda de contatos na página. As funções recebem a agenda pelo
// parâmetro lista. As do capítulo 10 mudam o array e escrevem no
// console; a desenharAgenda desenha a página a partir do array.

// Os contatos de partida, na ordem em que entraram na agenda.
const contatos = [
  {
    nome: "Ana",
    telefone: "(11) 91111-1111",
    email: "ana@example.com",
    favorito: false
  },
  {
    nome: "Bia",
    telefone: "(21) 92222-2222",
    email: "bia@example.com",
    favorito: true
  },
  {
    nome: "Caio",
    telefone: "(31) 93333-3333",
    email: "caio@example.com",
    favorito: false
  }
];

// Escreve os contatos, um por linha, na ordem do array.
function listarContatos(lista) {
  if (lista.length === 0) {
    console.log("A agenda está vazia.");
  }
  for (const contato of lista) {
    let linha = `${contato.nome}: ${contato.telefone}`;
    if (contato.favorito) {
      linha = `${linha} (favorito)`;
    }
    console.log(linha);
  }
}

// O contato com esse nome, sem diferença entre maiúsculas e
// minúsculas, ou undefined se não houver nenhum.
function procurarContato(lista, nome) {
  for (const contato of lista) {
    if (contato.nome.toLowerCase() === nome.toLowerCase()) {
      return contato;
    }
  }
  return undefined;
}

// Escreve o telefone e o e-mail do contato com esse nome.
function buscarContato(lista, nome) {
  const contato = procurarContato(lista, nome);
  if (contato === undefined) {
    console.log(`Nenhum contato com o nome ${nome}.`);
  } else {
    console.log(`${contato.nome}: ${contato.telefone}`);
    console.log(`E-mail: ${contato.email}`);
  }
}

// Acrescenta um contato novo no fim da agenda, fora dos
// favoritos. Um nome que já está na agenda não entra de novo.
function acrescentarContato(lista, nome, telefone, email) {
  if (procurarContato(lista, nome) !== undefined) {
    console.log(`${nome} já está na agenda.`);
  } else {
    lista.push({
      nome: nome,
      telefone: telefone,
      email: email,
      favorito: false
    });
    console.log(`${nome} entrou na agenda.`);
  }
}

// Põe nos favoritos o contato com esse nome.
function marcarFavorito(lista, nome) {
  const contato = procurarContato(lista, nome);
  if (contato === undefined) {
    console.log(`Nenhum contato com o nome ${nome}.`);
  } else {
    contato.favorito = true;
    console.log(`${contato.nome} está nos favoritos.`);
  }
}

// Devolve true se o contato está nos favoritos.
function ehFavorito(contato) {
  return contato.favorito;
}

// Escreve só os favoritos, um por linha.
function listarFavoritos(lista) {
  const favoritos = lista.filter(ehFavorito);
  if (favoritos.length === 0) {
    console.log("Nenhum favorito.");
  } else {
    listarContatos(favoritos);
  }
}

// O índice do contato com esse nome, ou -1 se não houver nenhum,
// como o indexOf.
function acharIndiceDoContato(lista, nome) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].nome.toLowerCase() === nome.toLowerCase()) {
      return i;
    }
  }
  return -1;
}

// Tira da agenda o contato com esse nome. O -1 se confere antes
// do splice, que com -1 tiraria o último contato.
function removerContato(lista, nome) {
  const indice = acharIndiceDoContato(lista, nome);
  if (indice === -1) {
    console.log(`Nenhum contato com o nome ${nome}.`);
  } else {
    console.log(`${lista[indice].nome} saiu da agenda.`);
    lista.splice(indice, 1);
  }
}

// O plano: o que cada dado vira na página.
// - cada contato: um <li> na classe cartao, com um <h2> com o
//   nome e dois <p>, com o telefone e o e-mail;
// - um contato favorito: também a classe favorito;
// - quantos contatos e quantos favoritos: o texto do #resumo;
// - a agenda vazia: "A agenda está vazia." no #resumo, e nenhum
//   cartão.

// Cria o cartão de um contato: um <li> com o nome num <h2> e o
// telefone e o e-mail em dois <p>. Devolve o cartão, ainda fora
// da página.
function criarCartao(contato) {
  const cartao = document.createElement("li");
  cartao.classList.add("cartao");
  if (contato.favorito) {
    cartao.classList.add("favorito");
  }
  const titulo = document.createElement("h2");
  titulo.textContent = contato.nome;
  const telefone = document.createElement("p");
  telefone.textContent = `Telefone: ${contato.telefone}`;
  const email = document.createElement("p");
  email.textContent = `E-mail: ${contato.email}`;
  cartao.append(titulo);
  cartao.append(telefone);
  cartao.append(email);
  return cartao;
}

// Desenha a agenda na página: o resumo e um cartão por contato.
function desenharAgenda(lista) {
  const resumo = document.querySelector("#resumo");
  const cartoes = document.querySelector("#cartoes");
  if (lista.length === 0) {
    resumo.textContent = "A agenda está vazia.";
  } else {
    const favoritos = lista.filter(ehFavorito).length;
    resumo.textContent =
      `Contatos: ${lista.length}. Favoritos: ${favoritos}.`;
  }
  cartoes.textContent = "";
  for (const contato of lista) {
    cartoes.append(criarCartao(contato));
  }
}

// Ouvinte do envio do formulário: acrescenta o contato digitado,
// ou escreve um aviso na página, e desenha a agenda de novo.
function acrescentarPeloFormulario(evento) {
  evento.preventDefault();
  const campoNome = document.querySelector("#campoNome");
  const campoTelefone = document.querySelector("#campoTelefone");
  const campoEmail = document.querySelector("#campoEmail");
  const aviso = document.querySelector("#aviso");
  const nome = campoNome.value.trim();
  if (nome === "") {
    aviso.textContent = "Digite o nome do contato.";
    return;
  }
  if (procurarContato(contatos, nome) !== undefined) {
    aviso.textContent = `${nome} já está na agenda.`;
    return;
  }
  aviso.textContent = "";
  acrescentarContato(contatos, nome, campoTelefone.value.trim(),
    campoEmail.value.trim());
  desenharAgenda(contatos);
  campoNome.value = "";
  campoTelefone.value = "";
  campoEmail.value = "";
  campoNome.focus();
}

// A parte principal: a agenda na página, ao abrir, e o formulário
// à espera do envio.
desenharAgenda(contatos);
const formulario = document.querySelector("#formulario");
formulario.addEventListener("submit", acrescentarPeloFormulario);
