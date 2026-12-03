HTML e a estrutura da pagina: diz o que cada coisa e (titulo, paragrafo, botao, lista). O CSS cuida da aparencia e o JavaScript do comportamento.

1. Tags e Elementos.
Quase tudo em HTML e uma tag que abre e fecha:
```html
<p>Isso e um paragrafo</p>
```
<p> abre, </p> fecha, e o conteudo fica no meio. O conjunto inteiro e um elemento. 

Algumas tags nao tem conteudo, entao nao fecham:
```html
<img src="foto.png" alt="minha foto">
<br>
<input type="text">
```

2. Atributos
Atributos sao informacoes extras dentro da tag de abertura, no formato nome="valor":
```html
<a href="https://github.com" target="_blank">Meu Github</a>
<img src="avatar.png" alt="Avatar do jogador">
```
Dois atributos importantes que servem para qualquer tag:
* id: identificador unico dentro de uma pagina.
* class: rotulo que varios elementos podem compartilhar.
Voce vai usar muito esses dois no CSS e no JavaScript.

3. Estrutura basica de uma pagina:
```html
<!DOCTYPE html>
<html lang="pt-BR">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Minhas Quests</title>
        <link rel="stylesheet" href="style.css">
    </head>
    <body>
        <!-- Tudo que aparece na tela fica aqui. -->
    </body>
</html>
```
* <head>: informacoes sobre a pagina (titulo da aba, CSS, codificacao). Nada disso aparece na tela.
* <body>: o conteudo visivel.
* <!-- -->: comentario, ignorado pelo navegador.

4. Elementos de texto
```html
<h1>Titulo principal</h1>
<h2>Subtitulo</h2>
<p>Paragrafo com <strong>destaque forte</strong> e <em>enfase</em>.</p>
```
Use <h1> e <h6> pela hierarquia do conteudo, nao pelo tamanho da fonte (o tamanho ajusto no CSS), o normal e ter um <h1> por pagina.

5. Listas
```html
<ul> <!-- lista sem ordem (bolinhas) -->
    <li>Beber agua</li>
    <li>Ler 10 paginas</li>
</ul>

<ol> <!-- lista numerada -->
    <li>Acordar</li>
    <li>Treinar</li>
</ol>
```

6. Links e Imagens 
```html
<a href="perfil.html" target="_blank">Ver perfil</a>
<img src="medalha.png" alt="Medalha de 7 dias de streak">
```
O alt descreve a imagem para leitores de tela e aparece se a imagem nao carregar. Sempre preencha.

7. Formularios.
E a parte mais importante para quem vai fazer backend, porque e assim que o usuario envia dados para o servidor.
```html
<form action="/quests" method="POST">
    <label for="titulo">Nome da quest</label>
    <input type="text" id="titulo" name="titulo" required>

    <label for="xp">XP</label>
    <input type="number" id="xp" name="xp" min="1">

    <select name="dificuldade">
        <option value="facil">Facil</option>
        <option value="dificuldade">Dificil</option>
    </select>

    <button type="submit">Criar quest</button>
</form>
```
* action: para onde os dados vao.
* method: como vao (GET ou POST; voce ja viu isso estudando HTTP)
* name: o nome com que cada campo chega no servidor.
* <label for="..."> ligado ao id do input: melhora a acessibilidade e deixa clicar no texto para focar o campo.

8. HTML semantico
em vez de usar <div> para tudo, use tags que dizem o significado de cada parte.
```html
<header>Logo e Menu</header>
<nav>Links de navegacao</nav>
<main>
    <section>
        <h2>Quests de hoje</h2>
        <article>Uma quest</article>
    </section>
</main>
<footer>Rodape</footer>
```
<div> (bloco) e <span> (trecho dentro de uma linha) sao genericos. Use quando nenhuma tag semantica servir.

9. Bloco vs Inline
* Bloco(div, p, h1, section, ul, ol): ocupa a linha inteira e comeca em nova linha.
* Inline(span, a, strong, img): fica no meio do texto, so ocupa o espaco do proprio conteudo.
Esse conceito vai ser essencial no CSS.

