/* ==========================================================================
   Toque de Natal
   Em todas as páginas:
   - neve no N do logótipo e no ícone do separador; "Boas Festas" no
     separador quando o visitante vai a outro separador; voto no rodapé
   - linha para o ano novo no bloco "Tens um projeto?"
   No Início:
   - neve a cair no fundo do topo, com flocos de cristal e profundidade
   - a neve desvia-se do rato / do dedo e vai assentando no fundo do topo
   - "Boas Festas" junto ao "Disponível", botão com floco para ligar /
     desligar a neve (fica guardado)
   - azulejos de Natal no mosaico (estrela, floco em píxeis, presente em
     circuito, árvore de triângulos)
   - surpresa: um clique no N do topo solta uma rajada de neve

   Liga-se sozinho de 1 de dezembro a 6 de janeiro (hora de Maputo) e volta
   no ano seguinte. Para desligar já: LIGADO = false. Para retirar de vez:
   apaga este ficheiro e as linhas <script src="js/natal.js"> das páginas.
   ========================================================================== */
(function () {
  "use strict";
  const LIGADO = true;

  /* ---------- só na época ---------- */
  const agora = new Date(Date.now() + 2 * 3600e3); // hora de Maputo (UTC+2)
  const mes = agora.getUTCMonth(), dia = agora.getUTCDate();
  const epoca = mes === 11 || (mes === 0 && dia <= 6);
  if (!LIGADO || !epoca) return;

  const hero = document.querySelector(".pag-index .hero");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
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
.chamada .natal-2027{position:relative;z-index:2;display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;
  border:1px solid var(--vidro-borda);background:var(--vidro);font-weight:600;font-size:16px;color:var(--ink);text-wrap:balance}
.chamada .natal-2027 svg{flex:none;width:15px;height:15px;color:var(--acento)}
.natal-rajada{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9999}
@media (max-width:959px){.natal-btn{top:10px;width:34px;height:34px}}
@media (max-width:520px){.natal-voto{display:none}}
`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const FLOCO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5"/><path d="m9.5 4 2.5 2 2.5-2M9.5 20l2.5-2 2.5 2M4.6 10.2l3.1-.4-1.2-2.9M19.4 13.8l-3.1.4 1.2 2.9M4.6 13.8l3.1.4-1.2 2.9M19.4 10.2l-3.1-.4 1.2-2.9"/></svg>';

  /* ---------- em todas as páginas ---------- */
  const GORRO = "M2.3 8A18.6 18.6 0 0 1 33.7 8Q32 10.4 29.4 10.2Q27 9.9 25.6 8.2Q24.5 7.6 23.4 8.3Q20.8 10.6 18 10.2Q15.2 10 13.4 8.3Q12.3 7.6 11 8.3Q9 10.4 6.6 10.2Q3.8 10 2.3 8Z";
  // um pouco de neve no topo do N do logótipo
  document.querySelectorAll(".topo .marca svg").forEach((svg) => {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "path");
    g.setAttribute("class", "natal-gorro");
    g.setAttribute("d", GORRO);
    g.setAttribute("fill", "#F4F7FF");
    svg.appendChild(g);
  });
  // a mesma neve no ícone do separador
  const icone = document.querySelector('link[rel="icon"]');
  if (icone) {
    const svgIcone = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><circle cx="18" cy="18" r="18" fill="#6E8BFF"/><path d="M11.5 25V11l13 14V11" fill="none" stroke="#0B0E14" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><path d="' + GORRO + '" fill="#F4F7FF"/></svg>';
    icone.href = "data:image/svg+xml," + encodeURIComponent(svgIcone);
  }
  // quando o visitante vai a outro separador, o título deseja Boas Festas
  const titulo = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? "❄ Boas Festas! Volta quando quiseres" : titulo;
  });
  // voto no rodapé
  const base = document.querySelector(".rodape-base");
  if (base) {
    const r = document.createElement("span");
    r.className = "natal-rodape";
    r.textContent = "Boas Festas e um próspero " + ano;
    base.appendChild(r);
  }
  // linha para o ano novo no bloco "Tens um projeto?"
  const chamada = document.querySelector(".chamada .wrap > p");
  if (chamada) {
    const l = document.createElement("div");
    l.className = "natal-2027";
    l.innerHTML = FLOCO + "<span>Começa " + ano + " com a tua marca, as tuas artes e o teu site prontos.</span>";
    chamada.insertAdjacentElement("afterend", l);
  }

  /* ---------- só no Início ---------- */
  if (!hero) return;

  // "Boas Festas" junto ao "Disponível para projetos"
  const quem = hero.querySelector(".quem");
  if (quem) {
    const v = document.createElement("span");
    v.className = "natal-voto";
    v.innerHTML = FLOCO + "Boas Festas";
    quem.appendChild(v);
  }

  // azulejos de Natal no mosaico, no mesmo traço dos outros (viewBox 0 0 100 100)
  window.MOSAICO_EXTRA = {
    prob: 0.15,
    motivos: {
      // estrela de oito pontas, como as da capulana
      estrela: (f, b, a) => {
        const pts = Array.from({ length: 16 }, (_, i) => {
          const ang = (i / 16) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? 19 : 41;
          return (50 + Math.cos(ang) * rr).toFixed(1) + "," + (50 + Math.sin(ang) * rr).toFixed(1);
        }).join(" ");
        return `<polygon points="${pts}" fill="${f}"/><circle cx="50" cy="50" r="11" fill="${b}"/><circle cx="50" cy="50" r="5" fill="${a}"/>` +
          [[11, 11], [89, 11], [11, 89], [89, 89]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${f}"/>`).join("");
      },
      // floco de neve feito de píxeis
      flocoPixel: (f, b, a) => {
        let s = "";
        for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) {
          const ax = Math.abs(x), ay = Math.abs(y);
          const braco = x === 0 || y === 0 || ax === ay;
          const ponta = (ax === 4 && ay === 1) || (ay === 4 && ax === 1);
          if ((braco && !(ax === 3 && ay === 3)) || ponta)
            s += `<rect x="${5 + (x + 4) * 10}" y="${5 + (y + 4) * 10}" width="9" height="9" fill="${x === 0 && y === 0 ? a : f}"/>`;
        }
        return s;
      },
      // presente com o laço desenhado como um circuito
      presente: (f, b, a) => `<rect x="20" y="44" width="60" height="42" rx="3" fill="none" stroke="${f}" stroke-width="4"/>` +
        `<rect x="15" y="32" width="70" height="13" rx="3" fill="${f}"/>` +
        `<path d="M50 32V86M20 64H80" stroke="${a}" stroke-width="4"/>` +
        `<path d="M50 32L38 20H26M50 32L62 20H74" fill="none" stroke="${f}" stroke-width="4" stroke-linejoin="round"/>` +
        `<circle cx="24" cy="20" r="5" fill="${a}"/><circle cx="76" cy="20" r="5" fill="${a}"/><circle cx="50" cy="64" r="5" fill="${b}" stroke="${a}" stroke-width="3"/>`,
      // árvore de triângulos, como na cestaria
      arvore: (f, b, a) => `<polygon points="50,16 32,40 68,40" fill="${f}"/><polygon points="50,30 25,60 75,60" fill="${f}"/>` +
        `<polygon points="50,46 18,80 82,80" fill="${f}"/><rect x="44" y="80" width="12" height="10" fill="${f}" opacity=".8"/>` +
        `<path d="M34 53H66M28 72H72" stroke="${b}" stroke-width="3" stroke-dasharray="4 4"/>` +
        `<circle cx="50" cy="12" r="6" fill="${a}"/>`,
    },
  };
  if (window.mosaicoSemear) window.mosaicoSemear(0.15);

  // surpresa: um clique no N do topo sobe ao início e solta uma rajada de neve
  const marca = document.querySelector(".topo .marca");
  if (marca) marca.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    scrollTo({ top: 0, behavior: calmo ? "auto" : "smooth" });
    if (!calmo) {
      const r = (marca.querySelector("svg") || marca).getBoundingClientRect();
      rajada(r.left + r.width / 2, r.top + r.height / 2);
    }
  });

  function rajada(x0, y0) {
    const c = document.createElement("canvas");
    c.className = "natal-rajada";
    c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = innerWidth, h = innerHeight;
    c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
    const g = c.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const corF = html.dataset.tema === "claro" ? "127,147,196" : "240,244,255";
    const ps = Array.from({ length: innerWidth < 600 ? 34 : 56 }, () => {
      const ang = Math.random() * Math.PI * 2, v = 140 + Math.random() * 300;
      return { x: x0, y: y0, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v - 120, r: 1.5 + Math.random() * 3,
        cristal: Math.random() < .22, rot: Math.random() * 6, vr: (Math.random() - .5) * 6, vida: 1.3 + Math.random() * .9, t: 0 };
    });
    let ant = 0;
    const quadro = (t) => {
      const dt = Math.min((t - (ant || t)) / 1000, .05); ant = t;
      g.clearRect(0, 0, w, h);
      let vivos = 0;
      for (const p of ps) {
        p.t += dt;
        if (p.t > p.vida) continue;
        vivos++;
        p.vx *= .985; p.vy = p.vy * .985 + 260 * dt;
        p.x += p.vx * dt + Math.sin(p.t * 4 + p.rot) * .6; p.y += p.vy * dt; p.rot += p.vr * dt;
        const al = Math.min(1, (p.vida - p.t) / .5);
        g.globalAlpha = al;
        if (p.cristal) {
          g.save(); g.translate(p.x, p.y); g.rotate(p.rot);
          g.strokeStyle = `rgb(${corF})`; g.lineWidth = 1.3; g.lineCap = "round";
          for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -6.5); g.moveTo(0, -3.5); g.lineTo(-2, -5.3); g.moveTo(0, -3.5); g.lineTo(2, -5.3); g.stroke(); g.rotate(Math.PI / 3); }
          g.restore();
        } else {
          g.fillStyle = `rgb(${corF})`;
          g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill();
        }
      }
      if (vivos) requestAnimationFrame(quadro); else c.remove();
    };
    requestAnimationFrame(quadro);
  }

  /* ---------- neve ---------- */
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
