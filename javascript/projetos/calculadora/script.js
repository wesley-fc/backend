const calculadora = document.querySelector(".calculadora");
const conta = document.querySelector("#conta");
const resultado = document.querySelector("#resultado");

let primeiroNumero = "";
let segundoNumero = "";
let operador = "";

const calcular = (primeiroNumero, segundoNumero, operador) => {
    if(!primeiroNumero || !segundoNumero || !operador) return;

    const primeiro = Number(primeiroNumero);
    const segundo = Number(segundoNumero);

    if(operador === "+") return primeiro + segundo;
    if(operador === "-") return primeiro - segundo;
    if(operador === "*") return primeiro * segundo;
    if(operador === "/") return primeiro / segundo;
};

const limpar = () => {
    primeiroNumero = "";
    segundoNumero = "";
    operador = "";
    conta.textContent = "";
}

calculadora.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if(!botao) return;
    
    const valor = botao.textContent;
    if(valor === "="){
        resultado.textContent = calcular(primeiroNumero, segundoNumero, operador);
        limpar();
        return;
    }
    
    if("+-*/".includes(valor)){
        if(!primeiroNumero) return;
        operador = valor;
    } else {
        if(!operador){
            primeiroNumero += valor;
        } else {
            segundoNumero += valor;
        }
    }
    conta.textContent = primeiroNumero + operador + segundoNumero;
});