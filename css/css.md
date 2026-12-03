O CSS (Cascading Style Sheets ou folhas de estilo em cascata) e uma linguagem de estilizacao usada para definir a aparencia e o layout de documentos na web, como paginas escritas em HTML ou XML.

padding -> (espaco interno): o padding afasta o conteudo da borda (fica "dentro" do fundo do elemento); a margin afasta o elemento dos vizinhos. Uma dica que todo dev usa logo no inicio do arquivo:
```css
* {
    box-sizing: border-box;
}
```
Com isso, o width que voce define ja inclui padding e borda, o que torna as contas de tamanho muito mais previsiveis.
Propriedades que voce vai usar o tempo todo:
```css
.card {
    color: #333; /* cor do texto */
    background-color: #fff; /* cor de fundo */
    /* especifica uma lista priorizada de um ou mais nomes de familias de fontes e/ou nomes de familias genericas para o elemento selecionado. font-family */
    font-family: Arial, sans-serif;  
    font-size: 16px; /* define o tamanho da fonte */
    width: 300px; /* define a largura da area de um conteudo */
    padding: 16px; /* espaco interno */
    margin: 0 auto; /* centraliza horizontalmente */
    border: 1px solid #ddd; /* desenha uma borda ao redor do elemento */
    border-radius: 8px; /* cantos arredondados*/
}
```
Unidades px e fixo; rem e relativo ao tamanho da fonte da pagina (otimo para acessibilidade); % e relativo ao pai; vw e vh sao relativos a tela.

Layout: Flexbox e Grid
E aqui que o CSS fica poderoso. O Flexbox organiza itens em uma linha ou coluna:
```css
.menu {
    /* Liga o Flexbox. Por padrao, os filhos ficam lado a lado, numa linha, da esquerda para a direita. Essa direcao e o eixo principal. O eixo perpendicular a ele (vertical, nesse caso) e o eixo cruzado. */
    display: flex; 
    /* Controla a distribuicao dos itens no eixo principal (horizontal). O space-between cola o primeiro item na borda esquerda, o ultimo na borda direita, e divide o espaco igualmente entre eles. flex-start(tudo a esquerda, que e o padrao), center (tudo no meio), flex-end (tudo a direita) e space-around(espaco tambem nas pontas) */
    justify-content: space-between; /* distribui no eixo principal */
    /* Controla o alinhamento no eixo cruzado (vertical). Se um item for mais alto que os outros (uma logo grande, por exemplo), os demais ficam centralizados verticalmente em relacao a ele, em vez de grudados no topo. E o jeito classico de centralizar coisas verticalmente no CSS */
    align-items: center;
    /* Define um espaco minimo de 12px entre os itens, sem precisar colocar margin em cada um. Com space-between, o gap funciona como um "piso": mesmo que a tela encolha, os itens nunca ficam a menos de 12px um do outro.*/
    gap: 12px; 
}
```

O grid organiza em linhas e colunas ao mesmo tempo:
```css
.galeria {
    display: grid;
    grid-template-columns: repeat(3, 1fr); /* 3 colunas iguais */
    gap: 16px;
}
```
Regra pratica: Flexbox para alinhar coisas em uma direcao (menus, barras, botoes lado a lado); Grid para o layout geral da pagina ou grades de cards.

Responsividade: 
Media queries mudam o estilo conforme o tamanho da tela:
```css
@media(max-width: 600px){
    .galeria {
        grid-template-columns: 1fr;
    }
}
```

1. Flexbox
eixo principal do flexbox: justify-content
eixo transversal do flexbox: align-items 

com flex-direction: column, os eixos trocam de lugar.
```css
.container {
    display: flex;
    flex-direction: row; /* row(padrao) ou column */
    justify-content: space-between; /* eixo principal */
    align-items: center; /* eixo transversal */
    gap: 16px;
    flex-wrap: wrap; /* permite quebrar linha */
}
```
os valores que voce vai mais usar:
* justify-content: flex-start, center, flex-end, space-between (sobra vai entre os itens), space-around, space-evenly.
* align-items: stretch (padrao, estica os itens), center, flex-start, flex-end.
* flex-direction: column: troca os eixos. ai justify-content passa a agir na vertical e align-items na horizontal. Essa troca e a maior fonte de confusao no comeco.

Nos filhos, existem tres propriedades importantes:
```css
.item {
    flex: 1; /* divide o espaco livre igualmente com os irmaos */
    flex: 0 0 200px; /* nao cresce, nao encolhe, base de 200px */
    margin-left: auto; /* empurra o item para o fim da linha */
    align-self: flex-end; /* esse item se alinha diferente dos outros */
}
```

2. Grid
Grid organiza em duas dimensoes ao mesmo tempo (linhas e colunas). Tambem liga no container.
```css
.grade {
    display: grid;
    grid-template-columns: 200px 1fr 1fr; /* 3 colunas */
    grid-template-rows: auto 1fr;
    gap: 24px;
}
```
A unidade fr significa "fracao do espaco livre". 1fr 2fr cria duas colunas em que a segunda e o dobro. duas funcoes que valem decorar:
```css
/* 3 colunas iguais, sem escrever 1fr tres vezes */
grid-template-columns: repeat(3, 1fr);

/* colunas que se ajustam sozinhas a largura da tela (sem media query)*/
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
```
No segundo exemplo, cada coluna tem no minimo 250px e, quando nao cabe mais uma, o grid joga para a linha de baixo.

Nos filhos, voce controla posicao e tamanho:
```css
.destaque {
    grid-column: 1 / -1; /* da primeira linha da grade ate a ultima: largura toda */
    grid-row: span 2; /* ocupa 2 linhas */
}
```
e a parte mais legal, grid-template-areas, em que voce desenha o layout com nomes:
```css
.app {
    display: grid;
    grid-template-columns: 240px 1fr;
    grid-template-areas:
        "sidebar topbar"
        "sidebar conteudo";
}

.sidebar {
    grid-area: sidebar;
}
```
Para mudar o layout no celular, basta redesenhar esse mapa dentro de uma media query.
Quando usar cada uma:

Menu, barra de botoes, centralizar algo -> flexbox
Alinhar icone + texto, itens de uma lista -> flexbox
Esqueleto da pagina (sidebar, topo, conteudo) -> grid 
Galeria de cards, paineis, dashboards -> grid 
Dentro de cada card do grid -> flexbox

Na pratica, os dois se combinam: o Grid monta o esqueleto, e o Flexbox alinha o conteudo dentro de cada pedaco.