10. Tabelas
Use tabelas para dados tabulares, nunca para montar layout.
```html
<table>
    <caption>Ranking Semanal</caption>
    <thead>
        <tr>
            <th>Jogador</th>
            <th>Nivel</th>
            <th>XP</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Ana</td>
            <td>12</td>
            <td>3400</td>
        </tr>
    </tbody>
</table>
```
* <tr>: linha
* <th>: celula de cabecalho
* <td>: celula de dado
* colspan="2" / rowspan="2": mesclam celulas.

11. Formularios a fundo
Existem varios tipos de input alem de text:
```html
<input type="email" name="email" placeholder="voce@email.com">
<input type="password" name="senha" minlegth="8">
<input type="date" name="prazo">
<label for="diaria">Quest diaria</label>
<input type="checkbox" name="diaria" id="diaria">

<!-- radio: mesmo name = so um pode ser marcado -->
<input type="radio" name="tipo" value="saude" id="saude">
<label for="saude">Saude</label>
<input type="radio" name="tipo" value="estudo" id="estudo">
<label for="estudo">Estudo</label>

<textarea name="descricao" rows="4"></textarea>
```
O proprio navegador valida sozinho alguns campos, sem JavaScript:
* required: campo obrigatorio
* min, max, minlength, maxlength
* pattern="[0-9]{5}": aceita so o que bate com a expressao regular
* type="email": confere se tem formato de email

Atencao: validacao no HTML serve para melhorar a experiencia do usuario, nao da seguranca. Qualquer um pode burla-la, entao o backend sempre precisa validar de novo. Isso cai em entrevista.

Para agrupar campos relacionados:
```html
<fieldset>
    <legend>Recompensa</legend>
    <!-- Inputs aqui -->
</fieldset>
```

12. Midia
```html
<video src="intro.mp4" controls width="400"></video>
<audio src="levelup.mp3" controls></audio>

<figure>
    <img src="grafico.png" alt="XP ganho por semana">
    <figcaption>Evolucao do XP em outubro</figcaption>
</figure>

<iframe src="https://www.youtube.com/embed/ID" title="Video"></iframe>
```
<iframe> coloca uma pagina dentro da outra (videos do youtube, mapas, etc...)

13. Atributos data-*
Servem para guardar informacoes proprias no elemento, que depois o JavaScript le:
```html
<li data-quest-id="42" data-xp="50">Correr 2 km</li>
```
No JS: elemento.dataset.xp devolve "50". Vai ser muito util no seu app.

14. Metas tags e SEO
no <head>:
```html
<meta name="description" content="App para transformar habitos em quests">
<meta property="og:title" content="Minhas quests">
<meta property="og:image" content="preview.png">
<link rel="icon" href="favicon.ico">
```
* description: o texto que o Google mostra no resultado da busca.
* og:* (Open Graph): a previa que aparece quando alguem compartilha o link no WhatsApp ou Linkedin
* icon: o icone da aba

15. Acessibilidade
Isso diferencia muito um junior caprichoso:
* Use tags semanticas (<button> para botoes, nao uma div clicavel)
* Todo <input> precisa de uma <label>
* Todo <img> precisa de alt (use alt="" se imagem for so decorativa)
* Mantenha a ordem dos titulos (h1 -> h2 -> h3, sem pular niveis)
* Teste navegar pela sua pagina so com o teclado, usando Tab e Enter. Se nao der para usar, algo esta errado.
* arial-label serve para dar nome a algo que nao tem texto visivel:
```html
<button arial-label="Fechar">X</button>
```

16. Entidades HTML
Alguns caracteres tem significado especial e precisam ser escritos de outro jeito:

Caractere               Escreva
<                       &lt;
>                       &gt;
&                       &amp;
espaco que nao quebra   &nbsp;
©                       &copy;

17. Regras de aninhamento
* Feche as tags na ordem inversa em que abriu: <p><strong>ok</strong></p>, nunca <p><strong>errado</p></strong>
* Nao coloque bloco dentro de <p> (uma <div> dentro de <p> quebra a pagina)
* Nao coloque um <a> dentro de outro <a>, nem um <button> dentro de um <a>

18. Ferramentas
* DevTools (F12 navegador): na aba "Elements" voce ve e edita o HTML de qualquer site. Inspecionar sites que gosto e uma otima forma de aprender.
* Validador W3C (validator.w3.org): colar o HTML e ele aponta os erros.
* No Vs Code, digite ! e aperte Tab num arquivo .html para gerar a estrutura basica. Instale tambem a extensao Live Server para ver as mudancas em tempo real.