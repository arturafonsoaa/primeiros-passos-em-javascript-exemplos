#!/usr/bin/env node
// Verificador dos trechos de JavaScript do livro "Primeiros passos em
// JavaScript". Ferramenta do autor, não conteúdo do leitor.
//
//   node verificar.mjs [--navegador chrome|firefox] arquivo.md...
//
// Lê os blocos ```javascript dos arquivos Markdown do livro e roda cada
// um no Chrome e no Firefox, sem janela, com a semântica do console: as
// variáveis criadas num trecho continuam valendo no seguinte, e o
// resultado de um trecho é o valor da última instrução. O resultado é
// comparado com os comentários do bloco:
//
//   2 + 3
//   // → 5
//   console.log("Olá");
//   // → Olá
//   Olá
//   // erro: ReferenceError
//
// - Um grupo de linhas `// → ...` logo depois de um trecho diz o que o
//   console mostra. Se o trecho escreveu com console.log (ou alert), as
//   linhas são comparadas com o que ele escreveu, uma por linha; se não
//   escreveu nada, com o valor da última instrução.
// - `// erro: Tipo` diz que o trecho termina com um erro desse tipo
//   (ReferenceError, TypeError, SyntaxError...). Só o tipo é conferido:
//   o texto da mensagem muda de navegador para navegador.
// - Os valores saem na notação do livro, a mesma nos dois navegadores:
//   textos entre aspas duplas, [1, 2, 3], { nome: "Ana", idade: 30 }.
//   O console.log escreve o texto sem aspas, como o console mostra.
//
// O que cada bloco recebe:
//
// - Bloco com `// →` ou `// erro:`: roda e compara.
// - Bloco sem eles: só confere a sintaxe (compila sem rodar), porque
//   pode ser um trecho de arquivo que depende de uma página.
// - Atributos e classes no bloco (o filtro verifier-attrs.lua do livro
//   os tira da saída):
//     {.javascript .nao-verificar}   pula o bloco (trecho incompleto de
//                                    propósito)
//     {.javascript .continua}        roda na mesma página do bloco
//                                    anterior do arquivo, com as
//                                    variáveis dele
//     {.javascript .aleatorio}       roda, mas não compara valores
//                                    (Math.random, datas); o erro
//                                    esperado continua conferido
//     {.javascript entradas="Ana|30"}  respostas do prompt, em ordem;
//                                    `<cancelar>` faz o prompt devolver
//                                    null, como o botão de cancelar, e
//                                    entradas="" é o OK sem digitar
//
// Uma diferença conhecida: no Firefox, o verificador roda pelo WebDriver
// BiDi, fora do console, e recusa um segundo `let` com o mesmo nome;
// o console do Firefox (162) e o do Chrome o aceitam numa entrada
// separada. Um bloco do livro não deve repetir um `let` da mesma
// página.
//     {.javascript acoes="clicar #mais|digitar #campoNome Ana|enviar #formulario"}
//                                    o que a pessoa faz na página antes
//                                    do trecho, em ordem: `clicar
//                                    <seletor>` chama o click() do
//                                    elemento; `digitar <seletor>
//                                    <texto>` põe o foco no campo, troca
//                                    o value pelo texto (o resto da
//                                    linha; sem texto, o campo fica
//                                    vazio) e dispara o evento input;
//                                    `enviar <seletor>` chama o
//                                    requestSubmit() do formulário, que
//                                    dispara o submit, como o Enter num
//                                    campo ou o clique no botão. O
//                                    seletor não pode ter espaços (use
//                                    [data-indice='1'], com aspas
//                                    simples). Um erro num ouvinte
//                                    reprova o bloco. No modo `arquivo`,
//                                    as ações rodam depois de a página
//                                    carregar, e as linhas `// →` são o
//                                    que o console mostrou ao carregar e
//                                    durante as ações; o erro de um
//                                    ouvinte vale como o erro da página
//                                    (`// erro: Tipo na linha N`).
//     {.javascript pagina="cap11/agenda/index.html"}  abre essa página
//                                    (caminho a partir desta pasta)
//                                    antes de rodar o bloco; as páginas
//                                    vêm de um servidor HTTP local,
//                                    porque o Firefox em snap não lê
//                                    arquivos fora da pasta pessoal
//     {.javascript arquivo="cap05/primeiro-programa/index.html"}
//                                    o bloco é o script.js dessa página
//                                    (ou um pedaço dele): o verificador
//                                    confere que o texto do bloco está
//                                    no arquivo que o <script src> da
//                                    página carrega, abre a página e
//                                    compara o que o console mostrou
//                                    enquanto ela carregava com as
//                                    linhas `// →` do fim do bloco. O
//                                    erro esperado se escreve
//                                    `// erro: Tipo na linha N`, com a
//                                    linha do arquivo, ou
//                                    `// erro: Tipo no fim do arquivo`
//                                    (a última linha com texto ou a de
//                                    baixo dela: o número que o leitor
//                                    vê depende do editor). Um pedaço com
//                                    `// ...` é conferido parte por
//                                    parte. Aceita `entradas`,
//                                    `acoes` e `.aleatorio`.
//     {.html arquivo="cap05/primeiro-programa/index.html"}
//                                    confere só que o texto do bloco
//                                    está nesse arquivo
//     {.javascript .nao-verificar arquivo="..."}
//                                    também confere só o texto, sem
//                                    abrir a página: para o programa
//                                    com erro de um exercício, que não
//                                    pode trazer a resposta no bloco
//                                    (a solução confere a execução)
//
// Com MOSTRAR_MENSAGENS=1, o modo `arquivo` escreve também a mensagem
// de cada erro, com a linha e a coluna, para o texto do livro.
//
// Cada navegador roda num processo próprio do Node, um depois do
// outro: se o processo de um quebrar, o outro roda do mesmo jeito, e a
// quebra conta como falha. Com --navegador, roda só um, neste
// processo.
//
// Sai com 0 quando tudo confere e 1 quando algum bloco falha. Os
// navegadores vêm do PATH (google-chrome e firefox) ou de CHROME e
// FIREFOX. Sem dependências: um cliente de WebSocket próprio, sobre um
// socket TCP (ver a classe Ligacao), e os protocolos de depuração de
// cada navegador (CDP no Chrome, WebDriver BiDi no Firefox).

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { connect, createServer } from "node:net";
import { createHash, randomBytes } from "node:crypto";
import { createServer as createHttpServer } from "node:http";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const PRAZO_TRECHO = 5000; // ms; um laço infinito estoura o prazo
const PRAZO_INICIO = 30000;

