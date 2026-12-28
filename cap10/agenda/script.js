// Agenda de contatos. As funções recebem a agenda pelo parâmetro
// lista e se chamam no console da página, com o array contatos.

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

// A parte principal: a agenda ao abrir a página.
listarContatos(contatos);
