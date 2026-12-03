/**
 * Os lacos (loops) servem para repetir um bloco de codigo varias vezes. 
 * Em JavaScript existem quatro formas principais, cada uma com um uso mais indicado.
 * 
 * 1. for: quando voce controla o contador
 * E o laco classico. Ele tem tres partes: inicio, condicao e incremento.
 */
for(let i = 0; i < 5; i++){
    console.log(i); // 0, 1, 2, 3, 4
}
/**
 * let i = 0 roda uma vez, no comeco.
 * i < 5 e testado antes de cada volta. Se for false, o laco para.
 * i++ roda depois de cada volta.
 * 
 * Use quando: voce sabe quantas vezes quer repetir ou precisa do indice. Por 
 * exemplo, para percorrer um array de tras para frente ou pulando de 2 em 2.
 */
const frutas = ["maca", "banana", "uva"];
for(let i = frutas.length - 1; i >= 0; i--){
    console.log(i, frutas[i]);
}

/**
 * 2. while: quando voce nao sabe quantas vezes vai repetir.
 * Ele repete enquanto a condicao for verdadeira.
 */
let tentativas = 0;
let sucesso = false;
while(!sucesso){
    tentativas++;
    sucesso = Math.random() > 0.8; // simula algo que pode dar certo ou nao.
}
console.log(`Conseguiu apos ${tentativas} tentativas`);
/**
 * Cuidado: se a condicao nunca virar false, voce cria um loop infinito e o 
 * programa trava.
 * Existem tambem a variacao do...while, que executa pelo menos uma vez antes
 * de testar a condicao:
 */
let n = 10;
do {
    console.log(n); // imprime 10 mesmo que a condicao seja falsa
} while(n < 5);
/**
 * Use quando: a parada depende de algo que acontece durante a execucao, como ler
 * dados ate acabar, tentar de novo ate dar certo ou rodar um menu ate o usuario
 * sair.
 * 
 * 3. for...of: percorre os valores de algo iteravel.
 * E o jeito mais limpo de percorrer arrays, strings, map, set etc... 
 * Ele entrega o valor de cada item, sem voce se preocupar com indice.
 */
for(const fruta of frutas){
    console.log(fruta); 
}
// maca, banana, uva.

for(const letra of "wesley"){
    console.log(letra);
}
// w e s l e y
// Se precisar do indice tambem, use .entries():
for(const [i, fruta] of frutas.entries()){
    console.log(i, fruta);
}
// 0 maca, 1 banana, 2 uva
// Use quando: quer passar por todos os itens de uma lista. 
// E a escolha padrao para arrays no dia a dia.

/**
 * 4. for...in: percorrer as chaves de um objeto.
 * Ele entrega o nome das propriedades (as chaves), nao os valores.
 */
const usuario = {
    nome: "Ana",
    idade: 25,
    cidade: "SP",
};

for(const chave in usuario){
    console.log(chave, usuario[chave]);
}
// nome Ana
// idade 25
// cidade SP

/**
 * Evite for...in em arrays. Ele devolve os indices como strings ("0", "1"...)
 * pode incluir propriedades herdadas e a ordem nao e a ideal para listas:
 */
for(const i in ['a', 'b']){
    console.log(typeof i, i); // string
}
/**
 * Hoje muita gente prefere Object.entries com for...of, que da acesso a chave
 * e valor de forma mais segura:
 */
for(const [chave, valor] of Object.entries(usuario)){
    console.log(chave, valor);
}

/**
 * break e continue (valem para todos)
 */
for(const n of [1, 2, 3, 4, 5, 6]){
    if(n == 2) continue; // pula esta volta e vai para a proxima.
    if(n == 5) break; // sai do laco completamente.
    console.log(n);
}
// 1, 3, 4

/**
 * Resumo rapido:
 * for -> o que voce definir (geralmente um indice) -> 
 * numero conhecido de repeticoes, controle fino do indice.
 * while -> nada, so repete -> repetir ate uma condicao mudar.
 * for...of -> valores -> arrays, strings, Map, Set.
 * for...in -> chaves -> propriedades de objetos.
 * for...of pode ser usado para objetos, usando Object.entries(obj).
 * 
 * Dica para memorizar: of entrega os valores (of = o que tem dentro); in entrega
 * o indice ou nome da chave (in = indice/chave).
 */