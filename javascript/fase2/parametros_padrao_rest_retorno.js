/**
 * 1. Parametros padrao
 * Um parametro padrao e o valor que o parametro recebe quando o argumento nao e o passado na 
 * chamada, ou quando e passado como undefined
 */
function saudar(nome = "visitante", saudacao = "ola"){
    return `${saudacao}, ${nome}`;
}

console.log(saudar()); // "Ola, visitante"
console.log(saudar("Ana")); // "Ola, Ana"
console.log(saudar("Ana", "Bom dia")); // "Bom dia, Ana"
console.log(saudar(undefined, "Oi")); // "Oi, visitante" -> undefined ativa o padrao
console.log(saudar(null)); // "Oi, null" -> null NAO ativa o padrao
/**
 * Algumas coisas que valem saber:
 *  - So undefined ativa o padrao. Valores como null, 0 ou "" sao usados como foram passados.
 *  - O padrao pode usar parametros anteriores:
 */
function criarRetangulo(largura, altura = largura){
    return {largura, altura};
}
console.log(criarRetangulo(5)); // {largura: 5, altura: 5}
/**
 *  - O padrao e calculado a cada chamada. Entao function f(lista = []) cria um array novo 
 * em cada chamada.
 * 
 * Antes do ES6, o padrao era feito com nome = nome || "visitante". Isso tinha um problema:
 * valores como 0 e "" tambem eram trocados pelo padrao.
 * 
 * 2. Parametros rest (...args)
 * O rest junta todos os argumentos que sobrarem num array de verdade. Com ele, a funcao aceita
 * qualquer quantidade de argumentos.
 */
function somar(...numeros){
    return numeros.reduce((total, n) => total + n, 0);
}
console.log(somar(1, 2)); // 3
console.log(somar(1, 2, 3, 4)); // 10
console.log(somar()); // 0
/**
 * Voce pode combinar o rest com parametros normais:
 */
function registrar(nivel, ...mensagens){
    console.log(`[${nivel}]`, mensagens.join(" "));
}
registrar("ERRO", "Falha ao", "conectar no banco");
// [ERRO] Falha ao conectar no banco
/**
 * Regras:
 *  - So pode existir um rest, ele tem que ser o ultimo parametro. function(a..., b) da erro.
 *  - O rest substitui o antigo arguments. A vantagem e que ele e um array de verdade (aceita map, filter, reduce)
 *  e funciona em arrow functions, onde arguments nao existe.
 * 
 * Nao confunda com spread. Os dois usam ..., mas fazem o contrario:
 *  - Rest, na definicao da funcao, junta os argumentos num array: function f(...args)
 *  - Spread, na chamada, espalha um array em argumentos: somar(...[1, 2, 3])
 * 
 * 3. Retorno (return)
 * O return faz duas coisas: devolve o valor e encerra a funcao na hora.
 */
function dividir(a, b){
    if(b === 0){
        return "Nao e possivel dividir por zero"; // sai aqui
    }
    return a / b;
}
console.log(dividir(10, 0)); // "Nao e possivel dividir por zero"
console.log(dividir(10, 2)); // 5
/**
 * Pontos importantes:
 *  - Sem return, a funcao devolve undefined.
 */
function nada(){}
console.log(nada()); // undefined
/**
 * - Return antecipado (early return ou guard clause). E muito usado no backend para validar 
 * dados logo no comeco da funcao, sem precisar aninhar varios if.
 * - Para devolver varios valores, use um objeto ou um array:
 */
function estatisticas(...nums){
    const soma = nums.reduce((total, n) => total + n, 0);
    return {soma, media: soma / nums.length}; 
}
const {soma, media} = estatisticas(2, 4, 6); // soma = 12, media = 4
/**
 *  - Arrow functions com retorno implicito. Se nao houver chaves, a expressao e retornada automaticamente:
 */
const dobro = n => n * 2;
const criarUser = nome => ({nome}); // objeto precisa de parenteses
console.log(dobro(10)); // 20
console.log(criarUser("Wesley")); // {nome: "Wesley"}

/**
 * Cuidado com quebra de linha depois do return:
 *  return // O js insere um ";" aqui e retorna undefined
 *      {ok: true}; 
 * 
 * Exemplo juntando os tres:
 */
function criarPedido(cliente, desconto = 0, ...itens){
    if(itens.length === 0) return null; // early return
    const total = itens.reduce((total, item) => total + item.preco, 0);
    return {cliente, itens, total: total * (1 - desconto)};
}
console.log(criarPedido("Wesley", 0.2, {nome: "Teclado", preco: 200}, {nome: "Mouse", preco: 300}));
