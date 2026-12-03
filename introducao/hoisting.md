# HOISTING 

## COMO HOISTING FUNCIONA? 

Hoisting (ou hospedagem) e o servico de manter seu site ou aplicacao rodando num computador que fica ligado 24 horas por dia, conectado a internet, para que qualquer pessoa consiga acessar. Esse computador e chamado de servidor.

Quando voce roda um projeto no seu PC (localhost:3000, por exemplo), so voce enxerga. Hospedar e colocar esse projeto num servidor publico.

Como funciona, passo a passo:

1. Voce envia seu codigo/arquivos para o servidor da empresa de hoisting (via Git, upload, CLI etc...).
2. O servidor executa ou serve esses arquivos. Se for um site estatico (HTML, CSS, JS), ele so entrega os arquivos. Se tiver backend (Node, Python, PHP), ele mantem o programa rodando.
3. O servidor tem um endereco IP, algo como 203.0.113.10
4. O dominio aponta para esse IP. O DNS funciona como uma "lista telefonica" da internet e traduz meusite.com para o IP do servidor.
5. O usuario digita o endereco no navegador, o DNS resolve o IP, o navegador faz uma requisicao HTTP(S) ao servidor, e o servidor responde com a pagina.

Navegador -> DNS (meusite.com = 203.0.113.10) -> Servidor -> Resposta (HTML/JSON)

Principais tipos de hoisting:

- Hospedagem estatica: so arquivos prontos, sem backend. E barata ou gratuita e muito rapida. Exemplos: GitHub Pages, Netlify, Vercel.
- Compartilhada: varios sites dividem o mesmo servidor. E barata, mas tem pouco controle. E comum para WordPress e PHP.
- VPS (servidor virtual privado): uma "fatia" de um servidor so sua, com acesso root. Voce instala e configura tudo. Exemplos: DigitalOcean, Hetzner, Contabo.
- PaaS (plataforma como servico): voce so manda o codigo e a plataforma cuida do servidor, das atualizacoes e do deploy. Exemplos: Render, Railway, Fly.io.
- Serveless/Cloud: seu codigo roda sob demanda e voce paga pelo uso. Exemplos: AWS Lambda, Vercel Functions, Cloudflare Workers.
- Dedicado: uma maquina fisica inteira so para voce. E caro e usado por empresas grandes. 

Conceitos que aparecem junto:
    - Dominio: o nome do site, comprado a parte (no Brasil, o .com.br e registrado no Registro.br)
    - SSL/HTTPS: o certificado que criptografa a conexao. 
    Hoje a maioria dos hosts oferece de graca, via Lets Encrypt.
    - Deploy: o ato de publicar uma nova versao do servidor.
    - Banco de dados: muitas vezes fica hospedado separado da aplicacao (SupaBase, Neon, MongoDB Atlas).