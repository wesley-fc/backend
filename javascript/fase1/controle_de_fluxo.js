/**
 * Controle de fluxo em JavaScript
 * Controle de fluxo e o que permite ao codigo tomar decisoes: executar um trecho
 * ou outro conforme uma condicao. 
 * Em Js as tres formas principais sao if/else, switch e o operador ternario.
 * 
 * 1. if / else if / else
 * E a forma mais comum e flexivel. Avalia uma condicao e executa um bloco se ela 
 * for verdadeira.
 */
const idade = 11;

if(idade >= 18){
    console.log("Maior de idade");
} else if(idade >= 12){
    console.log("Adolescente");
} else {
    console.log("Crianca");
}
/**
 * - As condicoes sao testadas de cima para baixo. Quando a primeira for verdadeira
 * as outras sao ignoradas.
 * - O else e opcional e pega "todo o resto".
 * 
 * Truthy e falsy (importante)
 * O if nao exige um booleano. Ele converte o valor para true ou false. 
 * Os valores falsys sao so estes:
 * 0, 0n, -0, NaN, "", false, null, undefined 
 * 
 * Todo o resto e truthy inclusive:
 * "0", "false", [], {}
 */
const nome = "";
if(nome){
    console.log("Tem nome");
} else {
    console.log("Nome vazio"); // <- cai aqui.
}

if([]) console.log("Array vazio e truthy"); // executa

/**
 * Early return (boa pratica)
 * Em funcoes, em vez de aninhar muitos if, saia cedo:
 */
// Aninhado (Ma pratica)
function processar(pedido){
    if(pedido){
        if(pedido.items.length > 0){
            // logica...
        }
    }
}

function processarComEarlyReturn(pedido){
    if(!pedido) return;
    if(pedido.items.length === 0) return;
    // logica...
}
// Fica mais legivel, e voce vai ver muito isso em codigo backend.

/**
 * 2. switch
 * Serve para comparar um mesmo valor com varias opcoes fixas.
 */
const status = "pago";

switch(status){
    case "pendente":
        console.log("Aguardando pagamento");
        break;
    case "pago":
        console.log("Pagamento confirmado");
        break;
    case "cancelado":
    case "estornado": // dois casos com a mesma acao
        console.log("Pedido encerrado");
        break;
    default:
        console.log("Status desconhecido");
}
/**
 * Pontos de atencao:
 *  - O switch usa comparacao estrita (===), entao "1" nao casa com 1.
 *  - Nao esqueca o break. Sem ele, a execucao "cai" para o proximo case (o chamado fall-through). As vezes
 * isso e proposital, como no cancelado / estornado acima, mas na maioria das vezes e bug.
 *  - Dentro de uma funcao, da para usar return em vez de break:
 */
function descricaoStatus(status){
    switch(status){
        case "pendente": return "Aguardando pagamento";
        case "pago": return "Pagamento confirmado";
        default: return "Desconhecido";
    }
}
/**
 * Alternativa moderna: objeto de mapeamento.
 * Quando o switch so traduz um valor em outro, um objeto costuma ficar mais
 */
const descricoes = {
    pendente: "Aguardando pagamento",
    pago: "Pagamento confirmado",
    cancelado: "Pedido encerrado",
};
const texto = descricoes[status] ?? "Desconhecido";

/**
 * 3. Operador ternario ? :
 * E um if / else em uma expressao, ou seja,  ele retorna um valor.
 * condicao ? valorSeVerdadeiro : valorSeFalso
 */
const tipo = idade >= 18 ? "adulto" : "menor";
console.log(tipo); // "adulto"
/**
 * Usos tipicos:
 *  - em templates strings
 *  - em retornos
 */
const qtd = 10;
console.log(`Voce tem ${qtd} ${qtd === 1 ? "item" : "itens"}`);
const cliente = {vip: true};
const desconto = (cliente) => (cliente.vip ? 0.2 : 0);
console.log(desconto(cliente));
/**
 * Evite encadear ternarios, porque a leitura fica dificil rapidinho:
 */
const faixa = idade < 12 ? "crianca" : idade < 18 ? "adolescente" : "adulto"; // dificil de ler
// Nesse caso, prefira if e else.

/**
 * Bonus: operadores logicos como controle de fluxo.
 * Voce vai ver muito isso em codigo real:
 */
const usuario = {nome: "wesley"};
// && -> so executa se a esquerda for truthy
usuario && console.log(usuario.nome);

const process = {env: {PORT: 0}};
// || -> valor padrao se o da esquerda for falsy
const porta = process.env.PORT || 3000;
console.log(porta);

// ?? -> valor padrao so se for null ou undefined
const config = {limite: 0};
const limite = config.limite ?? 10; // se limite for 0, mantem 0 (com || viraria 10)
console.log(limite);

// ?. -> acesso seguro
const cidade = usuario?.endereco?.cidade;
console.log(cidade);
/**
 * A diferenca entre || e ?? cai bastante em entrevistas: 
 * || troca qualquer falsy
 * ?? troca apenas null / undefined 
 * 
 * Quando usar cada um?
 * Condicoes variadas ou complexas (>, &&, intervalos) -> if, else if, else
 * Um valor comparado com varias opcoes fixas -> switch (ou um objeto de mapeamento)
 * Escolher entre dois valores numa expressao -> ternario
 * Valor padrao -> ?? ou || 
 */