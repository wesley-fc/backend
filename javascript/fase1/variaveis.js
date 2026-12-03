/**
 * Em javascript existem 3 formas de declarar variaveis: var, let e const. var e a forma original.
 * let e const chegaram no ES6 (2015) para corrigir os problemas dela.
 * 
 * const: valor que nao sera reatribuido.
 */
const nome = "Ana";
// nome = "Bia"; TypeError: Assigment to constant variable.
/**
 * Um detalhe importante: const impede a reatribuicao de uma variavel, mas nao torna o valor imutavel.
 * Com objetos e arrays, o conteudo ainda pode mudar:
 */
const usuario = {nome: "Ana"};
usuario.nome = "Bia"; // funciona (alteramos uma propriedade)
// usuario = {nome: "Chris"}; erro tentou reatribuir
const lista = [1, 2];
lista.push(3); // funciona

/**
 * let: valor que vai mudar
 */
let contador = 0;
contador = contador + 1; // ok
for(let i = 0; i < 3; i++){  } // ok

/**
 * Escopo de bloco: a grande diferenca.
 * let e const tem escopo de bloco: so existem dentro das {} onde foram declaradas.
 * ja var tem escopo de funcao e ignora blocos como if e for:
 */
if(true){
    var a = 1;
    let b = 2;
}
console.log(a); // 1 "vazou" do if
// console.log(b); ReferenceError: b is not defined

/**
 * Hoisting com undefined.
 * Declaracoes com var sao "icadas" para o topo da funcao e inicializadas com undefined. 
 * Por isso da para usar variaveis antes de declarar, sem erro:
 */
console.log(x); // undefined (deveria ser erro!)
var x = 5;

// console.log(y); ReferenceError
let y = 5;
/**
 * let e const tambem sofrem hoisting, mas ficam na chamada Temporal Dead Zone ate a linha da declaracao.
 * Usar antes dela gera erro, e isso o que voce quer: o problema aparece cedo.
 */

// Permite redeclarar a mesma variavel sem aviso:
var total = 10;
var total = 20; // passa sem erro, sobrescreveu sem perceber.

let soma = 10;
// let soma = 20; SyntaxError

// O bug classico do loop com callbacks:
for(var i = 0; i < 3; i++){
    setTimeout(() => console.log(i), 100);
}
// imprime 3, 3, 3

for(let i = 0; i < 3; i++){
    setTimeout(() => console.log(i), 100);
}
// imprime 0, 1, 2
/**
 * Com var existe um unico i compartilhado, que ja vale 3 quando as callbacks rodam. 
 * Com let cada volta no loop cria um i novo.
 * 
 * No escopo global, var vira propriedade do window (no navegador), poluindo o objeto global.
 * 
 * Regra pratica: 
 * 1. Usar const por padrao.
 * 2. Troque para let so quando precisar reatribuir o valor (contadores, acumuladores, variaveis que mudam
 * num loop)
 * 3. Nunca use var em codigo novo. Voce so vai encontra-lo em codigo legado.
 */