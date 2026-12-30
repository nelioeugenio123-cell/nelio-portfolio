# Site de Nélio Chiulele (Design e IT)

Site estático (HTML, CSS e JavaScript) publicado na Vercel. Não precisa de instalação nem de build: cada envio para o GitHub publica sozinho.

## Páginas

```
index.html       Início: topo com foto, marcas, mosaico, "O que faço", destaques e pêndulo
trabalhos.html   todos os projetos, com filtros e detalhe de cada um
servicos.html    serviços, partículas que mudam de forma e "Como trabalho"
sobre.html       apresentação, competências em órbita, formação e globo
contacto.html    contactos, conversa de WhatsApp e formulário
projeto/*.html   uma página por projeto (feitas por gerar.mjs, não se editam à mão)
```

## Pastas

```
css/estilo.css     cores, letras, layout, tema claro/escuro e versão de telemóvel
js/conteudo.js     TODO o conteúdo editável: projetos, serviços, competências, formação, contactos
js/app.js          modo Design/IT, cursor próprio (ponto + anel), interruptor do tema, topo em painel (hora de Maputo, marca que desliza; barra em baixo no telemóvel), filtros, detalhe dos projetos, WhatsApp
api/avaliacoes.js  avaliações: lista, publica e apaga (função da Vercel + Vercel Blob)
js/avaliacoes.js   secção "O que dizem" no Início e a janela para avaliar
admin.html         página privada para apagar avaliações (precisa da ADMIN_CHAVE)
js/arquivo.js      arquivo visual da página Trabalhos (artes a espalhar ao descer)
js/animacoes.js    habilidades em pingue-pongue, ferramentas a cair, cartões em leque, órbita, conversa de WhatsApp, botões magnéticos, números
js/mosaico.js      mosaico de Moçambique (carrossel contínuo)
js/construir.js    secções do Início que se constroem "do rascunho ao site"
js/pendulo.js      pêndulo com o N no fim do Início
js/natal.js        toque de Natal (1 dez a 6 jan): neve no Início, azulejos de Natal, ícone e título do separador, linha do ano novo, rajada de neve no N
js/3d.js           decide se o aparelho aguenta 3D e carrega globo.js / particulas.js
js/globo.js        globo de partículas (Sobre)
js/particulas.js   partículas que mudam de forma (Serviços); formas em js/formas.js
gerar.mjs          faz as páginas projeto/*.html e o sitemap.xml a partir do js/conteudo.js
robots.txt         diz ao Google onde está o sitemap.xml
img/               imagens (.jpg original + .webp leve); img/mini = miniaturas das capas
img/marcas/        logótipos da faixa de marcas
img/ferramentas/   logótipos das ferramentas de IA e código (Sobre)
video/             vídeos dos projetos de motion (.mp4 leve, 720p)
img/og.jpg         imagem que aparece ao partilhar o link
```

## Como atualizar

- Projetos, serviços, competências, formação e contactos: `js/conteudo.js`.
- **Depois de mexer nos projetos (ou no topo/rodapé de trabalhos.html), corre `npm run paginas`** e envia também os ficheiros que mudarem. Projeto novo precisa de um `slug` único.
- Para um projeto aparecer no Início, põe `destaque: true` nele.
- Imagens novas: põe o `.jpg` em `img/` e escreve o caminho no projeto (`"img/nome.jpg"`). Se houver `img/nome.webp` e `img/mini/nome.webp`, o site usa essas versões leves; se não, mostra o `.jpg`.
- Vídeos novos: põe o `.mp4` em `video/`, escreve `video: "video/nome.mp4"` no projeto e usa uma imagem do vídeo como 1.ª imagem (capa).
- Números do topo (anos, projetos, marcas): `index.html`, na lista `numeros`.
