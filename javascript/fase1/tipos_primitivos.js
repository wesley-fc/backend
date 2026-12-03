/**
 * Em Javascript, os tipos primitivos sao os valores mais basicos da linguagem. 
 * Duas caracteristicas definem todos eles:
 *  - Sao imutaveis. Voce nao altera um primitivo, so cria um novo. Por exemplo, "oi".toUpperCase() devolve 
 * uma string nova e original continua igual.
 *  - Sao comparados e copiados por valor. Ja objetos, arrays e funcoes sao comparados por referencia.
 */
let a = 10;
let b = a; // copia o valor
b = 20;
console.log(a); // 10, porque "a" nao foi afetado.

let obj1 = {x: 1}; 
let obj2 = obj1; // copia a referencia
obj2.x = 99;
console.log(obj1.x); // 99, porque os dois apontam para o mesmo objeto.

/**
 * 1. string
 * Representa texto. Pode ser escrito com aspas simples, duplas ou crases (template literals)
 */
const nome = "Ana";
const saudacao = `Ola, ${nome}!`; // interpolacao com crase
console.log(saudacao.length); // 9

/**
 * 2. number
 * Representa inteiros e decimais no mesmo tipo, ja que JS nao separa int de float. Por baixo, usa o padrao
 * de ponto flutuante IEEE 754, e dai vem algumas pegadinhas:
 */
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(10 / 0); // Infinity
console.log("abc" * 2); // NaN ("Not a Number", mas o typeof dele e "number"!)
console.log(Number.isNaN(NaN)); // true, o jeito certo de testar NaN

/**
 * 3. boolean
 * So tem dois valores: true ou false. E usado em condicoes.
 * Vale entender o conceito de truthy/falsy: em um if, todo valor e convertido para booleano.
 * Os valores falsy sao: false, 0, -0, 0n, "", null, undefined, NaN. 
 * Todo o resto e truthy, inclusive "0", [] e {}
 */
if("") console.log("nao roda");
if([]) console.log("roda!"); // array vazio e truthy

/**
 * 4. undefined
 * Significa "ainda nao tem valor". Normalmente e o proprio JS que atribui esse valor:
 */
let x;
console.log(x); // undefined (declarada sem valor)

function f() {}
console.log(f()); // undefined (funcao sem return)

const pessoa = {};
console.log(pessoa.idade); // undefined (propriedade inexistente)

/**
 * 5. null
 * Significa "ausencia intencional de valor". E voce, o programador, quem atribui esse valor para dizer
 * "aqui nao tem nada, de proposito".
 */
let usuarioLogado = null; // ninguem logado ainda.
/**
 * Diferenca pratica: undefined e "nao foi definido" e null e "foi definido como vazio".
 * Uma curiosidade famosa: typeof null retorna "object". E um bug historico da primeira versao do JS
 * que nunca foi corrigido para nao quebrar sites antigos. Para testar null, use valor === null.
 */
console.log(null == undefined); // true (comparacao frouxa)
console.log(null === undefined); // false (comparacao estrita, use sempre ===)

/**
 * 6. symbol (ES6)
 * Cria um identificador unico e imutavel. Mesmo dois simbolos com a mesma descricao sao diferentes entre si.
 */
const id1 = Symbol("id");
const id2 = Symbol("id");
console.log(id1 === id2); // false
/**
 * O uso principal e como chave de propriedade que nao colide com outras chaves. Isso e util em bibliotecas,
 * para adicionar algo a um objeto sem risco de sobrescrever uma propriedade existente. 
 * Chaves symbol tambem nao aparecem em for...in nem em Object.keys()
 */
const ID = Symbol("id");
const user = {nome: "Ana", [ID]: 123};
console.log(Object.keys(user)); // ["nome"]
/**
 * No dia a dia de iniciante voce vai usar pouco, mas vai encontra-lo em coisas como Symbol.iterator, que e 
 * o que faz arrays funcionarem no for...of
 */

/**
 * 7. bigint (ES2020)
 * Representa inteiros de tamanho arbitrario, alem do limite seguro do number. 
 * Voce cria um colocando n no final.   
 */
const grande = 9007199254740993n;
console.log(grande * 2n); // 18014398509481986n

// Nao da para misturar com number diretamente:
// console.log(10n + 5); TypeError
console.log(10n + BigInt(5)); // 15n

/**
 * E util para IDs muito grandes (alguns bancos de dados e APIs usam), criptografia e calculos financeiros 
 * com inteiros enormes. Ele nao aceita decimais: 5n / 2n da 2n.
 * 
 * Resumo com typeof 
 * "texto" -> string
 * 42, 3.14, NaN -> number
 * true -> boolean
 * undefined -> undefined
 * null -> object (bug historico)
 * Symbol() -> symbol
 * 10n -> bigint
 * 
 * Tudo o que nao e primitivo e object, incluindo arrays, funcoes, datas etc... (funcoes retornam function no
 * typeof, mas tecnicamente sao objetos).
 */