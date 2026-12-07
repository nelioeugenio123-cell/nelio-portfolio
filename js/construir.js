// =====================================================================
//  DO RASCUNHO AO SITE
//  Na primeira vez que uma secção aparece, mostra o esqueleto (caixas com
//  as medidas em píxeis, como no Figma). Três cursores — Design, UX e IT —
//  passam pelos blocos e cada bloco "fica pronto" quando um cursor chega.
//  Só acontece uma vez por secção. Com "reduzir movimento" não acontece.
// =====================================================================
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const seccoes = [...document.querySelectorAll("[data-construir]")];
  if (!seccoes.length) return;

  const CURSORES = [
    { nome: "Design", cor: "#8FA0FF" },
    { nome: "UX", cor: "#F2B33D" },
    { nome: "IT", cor: "#3CC8B4" }
  ];
  const seta = (cor) => `<svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M2 2l15 8-6.5 1.6L8 18z" fill="${cor}" stroke="#0B0E14" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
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
      c.style.cssText = `left:${r.left - base.left}px;top:${r.top - base.top}px;width:${r.width}px;height:${r.height}px;transition-delay:${i * 45}ms`;
      c.innerHTML = `<span>${Math.round(r.width)} × ${Math.round(r.height)}</span>`;
      camada.appendChild(c);
      return { c, r };
    });
    requestAnimationFrame(() => camada.classList.add("ver"));

    // 2. cursores entram pela direita
    const cursores = CURSORES.map((k, i) => {
      const el = document.createElement("div");
      el.className = "rascunho-cursor";
      el.innerHTML = seta(k.cor) + `<b style="background:${k.cor}">${k.nome}</b>`;
      el.style.transform = `translate(${base.width + 40}px, ${base.height * (0.25 + i * 0.25)}px)`;
      camada.appendChild(el);
      return el;
    });
    await espera(420);

    // 3. cada cursor vai a um bloco; o bloco fica pronto quando ele chega
    for (let i = 0; i < blocos.length; i++) {
      const cur = cursores[i % cursores.length], { c, r } = caixas[i];
      const x = r.left - base.left + Math.min(r.width * 0.7, r.width - 12), y = r.top - base.top + Math.min(r.height * 0.6, r.height - 8);
      cur.style.transform = `translate(${x}px, ${y}px)`;
      await espera(i < cursores.length ? 380 : 170);
      blocos[i].classList.add("pronto");
      c.classList.add("feita");
    }
    await espera(450);

    // 4. cursores saem e o rascunho desaparece
    cursores.forEach((cur, i) => { cur.style.transform = `translate(${base.width + 60}px, ${-60 - i * 20}px)`; });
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
