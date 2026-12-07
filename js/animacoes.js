// =====================================================================
//  ANIMAÇÕES DO SITE
//  1. Frase escrita à máquina no topo
//  2. Ferramentas em órbita à volta da foto (reagem ao rato e ao toque)
//  3. Conversa de WhatsApp no contacto (mensagens a aparecer uma a uma)
//  4. Botões magnéticos
//  Quem tem "reduzir movimento" ativo vê tudo parado e completo.
// =====================================================================
{
  const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rato = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s) => document.querySelector(s);
  const quandoVisivel = (el, fn, margem = "0px 0px -15% 0px") => {
    if (!el) return;
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { io.disconnect(); fn(); }
    }, { rootMargin: margem });
    io.observe(el);
  };

  /* ---------- 1. frase escrita à máquina ---------- */
  const alvo = $(".digita-t");
  if (alvo && menosMovimento) alvo.textContent = "Design gráfico, Design UX e Técnico de TI";
  if (alvo && !menosMovimento) {
    const frases = ["Design gráfico", "Design UX", "Técnico de TI"];
    let f = 0, n = frases[0].length, apagar = true;
    const passo = () => {
      const frase = frases[f];
      if (apagar) {
        n--;
        alvo.textContent = frase.slice(0, n);
        if (n <= 0) { apagar = false; f = (f + 1) % frases.length; return setTimeout(passo, 280); }
        return setTimeout(passo, 38);
      }
      n++;
      alvo.textContent = frases[f].slice(0, n);
      if (n >= frases[f].length) { apagar = true; return setTimeout(passo, 2200); }
      setTimeout(passo, 75 + Math.random() * 60);
    };
    // Ao mudar para IT, a frase seguinte é "Técnico de TI"; ao voltar, "Design gráfico"
    new MutationObserver(() => {
      const alvoModo = document.documentElement.dataset.modo === "it" ? 2 : 0;
      if (f !== alvoModo) { f = (alvoModo + frases.length - 1) % frases.length; n = Math.min(n, frases[f].length); apagar = true; }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-modo"] });
    setTimeout(passo, 2400);
  }

  /* ---------- 2. ferramentas em órbita ---------- */
  const caixa = $("#foto-orbita"), lista = $("#ferramentas");
  if (caixa && lista) {
    if (menosMovimento) {
      lista.classList.add("parada");
    } else {
      const ns = "http://www.w3.org/2000/svg";
      const rasto = document.createElementNS(ns, "svg");
      rasto.setAttribute("class", "orbita-rasto");
      rasto.setAttribute("aria-hidden", "true");
      caixa.insertBefore(rasto, lista);
      const anel = [document.createElementNS(ns, "ellipse"), document.createElementNS(ns, "ellipse")];
      anel.forEach((e) => rasto.appendChild(e));

      let itens = [], W = 0, H = 0;
      const medir = () => {
        const r = caixa.getBoundingClientRect();
        W = r.width; H = r.height;
        rasto.setAttribute("viewBox", `0 0 ${W} ${H}`);
        itens = [...lista.children].map((li, k, todos) => ({
          li, w: li.offsetWidth, h: li.offsetHeight,
          anel: k % 2,                          // dois anéis, um por fora e outro mais perto
          a0: (k / todos.length) * Math.PI * 2, // espalhados à volta
          dx: 0, dy: 0, vx: 0, vy: 0            // empurrão do rato (com mola)
        }));
        anel.forEach((e, k) => {
          const [rx, ry] = raios(k);
          e.setAttribute("cx", W / 2); e.setAttribute("cy", H / 2);
          e.setAttribute("rx", rx); e.setAttribute("ry", ry);
        });
      };
      const raios = (k) => {
        const f = k ? 0.4 : 0.5;
        return [W * f, H * (k ? 0.38 : 0.47)];
      };
      new ResizeObserver(medir).observe(caixa);

      let px = -9999, py = -9999;
      const segue = (e) => { const r = caixa.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
      caixa.addEventListener("pointermove", segue);
      caixa.addEventListener("pointerdown", segue);
      caixa.addEventListener("pointerleave", () => { px = py = -9999; });

      let visivel = false, t0 = performance.now(), ultimo = t0;
      new IntersectionObserver((en) => { visivel = en[0].isIntersecting; }).observe(caixa);
      const quadro = (t) => {
        requestAnimationFrame(quadro);
        if (!visivel || document.hidden) { ultimo = t; return; }
        const dt = Math.min(0.05, (t - ultimo) / 1000); ultimo = t;
        const tempo = (t - t0) / 1000;
        for (const it of itens) {
          const [rx, ry] = raios(it.anel);
          const a = it.a0 + tempo * (it.anel ? -0.11 : 0.08);
          const bx = W / 2 + Math.cos(a) * rx, by = H / 2 + Math.sin(a) * ry;
          // o rato empurra os itens que estão perto
          const ex = bx + it.dx - px, ey = by + it.dy - py;
          const d = Math.hypot(ex, ey), raio = 130;
          if (d < raio && d > 0.1) {
            const forca = (1 - d / raio) * 1800;
            it.vx += (ex / d) * forca * dt; it.vy += (ey / d) * forca * dt;
          }
          // mola de volta à órbita
          it.vx += -it.dx * 14 * dt; it.vy += -it.dy * 14 * dt;
          it.vx *= 1 - 5 * dt; it.vy *= 1 - 5 * dt;
          it.dx += it.vx * dt; it.dy += it.vy * dt;
          // nunca sai do ecrã (importante no telemóvel)
          const x = Math.max(2, Math.min(W - it.w - 2, bx + it.dx - it.w / 2)), y = Math.max(2, Math.min(H - it.h - 2, by + it.dy - it.h / 2));
          const z = Math.sin(a); // ligeiramente maior "à frente"
          it.li.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${(0.94 + z * 0.06).toFixed(3)})`;
          it.li.style.zIndex = z > 0 ? 2 : 1;
        }
      };
      requestAnimationFrame(() => { medir(); requestAnimationFrame(quadro); });
    }
  }

  /* ---------- 3. conversa de WhatsApp ---------- */
  const corpo = $("#chat-corpo");
  if (corpo) {
    const msgs = [...corpo.querySelectorAll(".msg")];
    const escrever = $("#chat-escrever"), estado = $("#chat-estado"), campo = $("#chat-campo");
    let fim = false;
    if (menosMovimento) {
      msgs.forEach((m) => m.classList.add("vis"));
      fim = true;
    } else {
      const espera = (ms) => new Promise((r) => setTimeout(r, ms));
      const tocar = async () => {
        for (const m of msgs) {
          const dele = m.dataset.t === "1";
          if (dele) {
            escrever.classList.add("vis"); estado.textContent = "a escrever…";
            corpo.insertBefore(escrever, m);
            await espera(1300);
            escrever.classList.remove("vis"); estado.textContent = "online";
          } else {
            // o "visitante" escreve no campo antes de enviar
            const txt = m.firstChild.textContent;
            for (let k = 1; k <= txt.length; k += 3) { campo.textContent = txt.slice(0, k); await espera(18); }
            await espera(250);
            campo.textContent = "Mensagem";
          }
          m.classList.add("vis");
          await espera(dele ? 900 : 700);
        }
        corpo.appendChild(escrever);
        fim = true;
        mostrarRascunho();
      };
      quandoVisivel(corpo, tocar);
    }

    // A mensagem do formulário aparece no telemóvel enquanto o visitante escreve
    let tua = null;
    const mostrarRascunho = () => {
      const nome = ($("#f-nome") || {}).value?.trim(), msg = ($("#f-msg") || {}).value?.trim(), tipo = ($("#f-tipo") || {}).value;
      if (!nome && !msg) return;
      if (!fim) return;
      if (!tua) {
        tua = document.createElement("div");
        tua.className = "msg minha";
        corpo.insertBefore(tua, escrever);
        requestAnimationFrame(() => tua.classList.add("vis"));
      }
      tua.innerHTML = "";
      tua.append(`Olá Nélio, sou ${nome || "(nome)"}. Preciso de ajuda com ${tipo}.` + (msg ? `\n\n${msg}` : ""));
      tua.style.whiteSpace = "pre-line";
      const h = document.createElement("span"); h.className = "hora"; h.textContent = "agora";
      tua.appendChild(h);
    };
    const form = $("#form");
    if (form) form.addEventListener("input", mostrarRascunho);
  }

  /* ---------- 4. botões magnéticos ---------- */
  if (rato && !menosMovimento) {
    const forca = 0.28, max = 10;
    document.addEventListener("pointermove", (e) => {
      const b = e.target.closest(".btn");
      if (!b) return;
      b.classList.add("iman");
      const r = b.getBoundingClientRect();
      const x = Math.max(-max, Math.min(max, (e.clientX - r.left - r.width / 2) * forca));
      const y = Math.max(-max, Math.min(max, (e.clientY - r.top - r.height / 2) * forca * 1.2));
      b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    });
    document.addEventListener("pointerout", (e) => {
      const b = e.target.closest(".btn");
      if (b && !b.contains(e.relatedTarget)) b.style.transform = "";
    });
  }

  /* ---------- 5. trabalhos em destaque a flutuar em 3D (Início) ---------- */
  const destaques = document.querySelector('.grelha[data-limite]');
  if (destaques && !menosMovimento) {
    const cartoes = [...destaques.querySelectorAll(".card")];
    destaques.style.perspective = "1400px";
    const flutuar = () => {
      cartoes.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight * 0.75)));
        const q = 1 - (p * p * (3 - 2 * p)); // 1 = longe, 0 = no lugar
        const lado = i === 0 ? -1 : 1;
        c.style.transform = q < 0.001 ? "" :
          `translate3d(0, ${(q * 110).toFixed(1)}px, ${(-q * 320).toFixed(1)}px) rotateX(${(q * 32).toFixed(2)}deg) rotateY(${(lado * q * 22).toFixed(2)}deg) rotateZ(${(lado * q * -4).toFixed(2)}deg)`;
        c.style.opacity = (0.25 + 0.75 * (1 - q)).toFixed(3);
      });
    };
    let pedido = 0;
    addEventListener("scroll", () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; flutuar(); }); }, { passive: true });
    addEventListener("resize", flutuar);
    flutuar();
  }
}
