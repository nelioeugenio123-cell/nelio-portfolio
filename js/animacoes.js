// =====================================================================
//  ANIMAÇÕES DO SITE
//  1. Habilidades a subir e descer por baixo do nome (pingue-pongue)
//  2. Ferramentas em órbita à volta da foto (reagem ao rato e ao toque)
//  3. Conversa de WhatsApp no contacto (mensagens a aparecer uma a uma)
//  4. Botões magnéticos
//  6. Números do topo a contar
//  7. Ferramentas a cair e a empilhar (Sobre)
//  8. Cartões de serviços que abrem em leque (Início)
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

  /* ---------- 1. habilidades em pingue-pongue ---------- */
  // Design gráfico → Design UX/UI → Técnico de TI → Design UX/UI → Design gráfico …
  const rolo = $(".rolo");
  if (rolo && menosMovimento) {
    rolo.classList.add("parado");
    rolo.querySelector(".rolo-janela").textContent = rolo.getAttribute("aria-label");
  }
  if (rolo && !menosMovimento) {
    const lista = rolo.querySelector(".rolo-lista"), itens = [...lista.children];
    let i = 0, dir = 1, relogio;
    const mostrar = (n) => {
      i = n;
      lista.style.setProperty("--i", i);
      itens.forEach((el, k) => el.classList.toggle("ativo", k === i));
    };
    const passo = () => {
      if (i + dir < 0 || i + dir >= itens.length) dir = -dir;
      mostrar(i + dir);
      relogio = setTimeout(passo, 2600);
    };
    // Ao mudar para IT salta para "Técnico de TI"; ao voltar a Design, para "Design gráfico"
    new MutationObserver(() => {
      const n = document.documentElement.dataset.modo === "it" ? itens.length - 1 : 0;
      if (n === i) return;
      clearTimeout(relogio);
      dir = n === 0 ? 1 : -1;
      mostrar(n);
      relogio = setTimeout(passo, 2600);
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-modo"] });
    if (document.documentElement.dataset.modo === "it") { dir = -1; mostrar(itens.length - 1); }
    relogio = setTimeout(passo, 2600);
  }

  /* ---------- 2. ferramentas em órbita ---------- */
  const caixa = $("#foto-orbita"), lista = $("#ferramentas");
  if (caixa && lista) {
    // no telemóvel (ecrã estreito) as competências ficam em lista por baixo da foto:
    // são muitas para caberem à volta sem se tocarem, e assim o telemóvel trabalha menos
    if (menosMovimento || innerWidth <= 560) {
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
          // dois anéis (por fora e mais perto), cada um com os seus itens bem espaçados;
          // os anéis rodam juntos, por isso os itens nunca se cruzam
          anel: k % 2,
          a0: (() => {
            const n = k % 2 ? Math.floor(todos.length / 2) : Math.ceil(todos.length / 2);
            const pos = Math.floor(k / 2);
            return ((pos + (k % 2 ? 0.5 : 0)) / n) * Math.PI * 2;
          })(),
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
      // no telemóvel a órbita anda a 30 imagens por segundo (chega bem e gasta metade)
      const intervalo = matchMedia("(hover: none)").matches ? 32 : 0;
      const quadro = (t) => {
        requestAnimationFrame(quadro);
        if (!visivel || document.hidden) { ultimo = t; return; }
        if (t - ultimo < intervalo) return;
        const dt = Math.min(0.05, (t - ultimo) / 1000); ultimo = t;
        const tempo = (t - t0) / 1000;
        for (const it of itens) {
          const [rx, ry] = raios(it.anel);
          const a = it.a0 + tempo * 0.07;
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
      if (!b || b.closest(".topo")) return;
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

  /* ---------- 6. números do topo a contar ---------- */
  const numeros = [...document.querySelectorAll(".numeros b[data-n]")];
  if (numeros.length && !menosMovimento) {
    const t0 = performance.now(), dur = 1200;
    const contar = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - (1 - p) ** 3;
      numeros.forEach((b) => { b.textContent = Math.round(+b.dataset.n * e); });
      if (p < 1) requestAnimationFrame(contar);
    };
    requestAnimationFrame(contar);
  }

  /* ---------- 7. ferramentas a cair e a empilhar (Sobre) ---------- */
  const palco = $("#ia-palco");
  if (palco && !menosMovimento && "IntersectionObserver" in window) {
    const lista = palco.querySelector(".ia-lista");
    const cartoes = () => [...lista.children];
    let alvos = [];
    // Pilha: uma fila em baixo e as restantes por cima, apoiadas entre duas
    const arrumar = () => {
      const cs = cartoes(); if (!cs.length) return;
      const W = palco.clientWidth, S = cs[0].offsetWidth;
      const naBase = Math.min(cs.length, W < 560 ? 3 : 4);
      const filas = [];
      for (let n = naBase, k = 0; k < cs.length; n = Math.max(1, n - 1)) { filas.push(cs.slice(k, k + n).length); k += n; }
      const passo = S * (W < 560 ? 1.06 : 1.2), H = S * (filas.length * 0.92 + 0.5);
      lista.style.setProperty("--h", Math.round(H) + "px");
      alvos = []; let k = 0, semente = 7;
      const acaso = () => ((semente = (semente * 9301 + 49297) % 233280) / 233280) - 0.5;
      filas.forEach((n, f) => {
        const largura = (n - 1) * passo, x0 = (W - S) / 2 - largura / 2;
        for (let j = 0; j < n; j++, k++) {
          alvos.push({ x: x0 + j * passo + acaso() * S * 0.12, y: H - S - f * S * 0.92 - 6, r: (f ? 14 : 6) * acaso() * 2 });
        }
      });
      cs.forEach((c, i) => { const a = alvos[i]; c.style.transform = `translate(${a.x}px,${a.y}px) rotate(${a.r}deg)`; });
    };
    palco.classList.add("fisica");
    arrumar();
    cartoes().forEach((c) => { c.style.opacity = "0"; });
    let caiu = false;
    const cair = () => {
      caiu = true;
      cartoes().forEach((c, i) => {
        const a = alvos[i], dx = (i % 2 ? 1 : -1) * (30 + (i * 37) % 70), r0 = a.r + (i % 2 ? 120 : -100);
        c.style.opacity = "";
        c.animate([
          { transform: `translate(${a.x + dx}px,${-c.offsetHeight * 2 - i * 40}px) rotate(${r0}deg)`, easing: "cubic-bezier(.55,0,1,.45)" },
          { transform: `translate(${a.x}px,${a.y}px) rotate(${a.r}deg)`, offset: 0.62, easing: "cubic-bezier(.2,.8,.4,1)" },
          { transform: `translate(${a.x}px,${a.y - 22}px) rotate(${a.r * 0.6}deg)`, offset: 0.8, easing: "cubic-bezier(.6,0,1,.6)" },
          { transform: `translate(${a.x}px,${a.y}px) rotate(${a.r}deg)` }
        ], { duration: 1100, delay: 140 * i, fill: "backwards" });
      });
    };
    new IntersectionObserver((es, ob) => {
      if (es.some((e) => e.isIntersecting)) { ob.disconnect(); cair(); }
    }, { threshold: 0.35 }).observe(palco);
    // tocar ou passar o rato num cartão: dá um pulinho
    lista.addEventListener("pointerenter", (e) => {
      const c = e.target.closest?.("li"), i = cartoes().indexOf(c), a = alvos[i];
      if (!c || !a || !caiu || c.getAnimations().length) return;
      c.animate([
        { transform: `translate(${a.x}px,${a.y}px) rotate(${a.r}deg)` },
        { transform: `translate(${a.x}px,${a.y - 26}px) rotate(${-a.r}deg)`, easing: "cubic-bezier(.6,0,1,.6)" },
        { transform: `translate(${a.x}px,${a.y}px) rotate(${a.r}deg)` }
      ], { duration: 520, easing: "cubic-bezier(.2,.8,.4,1)" });
    }, true);
    addEventListener("resize", () => { if (palco.clientWidth) arrumar(); });
  }

  /* ---------- 8. cartões de serviços em leque (Início) ---------- */
  const leque = $("#leque");
  if (leque && !menosMovimento && innerWidth > 760 && "IntersectionObserver" in window) {
    leque.style.setProperty("--meio", (leque.children.length - 1) / 2);
    leque.classList.add("fechado");
    new IntersectionObserver((es, ob) => {
      if (es.some((e) => e.isIntersecting)) { ob.disconnect(); setTimeout(() => leque.classList.remove("fechado"), 150); }
    }, { threshold: 0.4 }).observe(leque);
  }
}
