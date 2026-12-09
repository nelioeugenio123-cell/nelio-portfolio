// =====================================================================
//  DO RASCUNHO AO SITE
//  Na primeira vez que uma secção aparece, mostra um esqueleto discreto
//  (contornos tracejados finos). Um só cursor, o do Nélio, passa pelos
//  blocos e cada bloco aparece com calma quando ele chega.
//  Só acontece uma vez por secção. Com "reduzir movimento" não acontece.
// =====================================================================
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const seccoes = [...document.querySelectorAll("[data-construir]")];
  if (!seccoes.length) return;

  const seta = `<svg width="16" height="18" viewBox="0 0 20 22" aria-hidden="true"><path d="M2 2l15 8-6.5 1.6L8 18z" fill="currentColor" stroke="#0B0E14" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));

  const construir = async (sec) => {
    const blocos = [...sec.querySelectorAll(sec.dataset.construir || "h2, .cabeca p, article, .card, .mais .btn")]
      .filter((b) => b.offsetWidth > 0);
    if (!blocos.length) return;
    sec.classList.add("a-construir");
    const camada = document.createElement("div");
    camada.className = "rascunho";
    camada.setAttribute("aria-hidden", "true");
    sec.appendChild(camada);
    const base = sec.getBoundingClientRect();

    // 1. esqueleto: uma caixa por bloco, com a medida
    const caixas = blocos.map((b, i) => {
      const r = b.getBoundingClientRect();
      const c = document.createElement("div");
      c.className = "rascunho-caixa";
      c.style.cssText = `left:${r.left - base.left}px;top:${r.top - base.top}px;width:${r.width}px;height:${r.height}px;transition-delay:${i * 40}ms`;
      camada.appendChild(c);
      return { c, r };
    });
    requestAnimationFrame(() => camada.classList.add("ver"));

    // 2. o cursor entra pela direita
    const cur = document.createElement("div");
    cur.className = "rascunho-cursor";
    cur.innerHTML = seta + "<b>Nélio</b>";
    cur.style.transform = `translate(${base.width + 30}px, ${base.height * 0.2}px)`;
    camada.appendChild(cur);
    await espera(300);

    // 3. passa por cada bloco; o bloco aparece quando ele chega
    for (let i = 0; i < blocos.length; i++) {
      const { c, r } = caixas[i];
      const x = r.left - base.left + Math.min(r.width * 0.6, r.width - 12), y = r.top - base.top + Math.min(r.height * 0.5, r.height - 8);
      cur.style.transform = `translate(${x}px, ${y}px)`;
      await espera(i === 0 ? 520 : 300);
      blocos[i].classList.add("pronto");
      c.classList.add("feita");
    }
    await espera(400);

    // 4. o cursor sai e o rascunho desaparece
    cur.style.transform = `translate(${base.width + 40}px, -40px)`;
    cur.classList.add("sai");
    camada.classList.add("fim");
    await espera(700);
    camada.remove();
    sec.classList.remove("a-construir", "por-construir");
    blocos.forEach((b) => b.classList.remove("pronto"));
  };

  const io = new IntersectionObserver((en) => {
    en.forEach((e) => {
      if (e.isIntersecting) { io.unobserve(e.target); construir(e.target); }
    });
  }, { threshold: 0.3 });
  seccoes.forEach((s) => {
    // se a secção já estiver no ecrã quando a página abre, não anima
    const r = s.getBoundingClientRect();
    if (r.top < innerHeight * 0.7 && r.bottom > 0) return;
    s.classList.add("por-construir");
    io.observe(s);
  });
})();