// ---------------------------------------------------------------------
// Código instalado em cada página antes dos trechos: a notação dos
// valores, a captura do console.log e do alert, e o prompt com as
// respostas do atributo `entradas`.

const PREAMBULO = String.raw`(() => {
  if (globalThis.__livro) return;
  const IDENT = /^[A-Za-z_$][\w$]*$/;
  function formatar(v, vistos = new Set()) {
    switch (typeof v) {
      case "string": return JSON.stringify(v);
      case "number": return Object.is(v, -0) ? "-0" : String(v);
      case "bigint": return v + "n";
      case "undefined": case "boolean": return String(v);
      case "symbol": return v.toString();
      case "function": return "function " + (v.name || "anônima") + "()";
    }
    if (v === null) return "null";
    if (vistos.has(v)) return "[circular]";
    vistos.add(v);
    try {
      if (Array.isArray(v)) {
        return "[" + Array.from(v, x => formatar(x, vistos)).join(", ") + "]";
      }
      if (typeof Element !== "undefined" && v instanceof Element) {
        let s = "<" + v.localName;
        if (v.id) s += "#" + v.id;
        for (const c of v.classList) s += "." + c;
        return s + ">";
      }
      if (v instanceof Error) return v.name + ": " + v.message;
      if (typeof NodeList !== "undefined" && v instanceof NodeList) {
        return "NodeList [" + Array.from(v, x => formatar(x, vistos)).join(", ") + "]";
      }
      const chaves = Object.keys(v);
      if (chaves.length === 0) return "{}";
      return "{ " + chaves.map(k =>
        (IDENT.test(k) ? k : JSON.stringify(k)) + ": " + formatar(v[k], vistos)
      ).join(", ") + " }";
    } finally {
      vistos.delete(v);
    }
  }
  const saida = [];
  let entradas = [];
  const escrever = (...args) => {
    const texto = args.map(a => typeof a === "string" ? a : formatar(a)).join(" ");
    saida.push(...texto.split("\n"));
  };
  for (const nome of ["log", "info", "warn", "error", "debug"]) {
    const original = console[nome].bind(console);
    console[nome] = (...args) => { escrever(...args); original(...args); };
  }
  globalThis.alert = (m) => { saida.push(...(m === undefined ? "" : String(m)).split("\n")); };
  globalThis.prompt = () => {
    if (entradas.length === 0) {
      throw new Error("verificador: prompt sem resposta; use entradas=\"...\" no bloco");
    }
    const resposta = entradas.shift();
    return resposta === "<cancelar>" ? null : resposta;
  };
  globalThis.__livro = {
    formatar,
    tirarSaida: () => saida.splice(0),
    definirEntradas: (lista) => { entradas = lista.slice(); },
    // As ações do atributo acoes. Devolve "" ou a descrição do
    // problema; com lancar false, o erro de um ouvinte fica para o
    // ouvinte de erros do modo arquivo.
    agir: (lista, lancar) => {
      const erros = [];
      const anotar = (e) => { erros.push(e.message); };
      if (lancar) addEventListener("error", anotar);
      try {
        for (const acao of lista) {
          const m = /^(clicar|digitar|enviar) (\S+)(?: ([\s\S]*))?$/.exec(acao);
          if (!m) return "ação desconhecida: " + acao;
          const el = document.querySelector(m[2]);
          if (!el) return "nada na página combina com " + m[2];
          if (m[1] === "clicar") {
            el.click();
          } else if (m[1] === "digitar") {
            el.focus();
            el.value = m[3] ?? "";
            el.dispatchEvent(new Event("input", { bubbles: true }));
          } else {
            el.requestSubmit();
          }
          if (erros.length) return "erro num ouvinte (" + acao + "): " + erros[0];
        }
        return "";
      } finally {
        if (lancar) removeEventListener("error", anotar);
      }
    },
  };
})();`;

// ---------------------------------------------------------------------
// Leitura dos blocos de código dos arquivos Markdown.

