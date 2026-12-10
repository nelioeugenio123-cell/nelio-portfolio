// =====================================================================
//  AVALIAÇÕES (função da Vercel)
//  GET    /api/avaliacoes          lista as avaliações (mais recentes primeiro) e a média
//  POST   /api/avaliacoes          publica uma avaliação nova (aparece logo)
//  DELETE /api/avaliacoes?id=...   apaga uma avaliação (só com a chave de admin)
//
//  Cada avaliação é um ficheiro JSON no Vercel Blob, em avaliacoes/.
//  Precisa de duas variáveis no projeto da Vercel:
//    BLOB_READ_WRITE_TOKEN  criada sozinha ao ligar o Blob ao projeto
//    ADMIN_CHAVE            a tua chave para apagar (página /admin)
//  Não se guarda o IP: só um código curto feito a partir dele, para travar
//  quem tenta publicar várias vezes seguidas.
// =====================================================================
import { put, list, del } from "@vercel/blob";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

const PASTA = "avaliacoes/";
const ESPERA_MIN = 10; // minutos entre duas avaliações do mesmo endereço
const PALAVRAS_PROIBIDAS = /\b(merda|caralho|puta|foda[- ]?se|cabr[aã]o|filho da puta|fdp)\b/i;

const limpar = (v, max) => String(v ?? "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
const codigoIP = (req) => {
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "?";
  return createHash("sha256").update("nelio:" + ip).digest("hex").slice(0, 10);
};

async function todas() {
  const blobs = [];
  let cursor;
  do {
    const r = await list({ prefix: PASTA, limit: 1000, cursor });
    blobs.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  const lidas = await Promise.all(blobs.map(async (b) => {
    try { const r = await fetch(b.url); return r.ok ? { ...(await r.json()), _url: b.url } : null; } catch { return null; }
  }));
  return { blobs, lista: lidas.filter(Boolean).sort((a, b) => (a.data < b.data ? 1 : -1)) };
}

const publica = ({ _url, ...a }) => a;

export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).json({ erro: "As avaliações ainda não estão ligadas ao armazenamento." });
  }
  try {
    if (req.method === "GET") {
      const { lista } = await todas();
      const media = lista.length ? lista.reduce((s, a) => s + a.estrelas, 0) / lista.length : 0;
      res.setHeader("Cache-Control", "public, s-maxage=15, stale-while-revalidate=60");
      return res.status(200).json({ total: lista.length, media: Math.round(media * 10) / 10, lista: lista.map(publica) });
    }

    if (req.method === "POST") {
      const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
      if (b.site) return res.status(200).json({ ok: true }); // armadilha para robôs: finge que correu bem
      if (Number(b.tempo) < 3000) return res.status(400).json({ erro: "Foi rápido demais. Tenta outra vez daqui a pouco." });

      const nome = limpar(b.nome, 60), empresa = limpar(b.empresa, 60), comentario = limpar(b.comentario, 600);
      const tipo = b.tipo === "cliente" ? "cliente" : "visitante";
      const estrelas = Math.round(Number(b.estrelas));
      if (nome.length < 2) return res.status(400).json({ erro: "Escreve o teu nome." });
      if (!(estrelas >= 1 && estrelas <= 5)) return res.status(400).json({ erro: "Escolhe de 1 a 5 estrelas." });
      if (comentario.length < 5) return res.status(400).json({ erro: "Escreve um comentário com pelo menos 5 letras." });
      if (/(https?:\/\/|www\.|\.com\b|\.co\.mz\b)/i.test(comentario + " " + empresa)) return res.status(400).json({ erro: "Os comentários não podem ter links." });
      if (PALAVRAS_PROIBIDAS.test(nome + " " + empresa + " " + comentario)) return res.status(400).json({ erro: "O comentário tem palavras que não podem ser publicadas." });

      const ip = codigoIP(req), agora = Date.now();
      const { blobs } = await todas();
      const recente = blobs.some((x) => {
        const m = /avaliacoes\/(\d+)-([0-9a-f]+)-/.exec(x.pathname);
        return m && m[2] === ip && agora - Number(m[1]) < ESPERA_MIN * 60000;
      });
      if (recente) return res.status(429).json({ erro: "Já deixaste uma avaliação há pouco. Obrigado!" });

      const id = agora.toString(36) + randomBytes(3).toString("hex");
      const aval = { id, nome, tipo, empresa, estrelas, comentario, data: new Date(agora).toISOString() };
      await put(`${PASTA}${agora}-${ip}-${id}.json`, JSON.stringify(aval), {
        access: "public", contentType: "application/json", addRandomSuffix: false
      });
      return res.status(201).json({ ok: true, avaliacao: aval });
    }

    if (req.method === "DELETE") {
      const chave = String(req.headers["x-chave"] || ""), certa = String(process.env.ADMIN_CHAVE || "");
      const ok = certa.length >= 12 && chave.length === certa.length && timingSafeEqual(Buffer.from(chave), Buffer.from(certa));
      if (!ok) return res.status(401).json({ erro: "Chave errada." });
      const id = String(req.query.id || "");
      const { lista } = await todas();
      const alvo = lista.find((a) => a.id === id);
      if (!alvo) return res.status(404).json({ erro: "Essa avaliação já não existe." });
      await del(alvo._url);
      return res.status(200).json({ ok: true });
    }

    res.setHeader("Allow", "GET, POST, DELETE");
    return res.status(405).json({ erro: "Método não suportado." });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ erro: "Algo correu mal. Tenta outra vez mais tarde." });
  }
}
