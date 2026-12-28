// Um produto da papelaria e a pergunta da informação a mostrar.
const produto = { nome: "Caderno", preco: 18.5, estoque: 40 };
const propriedade =
  prompt("Qual informação? nome, preco ou estoque");

if (produto[propriedade] === undefined) {
  console.log(`Não existe a informação "${propriedade}".`);
} else {
  console.log(`${propriedade}: ${produto[propriedade]}`);
}