function lerBlocos(arquivo) {
  let texto = readFileSync(arquivo, "utf8");
  // Comentários HTML saem, mas as linhas ficam, para os números baterem.
  // O `<!-- ... -->` de um trecho omitido, dentro de um bloco de HTML,
  // fica.
  texto = texto.replace(/<!--(?! \.\.\. -->)[\s\S]*?-->/g, m => m.replace(/[^\n]/g, ""));
  const linhas = texto.split("\n");
  const blocos = [];
  for (let i = 0; i < linhas.length; i++) {
    const abre = /^(\s*)(`{3,}|~{3,})\s*(.*)$/.exec(linhas[i]);
    if (!abre) continue;
    const [, recuo, cerca, info] = abre;
    const corpo = [];
    let j = i + 1;
    for (; j < linhas.length; j++) {
      const l = linhas[j];
      if (l.trimStart().startsWith(cerca) && l.trim().replace(/[`~]/g, "") === "") break;
      corpo.push(l.startsWith(recuo) ? l.slice(recuo.length) : l.trimStart());
    }
    const attrs = lerInfo(info);
    if (attrs.lingua === "javascript" ||
        (attrs.lingua === "html" && attrs.atributos.arquivo)) {
      blocos.push({ arquivo, linha: i + 2, codigo: corpo, ...attrs });
    }
    i = j;
  }
  return blocos;
}

function lerInfo(info) {
  info = info.trim();
  if (!info.startsWith("{")) {
    return { lingua: info.split(/\s+/)[0], classes: [], atributos: {} };
  }
  const dentro = info.replace(/^\{|\}$/g, "");
  const classes = [...dentro.matchAll(/(?:^|\s)\.([\w-]+)/g)].map(m => m[1]);
  const atributos = {};
  for (const m of dentro.matchAll(/([\w-]+)="([^"]*)"/g)) atributos[m[1]] = m[2];
  return { lingua: classes[0], classes: classes.slice(1), atributos };
}

// Divide o bloco em trechos: cada trecho é o código até um grupo de
// comentários `// →` ou `// erro:`.
function dividir(bloco) {
  const trechos = [];
  let codigo = [];
  let esperado = null;
  const fechar = () => {
    if (esperado || codigo.some(l => l.trim() !== "")) {
      trechos.push({ codigo: codigo.join("\n"), esperado });
    }
    codigo = [];
    esperado = null;
  };
  bloco.codigo.forEach((l, k) => {
    const saida = /^\s*\/\/ →(?: (.*))?$/.exec(l);
    const erro = /^\s*\/\/ erro: (\w+)\s*$/.exec(l);
    if (saida || erro) {
      esperado ??= { linhas: [], erro: null, linha: bloco.linha + k };
      if (erro) esperado.erro = erro[1];
      else esperado.linhas.push(saida[1] ?? "");
      return;
    }
    if (esperado) fechar();
    codigo.push(l);
  });
  fechar();
  return trechos;
}

// ---------------------------------------------------------------------
// Ligação por WebSocket, comum aos dois protocolos.
//
// O cliente de WebSocket é este, escrito sobre um socket TCP, e não o
// WebSocket do Node. No Node 20.19 (undici 6.21.2), o WebSocket do
// Node tira a máscara de cada quadro de um buffer de 16386 bytes, que
// não é múltiplo de 4: depois de 4096 quadros enviados pelo processo,
// o buffer nunca mais é sorteado de novo, e toda máscara sai zerada,
// em qualquer ligação do processo. O Chrome aceita a máscara zerada; o
// Firefox recusa o quadro e derruba a ligação ("masked frame with mask
// 0", no código dele). Com uns oito quadros por trecho, o verificador
// parava no Firefox por volta do 513º trecho do livro inteiro
// (26/12/2026). O Node 26 já não tem o defeito.

const GUID_WEBSOCKET = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

