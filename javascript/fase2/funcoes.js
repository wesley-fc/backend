/**
 * Em JavaScript existem tres formas principais de criar funcoes. Elas parecem fazer a mesma coisa, mas se comportam de forma 
 * diferente em alguns pontos importantes.
 * 
 * 1. Declaracao de funcao (function declaration)
 */
function somar(a, b){
    return a + b;
}
console.log(somar(2, 3)); // 5
/**
 * E a forma "classica": comeca com a palavra function e precisa ter um nome.
 * 
 * Caracteristica principal: hoisting completo. O JavaScript "ica" a declaracao inteira para o topo do 
 * escopo antes de executar o codigo. Por isso da para chamar a funcao antes da linha onde ela foi escrita.
 */
console.log(dobro(4)); // 8, funciona!
function dobro(n){
    return n * 2;
}

/**
 * 2. Function expression (expressao de funcao)
 */
const subtrair = function(a, b) {
    return a - b;
};
console.log(subtrair(10, 5));
/**
 * Aqui a funcao e um valor atribuido a uma variavel. Ela pode ser anonima, como no exemplo, ou ter 
 * nome (function subtrair(a, b){...}). O nome ajuda em stack traces e em recursao.
 * 
 * Diferenca principal: nao pode ser chamada antes de ser definida. So a variavel sofre hoisting, e 
 * com const / let ela fica na temporal dead zone ate a linha de atribuicao:
 */
// console.log(triplo(4)); ReferenceError: Cannot access "triplo" before initialization.
const triplo = function triplo(n){
    return triplo * 3;
}
/**
 * Isso forca uma ordem mais previsivel no codigo. Function expressions tambem sao muito usadas
 * para passar funcoes como argumentos.
 */
setTimeout(function(){
    console.log("Passou 1 segundo");
}, 1000);

/**
 * 3. Arrow Function
 */
const multiplicar = (a, b) => {
    return a * b;
};
/**
 * Foi introduzida no ES6 (2015). Tambem e uma expressao, entao segue a mesma regra de hoisting de function expression, mas tem uma 
 * sintaxe mais curta e algumas diferencas de comportamento.
 * Sintaxe enxuta:
 */
const dividir = (a, b) => a / b; // retorno implicito (sem chaves e sem return)
const quadruplo = n => n * 4; // um parametro: parenteses opcionais.
const ola = () => "ola"; // sem parametros: parenteses obrigatorios.
const criar = () => ({id: 1}); // retornar objeto: envolva em parenteses.

console.log(dividir(20, 5));
console.log(quadruplo(10));
console.log(ola());
console.log(criar());

// E otimo para callbacks:
const numeros = [1, 2, 3];
const quintuplo = numeros.map(n => n * 5); // [5, 10, 15]
console.log(quintuplo);
/**
 * A diferenca mais importante: o this. A arrow function nao tem this proprio. Ela usa o this do escopo onde foi criada (chamado
 * de this lexico). Ja as funcoes normais definem o this de acordo com quem as chama.
 */
const pessoa = {
    nome: "Ana",

    falarNormal: function(){
        console.log(this.nome);
    },

    falarArrow: () => {
        console.log(this.nome);
    }
};
pessoa.falarNormal(); // "Ana"
pessoa.falarArrow(); // undefined, porque o this nao e "pessoa"
/**
 * Por isso nao use arrow function como metodo de objeto quando precisar do this. Por outro lado, ela
 * resolve um problema classico dentro de callbacks:
 */
const contador = {
    valor: 0,
    iniciar() {
        const id = setInterval(() => {
            this.valor++; // o this continua sendo "contador"
            console.log(this.valor);

            if(this.valor === 5){
                clearInterval(id); // para o intervalo
                console.log("fim");
            }
        }, 1000);
    },
};
contador.iniciar();
/**
 * Com uma function normal no lugar da arrow, o this dentro do setInterval nao seria o contador.
 * Outras limitacoes da arrow function:
 *  * Nao pode ser usada como construtora (new da erro).
 *  * Nao tem objeto arguments. Use rest parameters no lugar: (...args) => args.length.
 * 
 * Resumo comparativo.
 * Hoisting -> somente declaracao de funcao classica.
 * this proprio -> somente function expression e declaracao de funcao classica.
 * Tem arguments -> somente function expression e declaracao de funcao classica.
 * Retorno implicito -> somente arrow function.
 * 
 * Quando usar cada uma? (Regra pratica)
 *  * Declaracoes: funcoes "principais" e reutilizaveis de um modulo, como function calcularTotal(pedido){...}
 *  * Arrow function: callbacks (map, filter, then, eventos) e funcoes curtas. 
 * Hoje e o padrao em muito codigo moderno, principalmente em React.
 *  * Function expression: menos comum hoje, mas aparece quando voce quer uma funcao atribuida a uma variavel
 * e precisa do this dinamica ou de arguments.
 */