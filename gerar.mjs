// =====================================================================
//  Faz uma página para cada projeto (projeto/slug.html) e o sitemap.xml,
//  a partir do js/conteudo.js. Correr com:  npm run paginas
//  O cabeçalho, o topo e o rodapé vêm do trabalhos.html, para ficarem iguais.
// =====================================================================
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";

const SITE = "https://nelio-portfolio.vercel.app/";
const janela = {};
new Function("window", readFileSync("js/conteudo.js", "utf8"))(janela);
const { projetos, categorias } = janela.CONTEUDO;
const cats = Object.fromEntries(categorias.map((c) => [c.id, c.nome]));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const local = (u) => (/^https?:/.test(u) ? u : "../" + u);

const slugs = projetos.map((p) => p.slug);
slugs.forEach((s, i) => {
  if (!/^[a-z0-9-]+$/.test(s || "") || slugs.indexOf(s) !== i) throw new Error(`"${projetos[i].titulo}": o slug falta, repete-se ou tem caracteres inválidos`);
});

// largura e altura de um .jpg, para a página não saltar enquanto as imagens carregam
const medidas = (f) => {
  const b = readFileSync(f);
  for (let i = 2; i < b.length;) {
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error("Não consegui ler as medidas de " + f);
};
const leve = (f) => { const w = f.replace(/\.jpe?g$/i, ".webp"); return existsSync(w) ? w : f; };

const base = readFileSync("trabalhos.html", "utf8");
const [antes, resto] = base.split("<main>"), depois = resto.split("</main>")[1];
if (!depois) throw new Error("Não encontrei <main> no trabalhos.html");
// nas páginas dos projetos, tudo fica uma pasta acima
const subir = (h) => h.replace(/\b(href|src)="(?!https?:|\/|#|data:|mailto:|\.\.\/)/g, '$1="../');
const fim = subir(depois).replace(/<script src="\.\.\/js\/arquivo\.js"><\/script>\n/, "");

const pagina = (p, i) => {
  const url = `${SITE}projeto/${p.slug}`, im = p.imagens, titulo = `${p.titulo} | Nélio Chiulele`;
  const [cw, ch] = medidas(im[0]);
  const cabeca = subir(antes)
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(titulo)}</title>`)
    .replace(/(<meta (?:name|property)="(?:og:)?description" content=")[^"]*/g, (_, a) => a + esc(p.resumo))
    .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + esc(titulo))
    .replace(/(property="og:type" content=")[^"]*/, "$1article")
    .replace(/(property="og:url" content=")[^"]*/, "$1" + url)
    .replace(/(rel="canonical" href=")[^"]*/, "$1" + url)
    .replace(/((?:og|twitter):image" content=")[^"]*/g, "$1" + SITE + im[0])
    .replace(/(og:image:width" content=")[^"]*/, (_, a) => a + cw)
    .replace(/(og:image:height" content=")[^"]*/, (_, a) => a + ch)
    .replace(/(og:image:alt" content=")[^"]*/, (_, a) => a + esc(p.titulo))
    .replace('class="pag-trabalhos"', 'class="pag-projeto"')
    .replace("</head>", () => `<script type="application/ld+json">${JSON.stringify({
      "@context": "https://schema.org", "@type": "CreativeWork", name: p.titulo, description: p.resumo, url,
      image: im.map((s) => SITE + s), dateCreated: p.ano, genre: cats[p.categoria], inLanguage: "pt",
      creator: { "@type": "Person", "@id": SITE + "#nelio", name: "Nélio Chiulele", url: SITE }
    }).replace(/</g, "\\u003c")}</script>\n</head>`);
  const bloco = (t, x) => (x ? `<h2>${t}</h2><p>${esc(x)}</p>` : "");
  const varias = !p.video && im.length > 1;
  const media = p.video
    ? `<video class="det-video" src="../${esc(p.video)}" poster="../${esc(leve(im[0]))}" controls playsinline preload="metadata"></video>`
    : im.map((s, k) => {
        const [w, h] = medidas(s);
        return `<img src="../${esc(leve(s))}" width="${w}" height="${h}" alt="${esc(p.titulo)}, imagem ${k + 1}"${k ? ' loading="lazy"' : ""} decoding="async">`;
      }).join("\n        ");
  const n = projetos.length, ant = projetos[(i + n - 1) % n], seg = projetos[(i + 1) % n];
  return `${cabeca.replace("<html", "<!-- Feita por gerar.mjs a partir do js/conteudo.js: não editar à mão -->\n<html")}<main>
<article class="band">
  <div class="wrap">
    <header class="proj-topo">
      <a class="proj-voltar" href="../trabalhos.html">Todos os trabalhos</a>
      <h1>${esc(p.titulo)}</h1>
      <p>${esc([cats[p.categoria], p.cliente, p.ano].filter(Boolean).join(", "))}</p>
    </header>
    <div class="proj-corpo">
      <div class="proj-texto">
        <div class="det-historia">${p.desafio
          ? bloco("O desafio", p.desafio) + bloco("O que fiz", p.solucao) + bloco("Porque fiz assim", p.porque) + bloco("O resultado", p.resultado)
          : `<p>${esc(p.resumo)}</p>`}</div>
        <div class="det-links">${(p.links || []).map((l) => `<a class="btn cheio" href="${esc(local(l.url))}" target="_blank" rel="noopener">${esc(l.t)}</a>`).join("")}<a class="btn js-whats" href="../contacto.html">Quero algo assim</a></div>
      </div>
      <div class="det-media${varias ? " varias" + (im.length % 2 ? " impar" : "") : ""}">
        ${media}
      </div>
    </div>
    <nav class="proj-outros" aria-label="Outros projetos">
      <a href="${ant.slug}.html"><span>Anterior</span>${esc(ant.titulo)}</a>
      <a href="${seg.slug}.html"><span>Seguinte</span>${esc(seg.titulo)}</a>
    </nav>
  </div>
</article>
</main>${fim}`;
};

rmSync("projeto", { recursive: true, force: true });
mkdirSync("projeto");
projetos.forEach((p, i) => writeFileSync(`projeto/${p.slug}.html`, pagina(p, i)));

const urls = ["", "trabalhos", "servicos", "sobre", "contacto", ...slugs.map((s) => "projeto/" + s)];
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`);
console.log(`${projetos.length} páginas de projeto e sitemap.xml com ${urls.length} endereços.`);