class Ligacao {
  constructor(url) {
    this.url = new URL(url);
    this.id = 0;
    this.pendentes = new Map();
    this.buf = Buffer.alloc(0);
    this.partes = [];
  }
  abrir() {
    const { hostname, port, pathname, search } = this.url;
    const chave = randomBytes(16).toString("base64");
    return new Promise((res, rej) => {
      const falhar = () => rej(new Error(`não conectei em ${this.url.href}`));
      const sock = this.sock = connect(Number(port), hostname);
      sock.on("error", falhar);
      sock.on("close", () => this.caiu());
      sock.once("connect", () => sock.write(
        `GET ${pathname}${search} HTTP/1.1\r\nHost: ${hostname}:${port}\r\n` +
        "Upgrade: websocket\r\nConnection: Upgrade\r\n" +
        `Sec-WebSocket-Key: ${chave}\r\nSec-WebSocket-Version: 13\r\n\r\n`));
      // a resposta do navegador: o cabeçalho HTTP, e depois os quadros
      let cabecalho = Buffer.alloc(0);
      const lerCabecalho = (d) => {
        cabecalho = Buffer.concat([cabecalho, d]);
        const fim = cabecalho.indexOf("\r\n\r\n");
        if (fim < 0) return;
        sock.off("data", lerCabecalho);
        const texto = cabecalho.subarray(0, fim).toString();
        const aceite = createHash("sha1").update(chave + GUID_WEBSOCKET).digest("base64");
        if (!/^HTTP\/1\.1 101 /.test(texto) || !texto.includes(aceite)) {
          sock.destroy();
          falhar();
          return;
        }
        sock.off("error", falhar);
        sock.on("error", () => {}); // o "close" vem logo depois
        sock.on("data", (d) => this.receber(d));
        res();
        this.receber(cabecalho.subarray(fim + 4));
      };
      sock.on("data", lerCabecalho);
    });
  }
  // Lê os quadros que chegaram, que podem vir partidos entre pedaços do
  // socket ou em vários quadros por mensagem.
  receber(d) {
    this.buf = Buffer.concat([this.buf, d]);
    for (;;) {
      const b = this.buf;
      if (b.length < 2) return;
      let tam = b[1] & 127;
      let ini = 2;
      if (tam === 126) {
        if (b.length < 4) return;
        tam = b.readUInt16BE(2);
        ini = 4;
      } else if (tam === 127) {
        if (b.length < 10) return;
        tam = Number(b.readBigUInt64BE(2));
        ini = 10;
      }
      const mascarado = (b[1] & 128) !== 0;
      if (b.length < ini + (mascarado ? 4 : 0) + tam) return;
      const mascara = mascarado ? b.subarray(ini, ini + 4) : null;
      if (mascarado) ini += 4;
      const dados = Buffer.from(b.subarray(ini, ini + tam));
      if (mascara) for (let i = 0; i < tam; i++) dados[i] ^= mascara[i & 3];
      this.buf = b.subarray(ini + tam);
      const fin = (b[0] & 128) !== 0;
      const op = b[0] & 15;
      if (op === 9) {
        this.quadro(10, dados); // ping: responde com pong
      } else if (op === 8) {
        this.quadro(8, dados.subarray(0, 2)); // fechamento: responde e fecha
        this.sock.end();
      } else if (op <= 2) {
        this.partes.push(dados);
        if (fin) {
          const texto = Buffer.concat(this.partes).toString("utf8");
          this.partes = [];
          this.mensagem(texto);
        }
      }
    }
  }
  mensagem(texto) {
    const m = JSON.parse(texto);
    const p = m.id !== undefined && this.pendentes.get(m.id);
    if (!p) return;
    this.pendentes.delete(m.id);
    if (m.error) p.rej(new Error(`${m.error.message ?? m.error}: ${m.message ?? ""}`));
    else p.res(m.result);
  }
  // Manda um quadro com máscara, como todo cliente deve mandar. A
  // máscara é sorteada a cada quadro e nunca é zero.
  quadro(op, dados) {
    if (!this.sock || this.sock.destroyed) return;
    let mascara;
    do mascara = randomBytes(4); while (mascara.readUInt32BE(0) === 0);
    const tam = dados.length;
    const cab = Buffer.alloc(tam < 126 ? 2 : tam < 65536 ? 4 : 10);
    cab[0] = 128 | op;
    if (tam < 126) {
      cab[1] = 128 | tam;
    } else if (tam < 65536) {
      cab[1] = 128 | 126;
      cab.writeUInt16BE(tam, 2);
    } else {
      cab[1] = 128 | 127;
      cab.writeBigUInt64BE(BigInt(tam), 2);
    }
    const corpo = Buffer.from(dados);
    for (let i = 0; i < tam; i++) corpo[i] ^= mascara[i & 3];
    this.sock.write(Buffer.concat([cab, mascara, corpo]));
  }
  enviar(method, params = {}, extra = {}, prazo = PRAZO_TRECHO * 2) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      if (!this.sock || this.sock.destroyed) {
        rej(new Error(`sem resposta (${method}): a ligação com o navegador caiu`));
        return;
      }
      const t = setTimeout(() => {
        this.pendentes.delete(id);
        rej(new Error(`sem resposta em ${prazo} ms (${method}); laço infinito?`));
      }, prazo);
      this.pendentes.set(id, {
        res: (v) => { clearTimeout(t); res(v); },
        rej: (e) => { clearTimeout(t); rej(e); },
      });
      this.quadro(1, Buffer.from(JSON.stringify({ id, method, params, ...extra })));
    });
  }
  // A ligação caiu: os comandos que esperavam resposta falham na hora,
  // sem esperar o prazo, e o navegador é aberto de novo (ver main).
  caiu() {
    for (const [id, p] of this.pendentes) {
      this.pendentes.delete(id);
      p.rej(new Error("sem resposta: a ligação com o navegador caiu"));
    }
  }
  fechar() {
    try {
      this.quadro(8, Buffer.alloc(0));
      this.sock.end();
    } catch {}
  }
}

function esperarLinha(proc, regex, nome) {
  return new Promise((res, rej) => {
    let buf = "";
    const t = setTimeout(() => rej(new Error(`${nome} não abriu:\n${buf}`)), PRAZO_INICIO);
    const ler = (d) => {
      buf += d;
      const m = regex.exec(buf);
      if (m) { clearTimeout(t); res(m[1]); }
    };
    proc.stderr.on("data", ler);
    proc.stdout.on("data", ler);
    proc.on("exit", (c) => rej(new Error(`${nome} saiu (código ${c}):\n${buf}`)));
  });
}

function portaLivre() {
  return new Promise((res) => {
    const s = createServer();
    s.listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => res(p)); });
  });
}

// Servidor HTTP local, só leitura, com a pasta de exemplos. Só abre se
// algum bloco usa `pagina`.
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json", ".png": "image/png",
  ".svg": "image/svg+xml" };

function servirExemplos() {
  const servidor = createHttpServer((req, res) => {
    const caminho = normalize(join(AQUI, decodeURIComponent(new URL(req.url, "http://x").pathname)));
    if (!caminho.startsWith(AQUI + sep) || !existsSync(caminho)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { "content-type": TIPOS[extname(caminho)] ?? "application/octet-stream" });
    res.end(readFileSync(caminho));
  });
  return new Promise((ok) => servidor.listen(0, "127.0.0.1", () => ok(servidor)));
}

const descreverErro = (texto) => /^(?:Uncaught )?(\w*Error)\b/.exec(texto ?? "")?.[1] ?? texto;

// ---------------------------------------------------------------------
// Chrome, pelo Chrome DevTools Protocol. O Runtime.evaluate com
// replMode é o que o console do Chrome usa.

