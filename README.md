# Exemplos de "Primeiros passos em JavaScript"

Os programas do livro *Primeiros passos em JavaScript: Aprenda a
pensar como programador, do zero, só com o navegador*, como eles
ficam no fim de cada seção, de cada exercício e de cada mini-projeto.

Há uma pasta por capítulo, do `cap05/` ao `cap13/`. Os capítulos 1 a 4
não têm pasta: neles, tudo acontece no console do navegador, uma
instrução de cada vez, e não há arquivos. Dentro de cada pasta de
capítulo, cada programa tem uma pasta própria, com o nome que o livro
usa, e um `README.md` diz o que é cada uma.

## O que você precisa

Só de um navegador, o Chrome ou o Firefox, e de um editor de texto, se
quiser mexer nos arquivos. Nada se instala.

## Como baixar

Nesta página, acima da lista de arquivos, clique em "Code" e depois
em "Download ZIP". Descompacte o arquivo baixado numa pasta fácil de
achar, como a de documentos.

## Como abrir um exemplo

1. Entre na pasta do capítulo e na pasta do programa, por exemplo
   `cap05/primeiro-programa/`. Ela tem um `index.html` e um
   `script.js`.
2. Arraste o `index.html` para dentro da janela do Chrome ou do
   Firefox. Outro caminho é o atalho de abrir arquivo do navegador,
   Ctrl+O no Windows e no Linux, ou Cmd+O no macOS.
3. Abra o console da página: no Chrome, Ctrl+Shift+J (Cmd+Option+J no
   macOS); no Firefox, Ctrl+Shift+K (Cmd+Option+K no macOS). É nele
   que aparece o que o programa escreve com `console.log`.
4. Para rodar o programa de novo, recarregue a página: F5 ou Ctrl+R
   no Windows e no Linux, Cmd+R no macOS. Se o console estava fechado
   quando a página abriu, recarregue com ele aberto.

Alguns programas fazem perguntas com o `prompt`, e a caixa da
pergunta aparece assim que a página abre. Do capítulo 11 em diante, o
programa desenha na própria página, e o console serve para ver o que
ele escreve e para chamar as funções dele.

Várias pastas guardam, de propósito, um programa com erro, que o livro
pede para encontrar e corrigir. O `README.md` da pasta do capítulo
marca cada uma e diz qual é a versão corrigida. As pastas que terminam
em `-teste` têm uma linha a mais, que fixa um valor sorteado (no jogo
de adivinhar, o número secreto é sempre 42), para o programa mostrar
sempre o mesmo resultado.

Estas pastas trazem também as soluções dos exercícios. Vale tentar
cada exercício antes de abrir a pasta dele, e digitar os seus
programas em vez de copiá-los daqui: os arquivos deste repositório
servem para comparar com o seu quando ele não fizer o que o livro
mostra.

## Capítulos

| Pasta | Capítulo | Mini-projeto |
|---|---|---|
| `cap05/` | 5. Do console para o arquivo | `pedra-papel-tesoura/` |
| `cap06/` | 6. Repetição | `adivinhe-o-numero/` |
| `cap07/` | 7. Funções | `melhor-de-cinco/` |
| `cap08/` | 8. Ler erros e depurar | `cofrinho/` |
| `cap09/` | 9. Arrays | `boletim/` |
| `cap10/` | 10. Objetos | `agenda/` |
| `cap11/` | 11. A página que o JavaScript enxerga | `agenda/` |
| `cap12/` | 12. A página que responde | `tarefas/` |
| `cap13/` | 13. Projeto final: um quiz do começo ao fim | `quiz/` |

No `cap13/`, o projeto final aparece em cinco versões, da `quiz-1/` à
`quiz-5/`, antes do `quiz/` completo, e as pastas que começam com
`mel` são as soluções das melhorias do fim do capítulo.

## A ferramenta de conferência

O `verificar.mjs`, o `package.json` e a pasta `teste/` não fazem parte
do que o livro ensina, e você não precisa deles para acompanhá-lo. São
a ferramenta que conferiu o código do livro: ela lê os trechos de
JavaScript do texto, roda cada um no Chrome e no Firefox e compara o
resultado com o que o livro mostra. Ela roda com o Node.js 20.10 ou
mais novo, com o Chrome e o Firefox instalados, e as regras dela estão
no comentário do topo do arquivo.
