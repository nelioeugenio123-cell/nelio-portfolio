/* ==========================================================================
   Toque de Natal (só no Início)
   - neve a cair no fundo do topo, com flocos de cristal e profundidade
   - a neve desvia-se do rato / do dedo e vai assentando no fundo do topo
   - "Boas Festas" junto ao "Disponível", neve no N do logótipo, voto no rodapé
   - botão com floco para ligar / desligar a neve (fica guardado)

   Liga-se sozinho de 1 de dezembro a 6 de janeiro (hora de Maputo) e volta
   no ano seguinte. Para desligar já: LIGADO = false. Para retirar de vez:
   apaga este ficheiro e a linha <script src="js/natal.js"> do index.html.
   ========================================================================== */
(function () {
  "use strict";
  const LIGADO = true;

  /* ---------- só na época ---------- */
  const agora = new Date(Date.now() + 2 * 3600e3); // hora de Maputo (UTC+2)
  const mes = agora.getUTCMonth(), dia = agora.getUTCDate();
  const epoca = mes === 11 || (mes === 0 && dia <= 6);
  if (!LIGADO || !epoca) return;

  const hero = document.querySelector(".hero");
  if (!hero) return;
  const html = document.documentElement;
  const ano = mes === 11 ? agora.getUTCFullYear() + 1 : agora.getUTCFullYear();

  /* ---------- estilos (tudo aqui, para sair de uma vez) ---------- */
  const css = `
.hero{position:relative;isolation:isolate}
.hero > .wrap{position:relative;z-index:1}
.natal-neve{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0;transition:opacity 1.2s ease}
.natal-neve.vis{opacity:1}
.natal-voto{display:inline-flex;align-items:center;gap:6px;margin-left:2px;padding-left:12px;border-left:1px solid var(--linha);font-weight:600;font-size:15px;color:var(--mute)}
.natal-voto svg{width:14px;height:14px;color:var(--acento)}
.natal-btn{position:absolute;z-index:2;right:max(5vw,16px);top:14px;width:38px;height:38px;display:grid;place-items:center;padding:0;border-radius:50%;
  border:1px solid var(--vidro-borda);background:var(--vidro);color:var(--ink);cursor:pointer;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  transition:color .25s,border-color .25s,transform .4s}
.natal-btn svg{width:18px;height:18px}
.natal-btn:hover{border-color:var(--acento);transform:rotate(60deg)}
.natal-btn[aria-pressed=false]{color:var(--mute)}
.natal-btn[aria-pressed=false] .corte{opacity:1}
.natal-btn .corte{opacity:0;transition:opacity .25s}
.natal-btn:focus-visible{outline:2px solid var(--acento);outline-offset:3px}
.marca .natal-gorro{transition:opacity .6s}
.natal-rodape{color:var(--mute)}
@media (max-width:959px){.natal-btn{top:10px;width:34px;height:34px}}
@media (max-width:520px){.natal-voto{display:none}}
`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const FLOCO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5"/><path d="m9.5 4 2.5 2 2.5-2M9.5 20l2.5-2 2.5 2M4.6 10.2l3.1-.4-1.2-2.9M19.4 13.8l-3.1.4 1.2 2.9M4.6 13.8l3.1.4-1.2 2.9M19.4 10.2l-3.1-.4 1.2-2.9"/></svg>';

  /* ---------- pequenos toques ---------- */
  // "Boas Festas" junto ao "Disponível para projetos"
  const quem = hero.querySelector(".quem");
  if (quem) {
    const v = document.createElement("span");
    v.className = "natal-voto";
    v.innerHTML = FLOCO + "Boas Festas";
    quem.appendChild(v);
  }
  // um pouco de neve no topo do N do logótipo
  document.querySelectorAll(".topo .marca svg").forEach((svg) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "path");
    g.setAttribute("class", "natal-gorro");
    g.setAttribute("d", "M2.3 8A18.6 18.6 0 0 1 33.7 8Q32 10.4 29.4 10.2Q27 9.9 25.6 8.2Q24.5 7.6 23.4 8.3Q20.8 10.6 18 10.2Q15.2 10 13.4 8.3Q12.3 7.6 11 8.3Q9 10.4 6.6 10.2Q3.8 10 2.3 8Z");
    g.setAttribute("fill", "#F4F7FF");
    svg.appendChild(g);
  });
  // voto no rodapé
  const base = document.querySelector(".rodape-base");
  if (base) {
    const r = document.createElement("span");
    r.className = "natal-rodape";
    r.textContent = "Boas Festas e um próspero " + ano;
    base.appendChild(r);
  }

  /* ---------- neve ---------- */
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const poupar = navigator.connection && navigator.connection.saveData;
  if (calmo || poupar) return; // quem pediu menos movimento fica só com os toques acima

  let ligada = true;
  try { ligada = localStorage.getItem("natal-neve") !== "nao"; } catch (e) {}

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "natal-btn";
  btn.innerHTML = FLOCO.replace("</svg>", '<path class="corte" d="M4 4l16 16" stroke-width="2"/></svg>');
  hero.appendChild(btn);

  const cv = document.createElement("canvas");
  cv.className = "natal-neve";
  cv.setAttribute("aria-hidden", "true");
  hero.insertBefore(cv, hero.firstChild);
  const ctx = cv.getContext("2d");

  const movel = matchMedia("(max-width: 700px), (pointer: coarse)").matches;
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  let W = 0, H = 0, flocos = [], monte = [], manto = [], COL = 8, rato = null, vento = 0, t0 = 0, raf = 0, visivel = true;

  // desenhos prontos (sprites): ponto suave e cristal de 6 braços
  function sprite(tam, fn) {
    const c = document.createElement("canvas");
    c.width = c.height = Math.ceil(tam * DPR);
    const g = c.getContext("2d");
    g.scale(DPR, DPR);
    fn(g, tam);
    return c;
  }
  const ponto = sprite(16, (g, s) => {
    const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(.45, "rgba(255,255,255,.75)");
    r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r; g.fillRect(0, 0, s, s);
  });
  const cristal = sprite(32, (g, s) => {
    g.translate(s / 2, s / 2);
    g.strokeStyle = "#fff"; g.lineWidth = 1.3; g.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -13);
      g.moveTo(0, -6); g.lineTo(-3.6, -9.4); g.moveTo(0, -6); g.lineTo(3.6, -9.4);
      g.moveTo(0, -10); g.lineTo(-2.2, -12.2); g.moveTo(0, -10); g.lineTo(2.2, -12.2);
      g.stroke(); g.rotate(Math.PI / 3);
    }
  });

  function novo(cimo) {
    const z = Math.random();                         // profundidade: 0 longe, 1 perto
    const ehCristal = z > .82 && Math.random() < .6;
    return {
      x: Math.random() * W,
      y: cimo ? -20 - Math.random() * 40 : Math.random() * H,
      z,
      r: ehCristal ? 7 + z * 7 : 1.2 + z * 3,          // raio
      vy: 12 + z * 34,                                // px por segundo
      fase: Math.random() * 6.28, amp: 6 + z * 18, freq: .3 + Math.random() * .5,
      a: ehCristal ? .55 + z * .3 : .25 + z * .55,
      rot: Math.random() * 6.28, vr: (Math.random() - .5) * .8,
      cristal: ehCristal, dx: 0
    };
  }

  function medir() {
    const r = hero.getBoundingClientRect();
    W = r.width; H = r.height;
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const alvo = Math.round(Math.min(movel ? 55 : 130, (W * H) / (movel ? 9000 : 8000)));
    while (flocos.length < alvo) flocos.push(novo(false));
    flocos.length = alvo;
    const n = Math.ceil(W / COL) + 1;
    if (monte.length !== n) {
      monte = Array.from({ length: n }, (_, i) => monte[i] || 0);
      // um manto fino de neve já assente, com ondas suaves
      const s1 = Math.random() * 6, s2 = Math.random() * 6;
      manto = Array.from({ length: n }, (_, i) => (movel ? 3 : 4) + 1.6 * Math.sin(i * .09 + s1) + 1.1 * Math.sin(i * .23 + s2));
    }
  }

  function cor() {
    // no tema claro a neve leva um tom azul acinzentado para se ver no fundo claro
    return html.dataset.tema === "claro" ? "claro" : "escuro";
  }

  function passo(t) {
    raf = 0;
    if (!ligada || !visivel || document.hidden) return;
    const dt = Math.min((t - (t0 || t)) / 1000, .05); t0 = t;
    vento = Math.sin(t / 7000) * 14 + Math.sin(t / 2300) * 5;
    const claro = cor() === "claro";
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";

    for (const f of flocos) {
      f.y += f.vy * dt;
      f.fase += f.freq * dt;
      let ex = 0;
      if (rato) {                                       // desvia-se suavemente do rato
        const dx = f.x - rato.x, dy = f.y - rato.y, d2 = dx * dx + dy * dy, R = 110;
        if (d2 < R * R) { const d = Math.sqrt(d2) || 1, k = (1 - d / R) * 120 * (.4 + f.z); f.dx += (dx / d) * k * dt; f.y += (dy / d) * k * dt * .4; }
      }
      f.dx *= .97;
      f.x += (vento * (.4 + f.z) + f.dx) * dt;
      ex = Math.sin(f.fase) * f.amp;
      const px = f.x + ex;
      if (f.rot !== undefined) f.rot += f.vr * dt;

      // chegou ao fundo: assenta (só os de perto) e volta a cair lá de cima
      const col = Math.max(0, Math.min(monte.length - 1, Math.round(px / COL)));
      if (f.y > H - manto[col] - monte[col] - 1) {
        if (f.z > .35 && monte[col] < (movel ? 6 : 10)) {
          const q = f.cristal ? 1.6 : .9 + f.r * .2;
          monte[col] += q * .5;
          if (col > 0) monte[col - 1] += q * .25;
          if (col < monte.length - 1) monte[col + 1] += q * .25;
        }
        Object.assign(f, novo(true));
        continue;
      }
      if (px < -30) f.x += W + 60; else if (px > W + 30) f.x -= W + 60;

      ctx.globalAlpha = f.a * (claro ? .85 : 1);
      if (f.cristal) {
        const s = f.r * 2;
        ctx.save(); ctx.translate(px, f.y); ctx.rotate(f.rot);
        ctx.drawImage(cristal, -s / 2, -s / 2, s, s); ctx.restore();
      } else {
        const s = f.r * 2.6;
        ctx.drawImage(ponto, px - s / 2, f.y - s / 2, s, s);
      }
    }

    // no tema claro, tinge os flocos de azul acinzentado
    if (claro) {
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = "#7F93C4";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
    }

    // neve assentada no fundo do topo: suaviza e derrete devagar
    for (let i = 1; i < monte.length - 1; i++) monte[i] = (monte[i - 1] + monte[i] * 6 + monte[i + 1]) / 8;
    for (let i = 0; i < monte.length; i++) monte[i] = Math.max(0, monte[i] - dt * .012);
    ctx.globalAlpha = claro ? 1 : .9;
    ctx.beginPath(); ctx.moveTo(0, H);
    for (let i = 0; i < monte.length; i++) ctx.lineTo(i * COL, H - manto[i] - monte[i]);
    ctx.lineTo(W, H); ctx.closePath();
    const gr = ctx.createLinearGradient(0, H - 18, 0, H);
    gr.addColorStop(0, claro ? "rgba(255,255,255,.95)" : "rgba(240,244,255,.85)");
    gr.addColorStop(1, claro ? "rgba(214,222,240,1)" : "rgba(200,212,240,.55)");
    ctx.fillStyle = gr;
    if (claro) { ctx.shadowColor = "rgba(60,80,140,.18)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = -1; }
    ctx.fill();
    ctx.shadowColor = "transparent"; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.globalAlpha = 1;

    raf = requestAnimationFrame(passo);
  }

  function arrancar() { if (!raf && ligada && visivel && !document.hidden) { t0 = 0; raf = requestAnimationFrame(passo); } }
  function parar() { if (raf) cancelAnimationFrame(raf); raf = 0; }

  function aplicar() {
    btn.setAttribute("aria-pressed", ligada ? "true" : "false");
    btn.setAttribute("aria-label", ligada ? "Desligar a neve" : "Ligar a neve");
    btn.title = ligada ? "Desligar a neve" : "Ligar a neve";
    cv.classList.toggle("vis", ligada);
    if (ligada) arrancar(); else { parar(); setTimeout(() => { if (!ligada) ctx.clearRect(0, 0, W, H); }, 1200); }
  }
  btn.addEventListener("click", () => {
    ligada = !ligada;
    try { localStorage.setItem("natal-neve", ligada ? "sim" : "nao"); } catch (e) {}
    aplicar();
  });

  // rato / dedo
  hero.addEventListener("pointermove", (e) => { const r = hero.getBoundingClientRect(); rato = { x: e.clientX - r.left, y: e.clientY - r.top }; }, { passive: true });
  hero.addEventListener("pointerleave", () => { rato = null; });

  // só anima quando o topo está à vista e o separador ativo
  new IntersectionObserver((es) => { visivel = es[0].isIntersecting; visivel ? arrancar() : parar(); }).observe(hero);
  document.addEventListener("visibilitychange", () => { document.hidden ? parar() : arrancar(); });
  let rz = 0;
  new ResizeObserver(() => { cancelAnimationFrame(rz); rz = requestAnimationFrame(medir); }).observe(hero);

  medir();
  // começa depois de a página carregar, para não atrasar a primeira imagem
  const comecar = () => setTimeout(aplicar, 300);
  if (document.readyState === "complete") comecar(); else addEventListener("load", comecar, { once: true });
})();