class Chrome {
  nome = "Chrome";
  async iniciar() {
    this.perfil = mkdtempSync(join(tmpdir(), "verificador-chrome-"));
    this.proc = spawn(process.env.CHROME || "google-chrome", [
      "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${this.perfil}`,
      "--no-first-run", "--no-default-browser-check", "--disable-gpu",
      "--allow-file-access-from-files", "about:blank",
    ], { stdio: ["ignore", "pipe", "pipe"] });
    const url = await esperarLinha(this.proc, /DevTools listening on (ws:\/\/\S+)/, "Chrome");
    this.lig = new Ligacao(url);
    await this.lig.abrir();
    this.versao = (await this.lig.enviar("Browser.getVersion")).product.replace(/^\w+\//, "");
  }
  async abrir() {
    const { targetId } = await this.lig.enviar("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await this.lig.enviar("Target.attachToTarget", { targetId, flatten: true });
    const pagina = { targetId, sessionId };
    await this.preparar(pagina);
    return pagina;
  }
  cmd(pagina, method, params, prazo) {
    return this.lig.enviar(method, params, { sessionId: pagina.sessionId }, prazo);
  }
  async preparar(pagina) {
    await this.cmd(pagina, "Runtime.evaluate", { expression: PREAMBULO });
    const g = await this.cmd(pagina, "Runtime.evaluate", { expression: "globalThis" });
    pagina.global = g.result.objectId;
  }
  async navegar(pagina, url) {
    await this.cmd(pagina, "Page.navigate", { url });
    for (let i = 0; i < 100; i++) {
      const r = await this.cmd(pagina, "Runtime.evaluate", {
        expression: "location.href + ' ' + document.readyState", returnByValue: true,
      });
      if (r.result.value === `${url} complete`) break;
      await new Promise(r => setTimeout(r, 50));
    }
    await this.preparar(pagina);
  }
  // Abre a página numa aba nova, com o código `antes` rodando antes de
  // qualquer script dela.
  async carregar(url, antes) {
    const pagina = await this.abrir();
    await this.cmd(pagina, "Page.enable", {});
    await this.cmd(pagina, "Page.addScriptToEvaluateOnNewDocument", { source: antes });
    await this.navegar(pagina, url);
    return pagina;
  }
  async json(pagina, expr) {
    const r = await this.cmd(pagina, "Runtime.evaluate", { expression: expr, returnByValue: true });
    return r.result.value;
  }
  async rodar(pagina, codigo) {
    let r;
    try {
      r = await this.cmd(pagina, "Runtime.evaluate",
        { expression: codigo, replMode: true, timeout: PRAZO_TRECHO }, PRAZO_TRECHO * 2);
    } catch (e) {
      // o `timeout` do Runtime.evaluate interrompe o trecho e devolve
      // um erro interno, sem dizer que foi o prazo
      if (/Internal error|terminated/i.test(e.message)) {
        throw new Error(`o trecho não terminou em ${PRAZO_TRECHO} ms; laço infinito?`);
      }
      throw e;
    }
    if (r.exceptionDetails) {
      const ex = r.exceptionDetails.exception;
      return { erro: ex?.className ?? descreverErro(ex?.description ?? r.exceptionDetails.text),
        mensagem: ex?.description?.split("\n")[0] ?? r.exceptionDetails.text };
    }
    const v = r.result;
    const arg = v.objectId ? { objectId: v.objectId }
      : "unserializableValue" in v ? { unserializableValue: v.unserializableValue }
      : v.type === "undefined" ? {} : { value: v.value };
    const f = await this.cmd(pagina, "Runtime.callFunctionOn", {
      functionDeclaration: "function (v) { return this.__livro.formatar(v); }",
      objectId: pagina.global, arguments: [arg], returnByValue: true,
    });
    return { valor: f.result.value };
  }
  async fecharPagina(pagina) {
    await this.lig.enviar("Target.closeTarget", { targetId: pagina.targetId }).catch(() => {});
  }
  async encerrar() {
    if (this.lig) this.lig.fechar();
    this.proc?.kill();
    await new Promise(r => setTimeout(r, 300));
    rmSync(this.perfil, { recursive: true, force: true });
  }
}

// ---------------------------------------------------------------------
// Firefox, pelo WebDriver BiDi. O script.evaluate roda o trecho como um
// script da página: as declarações continuam valendo no trecho
// seguinte, e o resultado é o valor da última instrução.

class Firefox {
  nome = "Firefox";
  async iniciar() {
    // O Firefox instalado como snap não enxerga o /tmp: o perfil vai
    // para a pasta que o snap pode ler.
    const snap = join(homedir(), "snap", "firefox", "common");
    const base = existsSync(snap) ? snap : tmpdir();
    mkdirSync(base, { recursive: true });
    this.perfil = mkdtempSync(join(base, "verificador-firefox-"));
    const porta = await portaLivre();
    this.proc = spawn(process.env.FIREFOX || "firefox", [
      "--headless", "--remote-debugging-port", String(porta),
      "--profile", this.perfil, "--no-remote",
    ], { stdio: ["ignore", "pipe", "pipe"] });
    const url = await esperarLinha(this.proc, /WebDriver BiDi listening on (ws:\/\/\S+)/, "Firefox");
    this.lig = new Ligacao(`${url}/session`);
    await this.lig.abrir();
    const s = await this.lig.enviar("session.new", { capabilities: {} }, {}, PRAZO_INICIO);
    this.versao = s.capabilities.browserVersion;
  }
  async abrir() {
    const { context } = await this.lig.enviar("browsingContext.create", { type: "tab" });
    const pagina = { context };
    await this.preparar(pagina);
    return pagina;
  }
  async preparar(pagina) {
    await this.avaliar(pagina, PREAMBULO);
  }
  avaliar(pagina, expression, prazo) {
    return this.lig.enviar("script.evaluate", {
      expression, target: { context: pagina.context },
      awaitPromise: false, resultOwnership: "root",
    }, {}, prazo);
  }
  async navegar(pagina, url) {
    await this.lig.enviar("browsingContext.navigate",
      { context: pagina.context, url, wait: "complete" });
    await this.preparar(pagina);
  }
  async carregar(url, antes) {
    const pagina = await this.abrir();
    const { script } = await this.lig.enviar("script.addPreloadScript", {
      functionDeclaration: `() => { ${antes} }`, contexts: [pagina.context],
    });
    try {
      await this.navegar(pagina, url);
    } finally {
      await this.lig.enviar("script.removePreloadScript", { script }).catch(() => {});
    }
    return pagina;
  }
  async json(pagina, expr) {
    const r = await this.avaliar(pagina, `JSON.stringify(${expr}) ?? "null"`);
    return JSON.parse(r.result.value);
  }
  async rodar(pagina, codigo) {
    const r = await this.avaliar(pagina, codigo, PRAZO_TRECHO * 2);
    if (r.type === "exception") {
      const texto = r.exceptionDetails.text;
      return { erro: descreverErro(texto), mensagem: texto };
    }
    const v = r.result;
    const arg = v.handle ? { handle: v.handle }
      : "value" in v ? { type: v.type, value: v.value } : { type: v.type };
    const f = await this.lig.enviar("script.callFunction", {
      functionDeclaration: "(v) => globalThis.__livro.formatar(v)",
      arguments: [arg], target: { context: pagina.context }, awaitPromise: false,
    });
    return { valor: f.result.value };
  }
  async fecharPagina(pagina) {
    await this.lig.enviar("browsingContext.close", { context: pagina.context }).catch(() => {});
  }
  async encerrar() {
    if (this.lig) {
      await this.lig.enviar("browser.close", {}, {}, 5000).catch(() => {});
      this.lig.fechar();
    }
    this.proc?.kill();
    await new Promise(r => setTimeout(r, 300));
    rmSync(this.perfil, { recursive: true, force: true });
  }
}

// ---------------------------------------------------------------------
// Conferência de um bloco num navegador. Devolve a lista de falhas.

async function conferir(nav, bloco, estado) {
  const falhas = [];
  const aleatorio = bloco.classes.includes("aleatorio");
  let pagina = bloco.classes.includes("continua") ? estado.pagina : null;
  if (!pagina) {
    if (estado.pagina) await nav.fecharPagina(estado.pagina);
    pagina = estado.pagina = await nav.abrir();
  }
  if (bloco.atributos.pagina) {
    const caminho = resolve(AQUI, bloco.atributos.pagina);
    if (!existsSync(caminho)) {
      return [{ linha: bloco.linha, msg: `página não encontrada: ${bloco.atributos.pagina}` }];
    }
    await nav.navegar(pagina, `${estado.base}/${bloco.atributos.pagina}`);
  }
  if (bloco.atributos.entradas !== undefined) {
    const lista = bloco.atributos.entradas.split("|");
    await nav.json(pagina, `globalThis.__livro.definirEntradas(${JSON.stringify(lista)})`);
  }
  if (bloco.atributos.acoes !== undefined) {
    const lista = bloco.atributos.acoes.split("|");
    const problema = await nav.json(pagina,
      `globalThis.__livro.agir(${JSON.stringify(lista)}, true)`);
    if (problema) return [{ linha: bloco.linha, msg: `acoes: ${problema}` }];
  }
  for (const t of dividir(bloco)) {
    await nav.json(pagina, "globalThis.__livro.tirarSaida()");
    const r = await nav.rodar(pagina, t.codigo);
    const escrito = await nav.json(pagina, "globalThis.__livro.tirarSaida()");
    const linha = t.esperado?.linha ?? bloco.linha;
    if (r.erro) {
      if (t.esperado?.erro !== r.erro) {
        falhas.push({ linha, msg: `erro inesperado: ${r.mensagem}` +
          (t.esperado?.erro ? ` (esperado: ${t.esperado.erro})` : "") });
        break; // o resto do bloco depende do que falhou
      }
      continue;
    }
    if (!t.esperado) continue;
    if (t.esperado.erro) {
      falhas.push({ linha, msg: `esperava ${t.esperado.erro}, mas o trecho não deu erro` });
      continue;
    }
    if (aleatorio) continue;
    const obtido = escrito.length > 0 ? escrito : [r.valor];
    const esperado = t.esperado.linhas;
    if (obtido.join("\n") !== esperado.join("\n")) {
      falhas.push({ linha, msg: "resultado diferente:\n" +
        esperado.map(l => `      esperado: ${l}`).join("\n") + "\n" +
        obtido.map(l => `      obtido:   ${l}`).join("\n") });
    }
  }
  return falhas;
}

// Os pedaços de um bloco separados por linhas `// ...` (JavaScript) ou
// `<!-- ... -->` (HTML), sem as linhas em branco das pontas.
function pedacos(linhas) {
  const lista = [[]];
  for (const l of linhas) {
    if (/^\s*(\/\/ \.\.\.|<!-- \.\.\. -->)\s*$/.test(l)) lista.push([]);
    else lista.at(-1).push(l.replace(/\s+$/, ""));
  }
  return lista.map(p => {
    while (p.length && p[0] === "") p.shift();
    while (p.length && p.at(-1) === "") p.pop();
    return p.join("\n");
  }).filter(p => p !== "");
}

// Confere que cada pedaço do bloco está no arquivo, na ordem.
function conferirTexto(bloco, caminho, linhas) {
  const texto = readFileSync(caminho, "utf8").split("\n")
    .map(l => l.replace(/\s+$/, "")).join("\n");
  let desde = 0;
  for (const p of pedacos(linhas)) {
    const achou = texto.indexOf(p, desde);
    if (achou < 0) {
      return [{ linha: bloco.linha, msg: `o bloco não confere com ${caminho.slice(AQUI.length + 1)}:\n` +
        p.split("\n").map(l => `      ${l}`).join("\n") }];
    }
    desde = achou + p.length;
  }
  return [];
}

// Bloco de HTML, ou de JavaScript com .nao-verificar: só o texto. O
// JavaScript é comparado com o arquivo do <script src> da página.
function conferirHtml(bloco) {
  let caminho = resolve(AQUI, bloco.atributos.arquivo);
  if (!existsSync(caminho)) {
    return [{ linha: bloco.linha, msg: `arquivo não encontrado: ${bloco.atributos.arquivo}` }];
  }
  if (bloco.lingua === "javascript") {
    const src = /<script\s+src="([^"]+)"/.exec(readFileSync(caminho, "utf8"))?.[1];
    if (!src) return [{ linha: bloco.linha, msg: `a página não tem <script src>: ${bloco.atributos.arquivo}` }];
    caminho = resolve(dirname(caminho), src);
  }
  const linhas = bloco.codigo.filter(l => !/^\s*\/\/ (→|erro:)/.test(l));
  return conferirTexto(bloco, caminho, linhas);
}

