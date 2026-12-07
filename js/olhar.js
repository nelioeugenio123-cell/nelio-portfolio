// =====================================================================
//  O NÉLIO OLHA PARA O RATO (página Sobre)
//  26 fotogramas do vídeo, cada um com a direção do olhar (x: esquerda
//  -1 a direita 1; y: cima -1 a baixo 1). O site mostra o fotograma que
//  olha mais perto do rato. No telemóvel segue o dedo; parado, olha à volta.
//  Em aparelhos fracos, com poupança de dados ou "reduzir movimento",
//  fica a foto normal.
// =====================================================================
(() => {
  const fig = document.querySelector(".sobre .foto");
  if (!fig) return;
  const nav = navigator;
  const poupar = !!(nav.connection && (nav.connection.saveData || /(^|-)2g$/.test(nav.connection.effectiveType || "")));
  const fraco = (nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2);
  if (poupar || fraco || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const QUADROS = [{"f":"img/olhar/020.webp","x":0.28,"y":0.17},{"f":"img/olhar/026.webp","x":0.9,"y":0.17},{"f":"img/olhar/027.webp","x":0.92,"y":0.18},{"f":"img/olhar/035.webp","x":0.56,"y":-0.26},{"f":"img/olhar/041.webp","x":0.65,"y":-0.22},{"f":"img/olhar/055.webp","x":0.32,"y":0.05},{"f":"img/olhar/060.webp","x":-0.53,"y":-0.03},{"f":"img/olhar/063.webp","x":-0.66,"y":0.18},{"f":"img/olhar/065.webp","x":-0.78,"y":0.18},{"f":"img/olhar/070.webp","x":-0.79,"y":0.09},{"f":"img/olhar/074.webp","x":-0.66,"y":0.02},{"f":"img/olhar/095.webp","x":-0.36,"y":0.04},{"f":"img/olhar/102.webp","x":-0.01,"y":-0.01},{"f":"img/olhar/124.webp","x":0.08,"y":-0.47},{"f":"img/olhar/147.webp","x":0.13,"y":-0.45},{"f":"img/olhar/196.webp","x":-0.84,"y":-0.28},{"f":"img/olhar/202.webp","x":-0.99,"y":-0.32},{"f":"img/olhar/221.webp","x":0.55,"y":0.05},{"f":"img/olhar/222.webp","x":0.65,"y":0.03},{"f":"img/olhar/224.webp","x":0.84,"y":0.02},{"f":"img/olhar/226.webp","x":0.96,"y":-0.05},{"f":"img/olhar/233.webp","x":0.83,"y":-0.22}];

  const iniciar = () => {
    const cv = document.createElement("canvas");
    cv.width = 440; cv.height = 550;
    cv.className = "olhar";
    cv.setAttribute("role", "img");
    cv.setAttribute("aria-label", "Nélio Chiulele a olhar para o cursor");
    fig.appendChild(cv);
    const c = cv.getContext("2d");
    const imgs = new Array(QUADROS.length);
    let prontos = 0, atual = -1;

    // começa pelo olhar de frente e vai carregando os outros
    const frente = QUADROS.reduce((m, q, i) => (q.x * q.x + q.y * q.y < QUADROS[m].x ** 2 + QUADROS[m].y ** 2 ? i : m), 0);
    const ordem = [frente, ...QUADROS.map((_, i) => i).filter((i) => i !== frente)];
    ordem.forEach((i) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => {
        imgs[i] = im; prontos++;
        if (i === frente) { mostrar(frente); fig.classList.add("a-olhar"); }
      };
      im.src = QUADROS[i].f;
    });
    const mostrar = (i) => {
      if (i === atual || !imgs[i]) return;
      atual = i;
      c.drawImage(imgs[i], 0, 0, cv.width, cv.height);
    };

    // para onde olhar
    let alvoX = 0, alvoY = 0, x = 0, y = 0, ultimoToque = 0, tocar = false;
    const apontar = (cx, cy) => {
      const r = fig.getBoundingClientRect();
      const mx = r.left + r.width / 2, my = r.top + r.height * 0.35;
      alvoX = Math.max(-1, Math.min(1, (cx - mx) / (innerWidth * 0.3)));
      // para cima até meio caminho; para baixo quase nada (o rato anda muito abaixo da foto)
      alvoY = Math.max(-0.5, Math.min(0.2, (cy - my) / (innerHeight * 0.55)));
      ultimoToque = performance.now();
    };
    addEventListener("pointermove", (e) => { tocar = e.pointerType !== "mouse"; apontar(e.clientX, e.clientY); }, { passive: true });
    addEventListener("pointerdown", (e) => { tocar = e.pointerType !== "mouse"; apontar(e.clientX, e.clientY); }, { passive: true });

    let visivel = false, vagueio = 0, proximoVagueio = 0;
    new IntersectionObserver((en) => { visivel = en[0].isIntersecting; }).observe(fig);
    const quadro = (t) => {
      requestAnimationFrame(quadro);
      if (!visivel || document.hidden || !prontos) return;
      // parado há uns segundos (ou telemóvel sem toque): olha à volta sozinho
      if (t - ultimoToque > (tocar ? 2500 : 4000)) {
        if (t > proximoVagueio) {
          vagueio = (vagueio + 1) % 4;
          const pontos = [[0, 0], [0.8, -0.1], [0, 0], [-0.75, 0.05]];
          [alvoX, alvoY] = pontos[vagueio];
          proximoVagueio = t + 1600 + Math.random() * 1400;
        }
      }
      x += (alvoX - x) * 0.18; y += (alvoY - y) * 0.18;
      // fotograma mais perto (o vertical conta um pouco menos)
      let melhor = -1, dmin = Infinity;
      QUADROS.forEach((q, i) => {
        if (!imgs[i]) return;
        const d = (q.x - x) ** 2 + 0.7 * (q.y - y) ** 2;
        if (d < dmin) { dmin = d; melhor = i; }
      });
      mostrar(melhor);
    };
    requestAnimationFrame(quadro);
  };

  // só carrega quando a foto se aproxima do ecrã
  const io = new IntersectionObserver((en) => {
    if (en[0].isIntersecting) { io.disconnect(); iniciar(); }
  }, { rootMargin: "300px" });
  io.observe(fig);
})();
