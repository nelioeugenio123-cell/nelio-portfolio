{
  const C = window.CONTEUDO;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cats = Object.fromEntries(C.categorias.map((c) => [c.id, c.nome]));

  /* ---------- modo Design / IT ---------- */
  const setModo = (m) => {
    document.documentElement.dataset.modo = m;
    document.querySelectorAll("[data-set-modo]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.setModo === m)));
    corDaBarra();
    try { localStorage.setItem("modo", m); } catch (e) {}
  };
  // cor da barra do navegador no telemóvel: segue o modo e o tema
  const corDaBarra = () => {
    const h = document.documentElement, claro = h.dataset.tema === "claro", it = h.dataset.modo === "it";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = claro ? (it ? "#E8F2F0" : "#ECEFF6") : (it ? "#0C1013" : "#121722");
  };

  /* ---------- tema claro / escuro ---------- */
  const setTema = (t, animar) => {
    const h = document.documentElement;
    if (animar) { h.classList.add("a-trocar-tema"); setTimeout(() => h.classList.remove("a-trocar-tema"), 450); }
    if (t === "claro") h.dataset.tema = "claro"; else delete h.dataset.tema;
    document.querySelectorAll(".tema-btn").forEach((b) => {
      b.setAttribute("aria-label", t === "claro" ? "Mudar para o tema escuro" : "Mudar para o tema claro");
      b.setAttribute("aria-pressed", String(t === "claro"));
    });
    corDaBarra();
    try { localStorage.setItem("tema", t); } catch (e) {}
  };
  setTema(document.documentElement.dataset.tema === "claro" ? "claro" : "escuro");
  // o N do interruptor salta para o outro lado; o tema muda a meio do salto
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".tema-btn");
    if (!b || b.dataset.ocupado) return;
    const novo = document.documentElement.dataset.tema === "claro" ? "escuro" : "claro";
    const n = b.querySelector(".tema-n");
    if (!n || !n.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return setTema(novo, true);
    const [x0, x1] = novo === "claro" ? [30, 0] : [0, 30], r = novo === "claro" ? -1 : 1;
    b.dataset.ocupado = "1";
    n.animate([
      { transform: `translate(${x0}px,0)` },
      { transform: `translate(${x0}px,2px) scale(1.14,.84)`, offset: .14 },
      { transform: `translate(${(x0 + x1) / 2}px,-16px) rotate(${180 * r}deg)`, offset: .5 },
      { transform: `translate(${x1}px,2px) rotate(${360 * r}deg) scale(1.16,.84)`, offset: .84 },
      { transform: `translate(${x1}px,0) rotate(${360 * r}deg)` }
    ], { duration: 640, easing: "cubic-bezier(.45,0,.4,1)" });
    setTimeout(() => setTema(novo, true), 300);
    setTimeout(() => delete b.dataset.ocupado, 660);
  });
  let modoInicial = "design";
  try { modoInicial = localStorage.getItem("modo") || "design"; } catch (e) {}
  setModo(modoInicial === "it" ? "it" : "design");
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-set-modo]");
    if (b) setModo(b.dataset.setModo);
  });

  /* ---------- imagens leves ----------
     No conteudo.js escreves "img/nome.jpg". O site usa a versão WebP
     (mais leve) e, nas capas, a miniatura de img/mini. Se a versão leve
     não existir, mostra o .jpg original. */
  const leve = (src, mini) => {
    const m = /^img\/([^/]+)\.(jpe?g|png)$/i.exec(src);
    return m ? `img/${mini ? "mini/" : ""}${m[1]}.webp` : src;
  };
  const img = (src, extra = "", mini = true) =>
    `<img src="${esc(leve(src, mini))}" data-orig="${esc(src)}" ${extra}>`;
  document.addEventListener("error", (e) => {
    const el = e.target;
    if (el.tagName === "IMG" && el.dataset.orig && !el.src.endsWith(el.dataset.orig)) el.src = el.dataset.orig;
  }, true);

  /* ---------- arte provisória para projetos sem imagem ---------- */
  const arte = (p, i) => {
    const c = esc(p.cor || "#1F2A44");
    const v = i % 3;
    let g = "";
    if (v === 0) {
      g = [150, 112, 74, 36].map((r, k) => `<circle cx="290" cy="215" r="${r}" fill="${k % 2 ? c : "#fff"}" opacity="${k % 2 ? 1 : 0.92}"/>`).join("")
        + `<circle cx="88" cy="80" r="34" fill="#6E8BFF"/>`;
    } else if (v === 1) {
      for (let y = 0; y < 7; y++) for (let x = 0; x < 9; x++) {
        const cx = x * 52 + (y % 2 ? 26 : 0), cy = y * 52;
        const forte = (x + y) % 4 === 0;
        g += `<rect x="${cx - 14}" y="${cy - 14}" width="28" height="28" transform="rotate(45 ${cx} ${cy})" fill="${forte ? "#6E8BFF" : "#fff"}" opacity="${forte ? 1 : 0.22}"/>`;
      }
    } else {
      for (let k = 0; k < 8; k++) g += `<rect y="${k * 40}" width="400" height="18" fill="#fff" opacity=".14"/>`;
      g += `<circle cx="200" cy="150" r="92" fill="#6E8BFF"/><circle cx="200" cy="150" r="44" fill="#fff"/>`;
    }
    return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${c}"/>${g}</svg>`;
  };
  // Com 3 ou mais imagens, a capa mostra as três primeiras lado a lado,
  // a não ser que o projeto escolha uma imagem de capa com "capa: n"
  const capa = (p, i) => {
    const im = p.imagens || [];
    if (!im.length) return arte(p, i);
    if (Array.isArray(p.capa)) {
      const escolhidas = p.capa.map((n) => im[n]).filter(Boolean);
      if (escolhidas.length) return `<span class="mosaico" style="grid-template-columns:repeat(${escolhidas.length},minmax(0,1fr))">${escolhidas.map((s) => img(s, 'alt="" loading="lazy" decoding="async"')).join("")}</span>`;
    }
    if (Number.isInteger(p.capa) && im[p.capa]) return img(im[p.capa], 'alt="" loading="lazy" decoding="async"');
    if (im.length >= 3) return `<span class="mosaico">${im.slice(0, 3).map((s) => img(s, 'alt="" loading="lazy" decoding="async"')).join("")}</span>`;
    return img(im[0], 'alt="" loading="lazy" decoding="async"');
  };

  // Imagem que aparece ao passar o rato: a primeira que ainda não está na capa
  const revela = (p) => {
    const im = p.imagens || [];
    const usadas = Array.isArray(p.capa) ? p.capa : Number.isInteger(p.capa) ? [p.capa] : im.length >= 3 ? [0, 1, 2] : [0];
    const n = im.findIndex((_, k) => !usadas.includes(k));
    return n >= 0 ? img(im[n], 'class="revela" alt="" loading="lazy" decoding="async"') : "";
  };

  /* ---------- trabalhos ---------- */
  const grelha = $("#grelha"), filtros = $("#filtros");
  const limite = grelha ? +grelha.dataset.limite || 0 : 0;
  let filtro = "todos";
  const desenharFiltros = () => {
    // só mostra as categorias que têm projetos
    const usadas = new Set(C.projetos.map((p) => p.categoria));
    $("#filtros").innerHTML = [{ id: "todos", nome: "Todos" }, ...C.categorias.filter((c) => usadas.has(c.id))]
      .map((c) => `<button type="button" class="chip" data-f="${esc(c.id)}" aria-pressed="${c.id === filtro}">${esc(c.nome)}</button>`).join("");
  };
  const desenharGrelha = () => {
    let lista = C.projetos.map((p, i) => ({ p, i })).filter(({ p }) => filtro === "todos" || p.categoria === filtro);
    if (limite) {
      const marcados = lista.filter(({ p }) => p.destaque);
      lista = (marcados.length ? marcados : lista).slice(0, limite);
    }
    $("#grelha").innerHTML = lista.length
      ? lista.map(({ p, i }) => `<a class="card" href="projeto/${esc(p.slug)}.html" data-i="${i}">
          <span class="thumb">${capa(p, i)}${p.video ? `<video class="previa" src="${esc(p.video)}" muted loop playsinline preload="none" aria-hidden="true"></video><span class="selo-video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>Vídeo</span>` : revela(p)}</span>
          <span class="card-t">${esc(p.titulo)}</span>
          <span class="card-c">${esc(cats[p.categoria] || "")}</span>
        </a>`).join("")
      : `<p class="vazio">Ainda não há projetos nesta categoria.</p>`;
  };
  if (filtros) filtros.addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    filtro = b.dataset.f;
    desenharFiltros();
    desenharGrelha();
  });
  if (filtros) desenharFiltros();
  if (grelha) desenharGrelha();

  // Inclinação 3D dos cartões do portfólio ao passar o rato
  if (grelha && matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    $("#grelha").addEventListener("pointermove", (e) => {
      const th = e.target.closest(".thumb");
      if (!th) return;
      const r = th.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      th.style.setProperty("--rx", ((x + 0.5) * 100).toFixed(1) + "%");
      th.style.setProperty("--ry", ((y + 0.5) * 100).toFixed(1) + "%");
      th.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) scale(1.02)`;
    });
    $("#grelha").addEventListener("pointerout", (e) => {
      const th = e.target.closest(".thumb");
      if (th && !th.contains(e.relatedTarget)) th.style.transform = "";
    });
  }

  // Projetos em vídeo: no computador, o vídeo toca sem som ao passar o rato pela capa
  if (grelha && matchMedia("(hover: hover)").matches) {
    grelha.addEventListener("pointerover", (e) => {
      const v = e.target.closest(".card")?.querySelector(".previa");
      if (v && v.paused) v.play().catch(() => {});
    });
    grelha.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".card"), v = card?.querySelector(".previa");
      if (v && !card.contains(e.relatedTarget)) { v.pause(); v.currentTime = 0; }
    });
  }

  const dlg = $("#det");
  if (grelha && dlg) grelha.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    // o cartão é um link para a página do projeto; o clique normal abre a janela rápida
    if (!card || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !dlg.showModal) return;
    e.preventDefault();
    const i = +card.dataset.i, p = C.projetos[i];
    const varias = !p.video && (p.imagens || []).length > 1;
    $("#det-media").classList.toggle("varias", varias);
    $("#det-media").classList.toggle("impar", varias && p.imagens.length % 2 === 1);
    $("#det-media").innerHTML = p.video
      ? `<video class="det-video" src="${esc(p.video)}" poster="${esc(leve(p.imagens[0], false))}" controls playsinline preload="metadata"></video>`
      : (p.imagens && p.imagens.length)
      ? p.imagens.map((src, k) => img(src, `alt="${esc(p.titulo)}, imagem ${k + 1}" loading="lazy" decoding="async"`, false)).join("")
      : arte(p, i);
    $("#det-t").textContent = p.titulo;
    $("#det-meta").textContent = [cats[p.categoria], p.cliente, p.ano].filter(Boolean).join(", ");
    // História do projeto: o desafio, o que fiz e o resultado (se houver); senão, o resumo
    const bloco = (t, x) => (x ? `<h4>${t}</h4><p>${esc(x)}</p>` : "");
    $("#det-d").innerHTML = p.desafio
      ? bloco("O desafio", p.desafio) + bloco("O que fiz", p.solucao) + bloco("Porque fiz assim", p.porque) + bloco("O resultado", p.resultado)
      : `<p>${esc(p.resumo || "")}</p>`;
    $("#det-links").innerHTML = (p.links || [])
      .map((l) => `<a class="btn cheio" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.t)}</a>`).join("")
      + `<a class="btn" href="projeto/${esc(p.slug)}.html">Página do projeto</a>`;
    dlg.showModal();
    dlg.scrollTop = 0;
  });
  if (dlg) {
    $("#det-fechar").addEventListener("click", () => dlg.close());
    dlg.addEventListener("close", () => { const v = dlg.querySelector("video"); if (v) v.pause(); });
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- serviços, processo, ferramentas ---------- */
  const servicos = (k) => C.servicos[k].map((s) => `<li><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p></li>`).join("");
  const encher = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  encher("#serv-design", servicos("design"));
  encher("#serv-it", servicos("it"));
  encher("#passos", C.processo.map((s) => `<li><h4>${esc(s.t)}</h4><p>${esc(s.d)}</p></li>`).join(""));
  encher("#formacao", (C.formacao || []).map((f) =>
    `<li><b>${esc(f.curso)}</b>${f.detalhe ? `<span>${esc(f.detalhe)}</span>` : ""}</li>`).join(""));
  encher("#ferramentas", C.ferramentas.map((f) => `<li>${esc(f)}</li>`).join(""));
  const cartaoProg = (f) =>
    `<li title="${esc(f.nome)}: ${esc(f.tipo)}">${f.logo ? `<img class="ia-logo" src="${esc(f.logo)}" alt="" width="56" height="56" loading="lazy">` : `<i class="ia-logo sem-logo" aria-hidden="true">${esc(f.nome.slice(0, 2))}</i>`}<b>${esc(f.nome)}</b><span class="so-leitor">${esc(f.tipo)}</span></li>`;
  encher("#programas", (C.programas || []).map(cartaoProg).join(""));
  encher("#ia-ferramentas", (C.ia || []).map((f) =>
    `<li title="${esc(f.nome)}: ${esc(f.tipo)}">${!f.logo ? "" : f.mono
      ? `<i class="ia-logo mono" style="-webkit-mask-image:url('${esc(f.logo)}');mask-image:url('${esc(f.logo)}')" aria-hidden="true"></i>`
      : `<img class="ia-logo" src="${esc(f.logo)}" alt="" width="56" height="56" loading="lazy">`}<b>${esc(f.nome)}</b><span class="so-leitor">${esc(f.tipo)}</span></li>`).join(""));

  /* ---------- contactos e WhatsApp ---------- */
  const k = C.contacto;
  const num = (k.whatsapp || "").replace(/\D/g, "");
  const numBonito = /^258\d{9}$/.test(num) ? `+258 ${num.slice(3, 5)} ${num.slice(5, 8)} ${num.slice(8)}` : "+" + num;
  const wa = (texto) => `https://wa.me/${num}${texto ? "?text=" + encodeURIComponent(texto) : ""}`;
  if (num) document.querySelectorAll(".js-whats").forEach((a) => { a.href = wa("Olá Nélio, vi o teu site."); a.target = "_blank"; a.rel = "noopener"; });

  // Nome curto a mostrar para cada link (ex: @utilizador)
  const perfil = (url) => {
    let s = url.replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop();
    try { s = decodeURIComponent(s); } catch (e) {}
    return s;
  };
  const nomeLinkedin = (url) => perfil(url).replace(/-[0-9a-z]*\d[0-9a-z]*$/i, "").split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  const link = (url, texto) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(texto)}</a>`;

  const linhas = [
    ["WhatsApp", num ? link(wa(), numBonito) : ""],
    ["Email", k.email ? `<a href="mailto:${esc(k.email)}">${esc(k.email)}</a>` : ""],
    ["LinkedIn", k.linkedin ? link(k.linkedin, nomeLinkedin(k.linkedin)) : ""],
    ["Instagram", k.instagram ? link(k.instagram, "@" + perfil(k.instagram)) : ""],
    ["Facebook", k.facebook ? link(k.facebook, perfil(k.facebook)) : ""],
    ["Behance", k.behance ? link(k.behance, perfil(k.behance)) : ""],
    ["Onde estou", k.local ? `<b>${esc(k.local)}</b>` : ""]
  ];
  // Rodapé: contactos e redes (só os que estão preenchidos)
  const itens = (lista) => lista.filter(([, v]) => v).map(([, v]) => `<li>${v}</li>`).join("");
  encher("#rod-contacto", itens([linhas[0], linhas[1], ["", k.local ? esc(k.local) : ""]]));
  encher("#rod-redes", itens([["", k.instagram ? link(k.instagram, "Instagram") : ""], ["", k.linkedin ? link(k.linkedin, "LinkedIn") : ""],
    ["", k.facebook ? link(k.facebook, "Facebook") : ""], ["", k.behance ? link(k.behance, "Behance") : ""]]));
  if ($("#contactos")) $("#contactos").innerHTML = linhas
    .filter(([, v]) => v)
    .map(([n, v]) => `<li><span>${n}</span>${v}</li>`).join("");

  const enviar = $("#f-enviar"), nota = $("#f-nota");
  const atualizar = () => {
    if (!enviar) return;
    if (!num) {
      enviar.setAttribute("aria-disabled", "true");
      enviar.removeAttribute("href");
      nota.textContent = "O botão fica ativo quando o número de WhatsApp for adicionado.";
      return;
    }
    const nome = $("#f-nome").value.trim(), tipo = $("#f-tipo").value, msg = $("#f-msg").value.trim();
    const texto = `Olá Nélio, sou ${nome || "(nome)"}. Preciso de ajuda com ${tipo}.` + (msg ? `\n\n${msg}` : "");
    enviar.href = wa(texto);
    enviar.target = "_blank";
    enviar.rel = "noopener";
    nota.textContent = "Abre o WhatsApp com a tua mensagem já escrita.";
  };
  if ($("#form")) {
    $("#form").addEventListener("input", atualizar);
    $("#form").addEventListener("submit", (e) => e.preventDefault());
  }
  atualizar();

  /* ---------- rodapé e aviso ---------- */

  /* ---------- navegação: bolha de vidro que desliza ---------- */
  const topo = $(".topo"), nav = $("#menu");
  if (topo && nav) {
    const bolha = document.createElement("span");
    bolha.className = "bolha";
    bolha.setAttribute("aria-hidden", "true");
    nav.prepend(bolha);
    const atual = nav.querySelector("a[aria-current=page]");
    const movel = () => innerWidth <= 760;
    // no telemóvel o Contacto tem o seu próprio botão redondo, sem bolha
    const serve = (a) => a && a.offsetWidth > 0 && !(movel() && a.classList.contains("ab-contacto"));
    const ir = (a, semAnim) => {
      if (!serve(a)) { bolha.classList.remove("ver"); return; }
      bolha.classList.toggle("sem-anim", !!semAnim);
      bolha.style.setProperty("--x", a.offsetLeft + "px");
      bolha.style.setProperty("--w", a.offsetWidth + "px");
      bolha.classList.add("ver");
      if (semAnim) { void bolha.offsetWidth; bolha.classList.remove("sem-anim"); }
    };
    // a bolha parte da página anterior e desliza até esta
    let antes = null;
    try {
      const h = sessionStorage.getItem("aba");
      // só o nome do ficheiro: nas páginas dos projetos os links começam por "../"
      if (h) antes = nav.querySelector(`a[href$="${h}"]`);
      if (atual) sessionStorage.setItem("aba", atual.getAttribute("href").replace("../", ""));
    } catch (e) {}
    if (antes && antes !== atual && serve(antes) && serve(atual)) {
      ir(antes, true);
      requestAnimationFrame(() => requestAnimationFrame(() => ir(atual)));
    } else ir(atual, true);
    if (document.fonts) document.fonts.ready.then(() => ir(atual, true));
    addEventListener("resize", () => ir(atual, true));
    nav.addEventListener("click", (e) => { const a = e.target.closest("a"); if (a) ir(a); });
    nav.addEventListener("pointerover", (e) => { const a = e.target.closest("a"); if (a && e.pointerType === "mouse") ir(a); });
    nav.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") ir(atual); });
    nav.addEventListener("focusin", (e) => { const a = e.target.closest("a"); if (a) ir(a); });
    nav.addEventListener("focusout", () => ir(atual));
    // no telemóvel o topo esconde-se ao descer e volta ao subir (a barra de baixo fica sempre)
    let ultimoY = scrollY;
    addEventListener("scroll", () => {
      const y = scrollY;
      topo.classList.toggle("escondido", movel() && y > ultimoY && y > 140);
      ultimoY = y;
    }, { passive: true });
  }

  /* ---------- cursor próprio (igual ao site da HUBSOCIAL) ----------
     Um ponto que segue o rato à risca e um anel que vai atrás dele, com
     atraso suave. Ao passar por um link ou botão, o anel cresce e ganha
     cor. Só em computadores com rato; nos campos de escrever volta o normal. */
  if (matchMedia("(pointer: fine)").matches) {
    const ponto = document.createElement("div"), anel = document.createElement("div");
    ponto.className = "cur-ponto"; anel.className = "cur-anel";
    ponto.setAttribute("aria-hidden", "true"); anel.setAttribute("aria-hidden", "true");
    document.body.append(anel, ponto);
    document.documentElement.classList.add("cursor-proprio");
    const lento = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.18;
    let mx = -100, my = -100, rx = mx, ry = my, pedido = 0;
    const mexer = () => {
      rx += (mx - rx) * lento; ry += (my - ry) * lento;
      anel.style.transform = `translate(${rx}px,${ry}px)`;
      pedido = Math.abs(mx - rx) + Math.abs(my - ry) > 0.2 ? requestAnimationFrame(mexer) : 0;
    };
    addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX; my = e.clientY;
      ponto.style.transform = `translate(${mx}px,${my}px)`;
      // com uma janela aberta (dialog), o cursor normal volta: o próprio ficaria por trás dela
      document.documentElement.classList.toggle("cursor-ver", !document.querySelector("dialog[open]"));
      if (!pedido) pedido = requestAnimationFrame(mexer);
    }, { passive: true });
    document.addEventListener("pointerleave", () => document.documentElement.classList.remove("cursor-ver"));
    const ativo = "a,button,label,summary,select,[role=button],[role=switch],.card,.leque li,.ia-lista li";
    document.addEventListener("pointerover", (e) => {
      const t = e.target;
      document.documentElement.classList.toggle("cursor-escrever", !!t.closest?.("input:not([type=radio]):not([type=checkbox]),textarea"));
      anel.classList.toggle("sobre", !!t.closest?.(ativo));
    });
    addEventListener("pointerdown", () => anel.classList.add("carrega"));
    addEventListener("pointerup", () => anel.classList.remove("carrega"));
  }

  /* ---------- hora de Maputo no topo (muda a cada minuto) ---------- */
  const horas = document.querySelectorAll(".estado .hora");
  if (horas.length) {
    let fmt = null;
    try { fmt = new Intl.DateTimeFormat("pt-PT", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Maputo" }); } catch (e) {}
    const tique = () => {
      if (fmt) horas.forEach((h) => { h.textContent = "Maputo " + fmt.format(new Date()); });
      setTimeout(tique, 60000 - (Date.now() % 60000) + 50);
    };
    tique();
  }

  $("#ano").textContent = new Date().getFullYear();
  if (C.rascunho) $("#aviso").hidden = false;
}