// O bloco é o script.js de uma página de exemplos: confere o texto,
// abre a página e compara o que o console mostrou ao carregar.
async function conferirArquivo(nav, bloco, estado) {
  const html = resolve(AQUI, bloco.atributos.arquivo);
  if (!existsSync(html)) {
    return [{ linha: bloco.linha, msg: `página não encontrada: ${bloco.atributos.arquivo}` }];
  }
  const src = /<script\s+src="([^"]+)"/.exec(readFileSync(html, "utf8"))?.[1];
  if (!src) return [{ linha: bloco.linha, msg: `a página não tem <script src>: ${bloco.atributos.arquivo}` }];
  const codigo = [];
  const esperado = { linhas: [], erro: null };
  let linhaEsperado = bloco.linha;
  bloco.codigo.forEach((l, k) => {
    const saida = /^\s*\/\/ →(?: (.*))?$/.exec(l);
    const erro = /^\s*\/\/ erro: (\w+) (?:na linha (\d+)|no fim do arquivo)\s*$/.exec(l);
    if (saida || erro) {
      if (esperado.linhas.length === 0 && !esperado.erro) linhaEsperado = bloco.linha + k;
      if (erro) esperado.erro = { tipo: erro[1], linha: erro[2] ? Number(erro[2]) : "fim" };
      else esperado.linhas.push(saida[1] ?? "");
    } else {
      codigo.push(l);
    }
  });
  const script = resolve(dirname(html), src);
  // "no fim do arquivo": a última linha com texto ou a de baixo dela
  const linhasDoScript = existsSync(script)
    ? readFileSync(script, "utf8").replace(/\s+$/, "").split("\n").length : 0;
  const linhaConfere = (obtida, esperada) => esperada === "fim"
    ? obtida === linhasDoScript || obtida === linhasDoScript + 1
    : obtida === esperada;
  const descrever = (e) => e.linha === "fim" ? `${e.tipo} no fim do arquivo` : `${e.tipo} na linha ${e.linha}`;
  const falhas = existsSync(script) ? conferirTexto(bloco, script, codigo) : [];
  const temEsperado = esperado.linhas.length > 0 || esperado.erro;
  const lista = (bloco.atributos.entradas ?? "").split("|");
  const antes = PREAMBULO + `;(() => {
    const livro = globalThis.__livro;
    livro.erros = [];
    addEventListener("error", (e) => {
      livro.erros.push({ tipo: (e.error && e.error.name) || String(e.message), linha: e.lineno,
        mensagem: e.message, coluna: e.colno });
    });
    livro.definirEntradas(${JSON.stringify(bloco.atributos.entradas === undefined ? [] : lista)});
  })();`;
  if (estado.pagina) { await nav.fecharPagina(estado.pagina); estado.pagina = null; }
  const pagina = await nav.carregar(`${estado.base}/${bloco.atributos.arquivo}`, antes);
  let r;
  try {
    if (bloco.atributos.acoes !== undefined) {
      const lista = bloco.atributos.acoes.split("|");
      const problema = await nav.json(pagina,
        `globalThis.__livro.agir(${JSON.stringify(lista)}, false)`);
      if (problema) return [...falhas, { linha: bloco.linha, msg: `acoes: ${problema}` }];
    }
    r = await nav.json(pagina, "({ saida: globalThis.__livro.tirarSaida(), erros: globalThis.__livro.erros })");
  } finally {
    await nav.fecharPagina(pagina);
  }
  const erro = r.erros[0];
  if (process.env.MOSTRAR_MENSAGENS && erro) {
    console.log(`    ${bloco.arquivo}:${bloco.linha}: [${nav.nome}] linha ${erro.linha}, ` +
      `coluna ${erro.coluna}: ${erro.mensagem}`);
  }
  if (erro && (!esperado.erro || erro.tipo !== esperado.erro.tipo || !linhaConfere(erro.linha, esperado.erro.linha))) {
    falhas.push({ linha: linhaEsperado, msg: `erro inesperado: ${erro.tipo} na linha ${erro.linha}` +
      (esperado.erro ? ` (esperado: ${descrever(esperado.erro)})` : "") });
  } else if (!erro && esperado.erro) {
    falhas.push({ linha: linhaEsperado, msg: `esperava ${descrever(esperado.erro)}, ` +
      "mas a página não deu erro" });
  }
  if (temEsperado && !bloco.classes.includes("aleatorio") &&
      r.saida.join("\n") !== esperado.linhas.join("\n")) {
    falhas.push({ linha: linhaEsperado, msg: "o console mostrou outra coisa:\n" +
      esperado.linhas.map(l => `      esperado: ${l}`).join("\n") + "\n" +
      r.saida.map(l => `      obtido:   ${l}`).join("\n") });
  }
  return falhas;
}

