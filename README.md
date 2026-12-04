# Site de Nélio Chiulele (Design e IT)

Site estático (HTML, CSS e JavaScript), pronto para publicar na Vercel. Não precisa de instalação nem de build.

## Estrutura

```
index.html        página com todas as secções
css/estilo.css    cores, letras e layout
js/conteudo.js    TODO o conteúdo editável: projetos, serviços, contactos
js/app.js         lógica (modo Design/IT, filtros, WhatsApp)
img/              fotos e imagens dos projetos
favicon.svg       ícone do separador
```

## Como atualizar

- Projetos, serviços, ferramentas e contactos: `js/conteudo.js`.
- Bio e frases do topo: `index.html`.
- Imagens: coloca em `img/` e escreve o caminho no projeto, ex: `imagens: ["img/nexa-1.jpg"]`.
- Quando estiver tudo certo, muda `rascunho: true` para `false` em `js/conteudo.js`.

## Publicar na Vercel

Framework: "Other". Sem comando de build. Pasta de saída: a raiz do projeto.
