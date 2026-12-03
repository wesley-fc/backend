# INTRODUCAO

## COMO A INTERNET FUNCIONA?

A internet e um sistema global de redes de computadores interconectadas.

1. Endereco (IP): Todo aparelho conectado tem um endereco numerico, tipo: 142.250.79.46 e assim que as maquinas se encontram, como um cep.

2. DNS, e a "agenda telefonica". voce digita google.com, mas computadores so entendem numeros. seu dispositivo pergunta a um servidor DNS qual e o IP daquele nome, e ele responde.

3. PACOTES, seus dados nao viajam inteiros. sao quebrados em pedacinhos numerados (pacotes), cada um com um endereco de origem e destino. eles podem ate seguir caminhos diferentes e sao remontados na chegada.

4. ROTEAMENTO. os pacotes saem pelo seu roteador, passam pelo provedor (ISP) e entram no backbone, a malha de fibras opticas (inclusive cabos submarinos) que liga paises. cada roteador no caminho olha o destino e passa o pacote adiante, como uma agencia de correios encaminhando cartas.

5. PROTOCOLOS, as regras da conversa. funcionam em camadas:
    5.1 IP: cuida do enderecamento e da entrega.
    5.2 TCP: garante que tudo chegue completo e na ordem certa, pedindo de novo o que se perde (o UDP abre mao disso em troca de velocidade, util em video e jogos).
    5.3 HTTP/HTTPS: e a linguagem da web, o navegador manda um get / pagina e o servidor responde com html, css, imagens. o "S" significa que tudo foi criptografado (TLS).

6. RESPOSTA, o servidor devolve os dados, tambem em pacotes, pelo mesmo tipo de caminho, e o navegador monta a pagina na sua tela.

uma distincao util: internet e a infraestrutura (cabos, roteadores, protocolos). a web e so um dos servicos que rodam em cima dela, assim como e-mail, jogos online e whatsapp.