async function conferirSintaxe(nav, bloco, estado) {
  if (!estado.pagina) estado.pagina = await nav.abrir();
  const codigo = bloco.codigo.join("\n");
  const msg = await nav.json(estado.pagina, `(() => {
    try { new Function(${JSON.stringify(codigo)}); return ""; }
    catch (e) { return e.name + ": " + e.message; } })()`);
  return msg ? [{ linha: bloco.linha, msg: `sintaxe: ${msg}` }] : [];
}

// ---------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);
  let navegadores = ["chrome", "firefox"];
  const i = args.indexOf("--navegador");
  if (i >= 0) { navegadores = [args[i + 1]]; args.splice(i, 2); }
  if (args.length === 0) {
    console.error("uso: verificar.mjs [--navegador chrome|firefox] arquivo.md...");
    process.exit(2);
  }
  const blocos = args.flatMap(lerBlocos);
  const contagem = { roda: 0, arquivo: 0, html: 0, sintaxe: 0, pula: 0 };
  for (const b of blocos) {
    if (b.lingua === "html" || (b.atributos.arquivo && b.classes.includes("nao-verificar"))) {
      b.modo = "html";
    } else if (b.classes.includes("nao-verificar")) b.modo = "pula";
    else if (b.atributos.arquivo) b.modo = "arquivo";
    else if (b.codigo.some(l => /^\s*\/\/ (→|erro:)/.test(l))) b.modo = "roda";
    else b.modo = "sintaxe";
    contagem[b.modo]++;
  }
  // o processo de um navegador, aberto pelo principal (ver o topo)
  const filho = process.env.VERIFICADOR_FILHO === "1";
  if (!filho) {
    console.log(`Trechos de JavaScript: ${contagem.roda} para rodar, ` +
      `${contagem.arquivo} de arquivo, ${contagem.sintaxe} só de sintaxe, ` +
      `${contagem.pula} pulados; ${contagem.html} só de texto (HTML e .nao-verificar com arquivo).`);
  }
  let total = 0;
  for (const b of filho ? [] : blocos.filter(b => b.modo === "html")) {
    for (const f of conferirHtml(b)) {
      console.log(`    ${b.arquivo}:${f.linha}: ${f.msg}`);
      total++;
    }
  }
  if (contagem.roda + contagem.arquivo + contagem.sintaxe === 0) {
    console.log(total ? `  ${total} falha(s).` : "  ok");
    return total ? 1 : 0;
  }

  if (navegadores.length > 1) {
    for (const qual of navegadores) {
      // o filho sai com o número de falhas (até 100); se ele quebrar,
      // o Node sai com 1 e mostra o erro, que conta como uma falha
      total += await new Promise((ok) => {
        spawn(process.execPath,
          [...process.execArgv, fileURLToPath(import.meta.url), "--navegador", qual, ...args],
          { stdio: "inherit", env: { ...process.env, VERIFICADOR_FILHO: "1" } })
          .on("exit", (c) => ok(c ?? 1));
      });
    }
    console.log(total ? `  ${total} falha(s).` : "  ok");
    return total ? 1 : 0;
  }

  let servidor = null;
  let base = null;
  if (blocos.some(b => (b.modo === "roda" && b.atributos.pagina) || b.modo === "arquivo")) {
    servidor = await servirExemplos();
    base = `http://127.0.0.1:${servidor.address().port}`;
  }
  for (const qual of navegadores) {
    const nav = qual === "firefox" ? new Firefox() : new Chrome();
    try {
      await nav.iniciar();
      console.log(`  ${nav.nome} ${nav.versao}`);
      const estado = { pagina: null, arquivo: null, base };
      for (const b of blocos) {
        if (b.modo === "pula" || b.modo === "html") continue;
        if (b.arquivo !== estado.arquivo) {
          if (estado.pagina) await nav.fecharPagina(estado.pagina);
          Object.assign(estado, { pagina: null, arquivo: b.arquivo });
        }
        let falhas;
        try {
          falhas = b.modo === "roda" ? await conferir(nav, b, estado)
            : b.modo === "arquivo" ? await conferirArquivo(nav, b, estado)
            : await conferirSintaxe(nav, b, estado);
        } catch (e) {
          falhas = [{ linha: b.linha, msg: e.message }];
          if (/sem resposta/.test(e.message)) {
            // o navegador ficou preso: recomeça com outro
            await nav.encerrar();
            await nav.iniciar();
            estado.pagina = null;
          }
        }
        for (const f of falhas) console.log(`    ${b.arquivo}:${f.linha}: ${f.msg}`);
        total += falhas.length;
      }
    } finally {
      await nav.encerrar();
    }
  }
  servidor?.close();
  if (filho) return Math.min(total, 100);
  console.log(total ? `  ${total} falha(s).` : "  ok");
  return total ? 1 : 0;
}

process.exitCode = await main();
