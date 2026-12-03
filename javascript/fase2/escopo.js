/**
 * Escopo em JavaScript: global, de funcao e de bloco.
 * Escopo e a regiao do codigo onde uma variavel existe e pode ser acessada. A pergunta que ele
 * responde e: "Daqui, eu consigo enxergar essa variavel?"
 * 
 * Em JavaScript ha tres niveis principais:
 * 
 * 1. Escopo Global.
 * Uma variavel declarada fora de qualquer funcao ou bloco e global. Qualquer parte do codigo 
 * consegue enxerga-la.
 */
const app = "Gamificacao";

function mostrar(){
    console.log(app); // "Gamificacao"
}

mostrar();
console.log(app); // "Gamificacao"
/**
 * O problema e que, como qualquer parte do codigo pode ler e alterar uma variavel global, ela e fonte
 * comum de bugs dificeis de rastrear. Por isso a regra pratica e usar o minimo possivel de globais.
 * 
 * Se voce atribuir um valor para uma variavel sem declarar (x = 10, sem let, const ou var), O JS 
 * cria uma global sem avisar. No modo estrito ("use strict", ou dentro do modulo ES) isso gera 
 * erro, o que e bom. 
 * 
 * 2. Escopo de funcao.
 * Tudo que e declarado dentro de uma funcao so existe dentro dela.
 */
function calcularXP(){
    const xpBase = 100;
    console.log(xpBase); // 100
}

calcularXP();
// console.log(xpBase); ReferenceError: xpBase is not defined.
/**
 * Cada chamada de funcao cria um escopo novo, e a variavel "morre" quando a funcao termina (com
 * uma excecao, as closures)
 * 
 * Isso vale para var, let e const: as tres respeitam o escopo da funcao.
 * 
 * 3. Escopo de bloco
 * Um bloco e qualquer trecho entre {}:if, for, while ou um bloco solto.
 * E aqui que var se diferencia de let e const:
 *  * let e const respeitam o bloco.
 *  * var ignora o bloco e "vaza" para funcao (ou para o global)
 */
if(true){
    var a = "var";
    let b = "let";
    const c = "const";
}

console.log(a); // "var" <- vazou do bloco.
// console.log(b); // ReferenceError
// console.log(c); // ReferenceError

// O bug classico do for com var
for(var i = 0; i < 3; i++){
    setTimeout(() => console.log(i), 100);
}
// imprime: 3, 3, 3
/**
 * Como var nao tem escopo de bloco, existe um unico i compartilhado pelas tres iteracoes.
 * Quando os setTimeout executam, o laco ja terminou e i vale 3.
 * 
 * Trocando por let:
 */
for(let i = 0; i < 3; i++){
    setTimeout(() => console.log(i), 100);
}
// imprime: 0, 1, 2
/**
 * Com let, cada iteracao ganha o seu proprio i
 * 
 * Como o JS procura uma variavel: a cadeia de escopos.
 * Os escopos ficam aninhados, como caixas dentro de caixas. Quando voce usa uma variavel, o JS
 * procura assim:
 *  1. No escopo atual.
 *  2. Se nao achar, no escopo de fora.
 *  3. E assim por diante, ate chegar ao global.
 *  4. Se nao achar em lugar nenhum, lanca ReferenceError.
 */
const nivel = 1; // global

function jogador(){
    const nome = "Ana"; // escopo da funcao

    if(true){
        const quest = "Beber agua"; // escopo do bloco
        console.log(nivel, nome, quest); // enxerga tudo "para fora"
    }
    // console.log(quest); ReferenceError, nao enxerga "para dentro"
}

jogador();

/**
 * Regra de ouro: o escopo de dentro enxerga o de fora, mas o de fora nunca enxerga o de dentro.
 * Isso se chama escopo lexico: o que conta e onde a funcao foi escrita no codigo, e nao de onde
 * ela foi chamada.
 */
const x = "global";

function testeA(){
    console.log(x); // "global"
}

function testeB(){
    const x = "local de b";
    testeA(); // imprime "global", porque testeA() foi escrita no escopo global.
}

testeB();

/**
 * Shadowing (sombreamento)
 * Se voce declara, num escopo interno, uma variavel com o mesmo nome de uma externa, a interna
 * "esconde" a externa ali dentro.
 */
let xp = 50;

function ganharXP(){
    let xp = 10; // outra variavel, que sombreia a de fora
    console.log(xp); // 10
}

ganharXP();
console.log(xp); // 50, a original nao foi alterada.
// E valido, mas costuma confundir. Prefira nomes diferentes.

/**
 * Hoisting e TDZ
 * As declaracoes sao icadas (hoisted) para o topo do escopo, mas de formas diferentes:
 */
console.log(hoistedVar); // undefined: var e icada e ja comeca com undefined
var hoistedVar = 1;

// console.log(hoistedLet); ReferenceError
let hoistedLet = 2;
/**
 * let e const tambem sao icadas, mas ficam numa TDZ (Temporal Dead Zone) ate a linha da declaracao.
 * Isso e bom, porque voce descobre o erro na hora em vez de trabalhar com um undefined silencioso.
 * 
 * Resumo:
 * 
 * var: escopo de funcao, vaza do bloco, pode ser reatribuido, sobre hoisting e tem como valor undefined.
 * let: escopo de bloco, nao vaza do bloco, pode ser reatribuido, fica na TDZ.
 * const: escopo de bloco, nao vaza do bloco, nao pode ser reatribuido, fica na TDZ.
 * 
 * Na pratica:
 *  - Usar const por padrao.
 *  - Usar let quando precisar reatribuir.
 *  - Evitar var em codigo novo.
 *  - Declarar as variaveis no menor escopo possivel.
 */