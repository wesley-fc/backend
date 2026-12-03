const menuOpcoes = document.querySelectorAll(".nav-link"); 
menuOpcoes.forEach((opcao) => {
    opcao.addEventListener("click", (evento) => {
        evento.preventDefault();
        menuOpcoes.forEach((i) => i.classList.remove("ativo"));
        opcao.classList.add("ativo");
    });
});

const contadorDeQuests = document.querySelector("#contador-de-quests");
const atualizarContador = () => {
    const tasksMarcadas = document.querySelectorAll(".quest.feita").length;
    contadorDeQuests.textContent = tasksMarcadas;
};

const quests = document.querySelectorAll(".quest");
quests.forEach((quest) => {
    quest.addEventListener("click", () => {
        quest.classList.toggle("feita");
        atualizarContador();
    });
});

const dias = document.querySelectorAll(".dias");
dias.forEach((dia) => {
    dia.addEventListener("click", () => {
        dia.classList.toggle("ativo");
    });
});