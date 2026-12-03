# backend

Meus estudos de desenvolvimento backend, seguindo o [roadmap de backend do roadmap.sh](https://roadmap.sh/backend). Aqui ficam minhas anotações, exemplos e projetos práticos.

## Conteúdo

### Introdução

- [Como a internet funciona](introducao/introducao.md)
- [Navegadores](introducao/browser.md)
- [Hospedagem](introducao/hoisting.md)

### HTML

- [Anotações](html/html.md)
- Projetos: [cadastro](html/projetos/cadastro/), [currículo](html/projetos/curriculo/) e [receita](html/projetos/receita/)

### CSS

- [Anotações](css/css.md)
- [Exemplo de estudo](css/index.html)
- Projetos: [galeria](css/projetos/galeria/), [painel](css/projetos/painel/) e [portfólio](css/projetos/portfolio/)

### JavaScript

- Fase 1: [variáveis](javascript/fase1/variaveis.js), [tipos primitivos](javascript/fase1/tipos_primitivos.js), [operadores](javascript/fase1/operadores.js), [controle de fluxo](javascript/fase1/controle_de_fluxo.js) e [loops](javascript/fase1/loops.js)
- Fase 2: [funções](javascript/fase2/funcoes.js), [parâmetros padrão, rest e retorno](javascript/fase2/parametros_padrao_rest_retorno.js) e [escopo](javascript/fase2/escopo.js)
- Projeto: [calculadora](javascript/projetos/calculadora/)

## Como executar

Clone o repositório:

```bash
git clone https://github.com/wesley-fc/backend.git
cd backend
```

- **Páginas HTML:** abra o arquivo `index.html` do projeto no navegador.
- **Exemplos em JavaScript:** com o [Node.js](https://nodejs.org) instalado, rode por exemplo `node javascript/fase1/loops.js`.

## Padrão de commits

[Conventional Commits](https://www.conventionalcommits.org/pt-br/) em português, no formato `tipo(assunto): descrição`:

- `docs`: anotações e documentação
- `feat`: código de estudo e projetos
