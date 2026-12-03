Um Browser(navegador) e o programa que busca paginas na internet e as transforma no que voce ve na tela. Exemplos: Chrome, Firefox, Safari e Edge. Por baixo, ele e um cliente que conversa com servidores, recebe arquivos de texto (HTML, CSS, JS) e os renderiza como uma pagina interativa. 

O que acontece quando voce digita um endereco:
1. Voce digita a URL, por exemplo https://exemplo.com/sobre. O Browser separa as partes: protocolo(https), dominio (exemplo.com) e caminho (/sobre)
2. DNS: computadores se comunicam por enderecos IP, nao por nomes. O Browser pergunta a um servidor DNS qual e o IP de exemplo.com, e a resposta e algo como 93.184.216.34. Funciona como uma lista telefonica da internet.
3. Conexao: o browser abre uma conexao TCP com esse IP. Como e https, ele tambem faz o handshake TLS, que cria um canal criptografado. E isso que o cadeado na barra do endereco indica. 
4. Requisicao HTTP: o browser envia um pedido como GET /sobre, junto com cabecalhos (idioma, cookies, tipo de navegador etc...)
5. Resposta: o servidor devolve um codigo de status (200 OK, 404 Not Found, 500...) e o conteudo, normalmente um arquivo HTML.
6. Renderizacao, a parte mais complexa:
    * HTML -> DOM: o browser le o HTML e monta uma arvore de elementos chamada DOM (Document Object Model).
    * CSS -> CSSOM: ele baixa e interpreta o CSS, montando outra arvore so de estilos.
    * Render tree: combina as duas e decide o que aparece e com qual estilo.
    * Layout: calcula a posicao e o tamanho exatos de cada elemento.
    * Paint e composicao: desenha os pixeis na tela, em camadas.
7. JavaScript: o motor de js(V8 no Chrome, SpinderMonkey no Firefox) executa os scripts. Eles podem alterar o DOM, reagir a cliques e buscar mais dados sem recarregar a pagina (fetch). Cada mudanca pode disparar layout e paint de novo.

Ao longo do processo, a pagina costuma pedir outros recursos (imagens, fontes, mais scripts), e cada um gera novas requisicoes.

As pecas principais de um browser:
    * Interface: barra de endereco, abas, botoes de voltar e avancar.
    * Motor de renderizacao: transforma HTML e CSS em pixels. Exemplo: Blink(Chrome e Edge), Gecko(Firefox), WebKit(Safari)
    * Motor de JavaScript: executa o codigo.
    * Camada de rede: cuida de DNS, HTTP, cache e cookies.
    * Armazenamento: cookies, localStorage, indexedDB e cache.
    * Sandbox e seguranca: cada aba roda isolada, e regras como a same-origin policy impedem que um site leia dados de outro.

Por que isso importa para quem programa

Entender esse fluxo explica muita coisa no dia a dia de uma dev web:
    * por que um script pesado no <head> deixa a pagina lenta (ele bloqueia a renderizacao).
    * por que mexer no DOM em excesso prejudica a performance (provoca reflows).
    * o que sao erros de CORS.
    * como usar a aba Network e o Elements do DevTools(F12) para depurar.