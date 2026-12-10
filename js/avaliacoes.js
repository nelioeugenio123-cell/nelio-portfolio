// =====================================================================
//  AVALIAÇÕES (Início)
//  Mostra a média e as avaliações que vêm de /api/avaliacoes e abre a
//  janela para deixar uma nova. A avaliação nova aparece logo no topo.
// =====================================================================
{
  const $ = (s) => document.querySelector(s);
  const lista = $("#aval-lista"), resumo = $("#aval-resumo"), mais = $("#aval-mais");
  if (lista) {
    const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const ESTRELA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
    const estrelas = (n) => `<span class="estrelas" role="img" aria-label="${n} de 5 estrelas">${[1, 2, 3, 4, 5].map((k) => `<i class="${k <= Math.round(n) ? "cheia" : ""}">${ESTRELA}</i>`).join("")}</span>`;
    const iniciais = (nome) => nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
    const cor = (nome) => { let h = 0; for (const c of nome) h = (h * 31 + c.charCodeAt(0)) % 360; return `hsl(${h} 62% 52%)`; };
    const quando = (iso) => new Date(iso).toLocaleDateString("pt-PT", { day: "numeric", month: "short", year: "numeric" });
    const cartao = (a) => `<li class="aval">
        <div class="aval-quem"><span class="aval-ini" style="--cor:${cor(a.nome)}" aria-hidden="true">${esc(iniciais(a.nome))}</span>
          <div><b>${esc(a.nome)}</b><span>${a.tipo === "cliente" ? '<em class="selo-cliente">Cliente</em>' : "Visitante"}${a.empresa ? " · " + esc(a.empresa) : ""}</span></div></div>
        ${estrelas(a.estrelas)}
        <p>${esc(a.comentario)}</p>
        <time datetime="${esc(a.data)}">${quando(a.data)}</time>
      </li>`;

    let todas = [], mostradas = 6;
    const desenhar = () => {
      const n = todas.length;
      if (!n) {
        resumo.innerHTML = "";
        lista.innerHTML = `<li class="aval-vazio">Ainda não há avaliações. Sê o primeiro a contar como foi.</li>`;
      } else {
        const media = todas.reduce((s, a) => s + a.estrelas, 0) / n;
        resumo.innerHTML = `<b>${media.toFixed(1).replace(".", ",")}</b>${estrelas(media)}<span>${n} ${n === 1 ? "avaliação" : "avaliações"}</span>`;
        lista.innerHTML = todas.slice(0, mostradas).map(cartao).join("");
      }
      mais.hidden = n <= mostradas;
    };
    mais.addEventListener("click", () => { mostradas += 6; desenhar(); });

    fetch("/api/avaliacoes", { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => { todas = d.lista || []; desenhar(); })
      .catch((st) => {
        lista.innerHTML = `<li class="aval-vazio">${st === 503 ? "As avaliações abrem em breve." : "As avaliações aparecem aqui no site publicado."}</li>`;
      });

    /* ---------- janela para avaliar ---------- */
    const dlg = $("#aval-dlg"), form = $("#aval-form"), erro = $("#aval-erro"), enviar = $("#aval-enviar");
    let aberta = 0;
    $("#aval-abrir").addEventListener("click", () => { erro.textContent = ""; aberta = Date.now(); dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", ""); });
    $("#aval-fechar").addEventListener("click", () => dlg.close());
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    form.comentario.addEventListener("input", () => { $("#aval-conta").textContent = `${form.comentario.value.length} / 600`; });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      if (!d.estrelas) return (erro.textContent = "Escolhe de 1 a 5 estrelas.");
      if ((d.nome || "").trim().length < 2) return (erro.textContent = "Escreve o teu nome."), form.nome.focus();
      if ((d.comentario || "").trim().length < 5) return (erro.textContent = "Escreve um comentário com pelo menos 5 letras."), form.comentario.focus();
      erro.textContent = ""; enviar.disabled = true; enviar.textContent = "A publicar…";
      try {
        const r = await fetch("/api/avaliacoes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, tempo: Date.now() - aberta }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.erro || "Não foi possível publicar. Tenta outra vez.");
        if (j.avaliacao) { todas.unshift(j.avaliacao); mostradas = Math.max(mostradas, 6); desenhar(); }
        form.reset(); $("#aval-conta").textContent = "0 / 600";
        dlg.close();
        resumo.insertAdjacentHTML("beforeend", '<span class="aval-obrigado">Obrigado! A tua avaliação já está publicada.</span>');
        document.getElementById("avaliacoes").scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (x) {
        erro.textContent = x.message === "Failed to fetch" ? "Sem ligação. Verifica a internet e tenta outra vez." : x.message;
      } finally { enviar.disabled = false; enviar.textContent = "Publicar avaliação"; }
    });
  }
}
