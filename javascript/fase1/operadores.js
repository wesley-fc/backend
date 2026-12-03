/**
 * Operadores em JavaScript
 * Operadores sao simbolos que fazem uma operacao com valores (os operandos). Eles se dividem em tres grupos
 * principais.
 * 
 * 1. Operadores aritmeticos
 * Servem para fazer contas:
 * + -> soma -> 5 + 2 -> 7
 * - -> subtracao -> 5 - 2 -> 3
 * * -> multiplicacao -> 5 * 2 -> 10
 * / -> divisao -> 5 / 2 -> 2.5
 * % -> resto da divisao (modulo) -> 5 % 2 -> 1
 * ** -> potencia -> 5 ** 2 -> 25
 * ++ / -- -> soma / subtrai 1 
 * 
 * Alguns detalhes que costumam pegar quem ta comecando:
 */
// O + tambem junta strings (concatenacao)
console.log("10" + 5); // "105"
console.log("10" - 5); // 5 -> o - converte a string para numero

// Divisao por zero nao da erro.
console.log(10 / 0); // Infinity

// Conta com valor que nao e numero.
console.log("abc" * 2); // NaN (Not a Number)

// % e muito usado para saber se o numero e par.
console.log(10 % 2 == 0); // true -> par

// Prefixo vs Sufixo no ++ ou --:
let a = 5;
console.log(a++); // 5 -> mostra primeiro, soma depois.
console.log(a); // 6

let b = 5;
console.log(++b); // 6 -> soma primeiro, mostra depois.

/**
 * 2. Operadores de comparacao.
 * Comparam dois valores e retornam true ou false.
 * >, <, >=, <= funcionam como na matematica. O ponto que mais importa aqui e a diferenca entre == e ===
 * 
 * == (igualdade frouxa)
 * Antes de comparar, ele converte os tipos para que fiquem iguais (isso se chama type coercion):
 */
console.log(5 == "5"); // true -> converteu "5" para numero
console.log(0 == false); // true 
console.log("" == false); // true 
console.log(null == undefined); // true 

/**
 * === (igualdade estrita)
 * Compara o valor e o tipo, sem converter nada:
 */
console.log(5 === "5"); // false -> number vs string
console.log(0 === false); // false
console.log(null === undefined); // false
console.log(5 === 5); // true
/**
 * O mesmo vale para a diferenca: != (frouxa) e !== (estrita).
 * Regra pratica: use sempre === e !==. As conversoes automaticas do == causam bugs dificeis de achar.
 * A unica excecao comum e valor == null, que testa null e undefined de uma so vez.
 * Uma curiosidade: NaN === NaN da false. Para testar NaN, use Number.isNaN(valor).
 */

/**
 * 3. Operadores logicos.
 * Antes de entender esses operadores, voce precisa saber o que sao valores falsy.
 * Em JavaScript, estes valores contam como "falso":
 * false, 0, "", 0n, -0, undefined, NaN, null
 * Todo o resto e truthy, inclusive "0", [] e {}
 * 
 * && (E)
 * Retorna true so se os dois forem verdadeiros
 */
console.log(true && true); // true
console.log(true && false); // false
/**
 * Na pratica, ele retorna o primeiro valor falsy que encontrar ou, se nao houver nenhum, o ultimo valor:
 */
console.log("oi" && 42); // 42
console.log(0 && "oi"); // 0
// Uso comum: so executa se a condicao for verdadeira -> usuarioLogado && mostrarPainel();

/**
 * || (OU)
 * Retorna true se pelo menos um lado for verdadeiro. Na pratica, ele retorna o primeiro valor truthy
 */
console.log(false || "padrao"); // "padrao"
console.log("Joao" || "padrao"); // "Joao"
// Uso comum: definir um valor padrao -> const nome = nomeDigitado || "Visitante";

/**
 * ?? (Nullish Coalescing)
 * Parece com o ||, mas so usa o valor da direita quando o da esquerda e null ou undefined.
 * Valores como 0 e "" sao mantidos.
 * 
 * Exemplo onde || falha:
 */
const quantidade = 0;
console.log(quantidade || 10); // 10 -> o 0 e falsy, entao foi trocado.
console.log(quantidade ?? 10); // 0 -> o O e um valor valido e foi mantido.
console.log(null ?? "padrao"); // "padrao"
console.log(undefined ?? "padrao"); // "padrao"
console.log("" ?? "padrao"); // ""
console.log(false ?? "padrao"); // false
/**
 * Quando usar cada um: use ?? quando 0, "" ou false forem valores validos (preco, quantidade, configuracao).
 * Use || quando qualquer valor "vazio" deve ser trocado pelo padrao.
 */

/**
 * ! (NAO)
 * Inverte o valor: !true da false. Com dois (!!valor) voce converte qualquer coisa para booleano.
 */
console.log(!!"texto"); // true 
console.log(!!0); // false 
/**
 * Resumo rapido:
 *  - aritmeticos: fazem contas, cuidado com + em strings.
 *  - comparacao: prefira sempre ===, porque o == converte os tipos sem avisar.
 *  - && e || retornam um dos valores, nao necessariamente true ou false, e sao muito usados em atalhos de 
 * codigo.
 *  - ?? e a forma segura de dar valor padrao sem perder 0, false ou "".
 */