// =====================================================================
//  MOSAICO CULTURAL
//  Azulejos gerados em SVG que misturam padrões moçambicanos
//  (capulana, cestaria, timbila, ondas do Índico, esteira) com motivos
//  de design (curvas de Bézier, proporção áurea, píxeis) e de TI
//  (circuitos, código, Wi-Fi). Os azulejos passam em carrossel contínuo,
//  vão trocando sozinhos e seguem o modo Design ou IT.
// =====================================================================
{
  const grelha = document.getElementById("mosaico");
  if (grelha) {
    const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = (n) => Math.floor(Math.random() * n);
    const escolhe = (a) => a[r(a.length)];

    const VIVAS = ["#F2B33D", "#D9573F", "#1F9E78", "#E9E1D3"];
    const FUNDOS = ["#141922", "#1A1F28", "#10141B", "#171C25"];
    const acento = () => (document.documentElement.dataset.modo === "it" ? "#3CC8B4" : "#6E8BFF");

    // ---------- motivos (viewBox 0 0 100 100) ----------
    const M = {
      // Cultura moçambicana
      losango: (f, b) => [44, 31, 18].map((s, i) =>
        `<polygon points="50,${50 - s} ${50 + s},50 50,${50 + s} ${50 - s},50" fill="${i % 2 ? b : f}"/>`).join("") +
        [[12, 12], [88, 12], [12, 88], [88, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${f}"/>`).join(""),
      zigzag: (f) => [18, 40, 62, 84].map((y, i) =>
        `<polyline points="${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `${k * 12.5},${y + (k % 2 ? -9 : 9) * (i % 2 ? -1 : 1)}`).join(" ")}" fill="none" stroke="${f}" stroke-width="6" stroke-linejoin="round"/>`).join(""),
      roseta: (f, b) => [0, 45, 90, 135].map((a) =>
        `<ellipse cx="50" cy="50" rx="40" ry="11" fill="${f}" transform="rotate(${a} 50 50)"/>`).join("") +
        `<circle cx="50" cy="50" r="15" fill="${b}"/><circle cx="50" cy="50" r="7" fill="${f}"/>`,
      esteira: (f, b) => {
        let s = "";
        for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
          const h = (x + y) % 2 === 0;
          s += h ? `<rect x="${x * 25 + 2}" y="${y * 25 + 7}" width="21" height="11" rx="3" fill="${f}"/>`
                 : `<rect x="${x * 25 + 7}" y="${y * 25 + 2}" width="11" height="21" rx="3" fill="${f}" opacity=".7"/>`;
        }
        return s;
      },
      triangulos: (f, b) => {
        let s = "";
        for (let k = 0; k < 5; k++) {
          s += `<polygon points="${k * 20},0 ${k * 20 + 20},0 ${k * 20 + 10},22" fill="${f}"/>`;
          s += `<polygon points="${k * 20},100 ${k * 20 + 20},100 ${k * 20 + 10},78" fill="${f}"/>`;
        }
        return s + `<rect x="0" y="44" width="100" height="12" fill="${f}" opacity=".85"/>` +
          [20, 50, 80].map((x) => `<circle cx="${x}" cy="50" r="3.5" fill="${b}"/>`).join("");
      },
      ondas: (f) => [26, 50, 74].map((y, i) =>
        `<path d="M-5 ${y} q12.5 -14 25 0 t25 0 t25 0 t25 0 t25 0" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round" opacity="${1 - i * 0.2}"/>`).join(""),
      timbila: (f) => [30, 46, 62, 54, 40, 26].map((h, i) =>
        `<rect x="${10 + i * 14}" y="${78 - h}" width="9" height="${h}" rx="4.5" fill="${f}"/>`).join("") +
        `<rect x="6" y="82" width="88" height="5" rx="2.5" fill="${f}" opacity=".6"/>`,
      circulos: (f, b) => `<circle cx="50" cy="50" r="40" fill="${f}"/><circle cx="50" cy="50" r="29" fill="${b}"/>` +
        `<circle cx="50" cy="50" r="18" fill="${f}"/>` +
        Array.from({ length: 12 }, (_, k) => {
          const a = (k / 12) * Math.PI * 2;
          return `<circle cx="${50 + Math.cos(a) * 23.5}" cy="${50 + Math.sin(a) * 23.5}" r="2.6" fill="${f}"/>`;
        }).join(""),

      // Design
      bezier: (f, b, a) => `<path d="M12 78 C 22 18, 78 82, 88 22" fill="none" stroke="${f}" stroke-width="4.5" stroke-linecap="round"/>` +
        `<line x1="12" y1="78" x2="22" y2="18" stroke="${a}" stroke-width="2"/><line x1="88" y1="22" x2="78" y2="82" stroke="${a}" stroke-width="2"/>` +
        `<rect x="6" y="72" width="12" height="12" fill="${f}"/><rect x="82" y="16" width="12" height="12" fill="${f}"/>` +
        `<circle cx="22" cy="18" r="5" fill="${a}"/><circle cx="78" cy="82" r="5" fill="${a}"/>`,
      aureo: (f, b, a) => `<rect x="8" y="20" width="84" height="52" fill="none" stroke="${f}" stroke-width="2.5"/>` +
        `<line x1="60" y1="20" x2="60" y2="72" stroke="${f}" stroke-width="2.5"/><line x1="60" y1="52" x2="92" y2="52" stroke="${f}" stroke-width="2.5"/>` +
        `<path d="M60 72 A52 52 0 0 1 8 20 M60 20 A32 32 0 0 1 92 52 M92 52 A20 20 0 0 1 72 72" fill="none" stroke="${a}" stroke-width="3.5"/>`,
      pixel: (f, b, a) => {
        let s = "";
        for (let y = 0; y < 7; y++) for (let x = 0; x < 4; x++) {
          if (Math.random() < 0.5) {
            const cor = Math.random() < 0.25 ? a : f;
            s += `<rect x="${8 + x * 12}" y="${8 + y * 12}" width="11" height="11" fill="${cor}"/>`;
            if (x < 3) s += `<rect x="${8 + (6 - x) * 12}" y="${8 + y * 12}" width="11" height="11" fill="${cor}"/>`;
          }
        }
        return s;
      },

      // TI
      circuito: (f, b, a) => `<path d="M0 30 H30 L42 42 V70 H100 M50 0 V22 L62 34 H100 M0 82 H22 L34 70" fill="none" stroke="${f}" stroke-width="4" stroke-linejoin="round"/>` +
        [[30, 30], [42, 70], [62, 34], [22, 82]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="${a}" stroke="${f}" stroke-width="3"/>`).join("") +
        `<rect x="66" y="46" width="22" height="16" rx="3" fill="${f}"/>`,
      codigo: (f, b, a) => `<polyline points="32,30 14,50 32,70" fill="none" stroke="${f}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<polyline points="68,30 86,50 68,70" fill="none" stroke="${f}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<line x1="58" y1="24" x2="42" y2="76" stroke="${a}" stroke-width="7" stroke-linecap="round"/>`,
      wifi: (f, b, a) => [36, 24, 12].map((rr, i) =>
        `<path d="M${50 - rr} ${66 - rr * 0.2} A${rr} ${rr} 0 0 1 ${50 + rr} ${66 - rr * 0.2}" fill="none" stroke="${i === 2 ? a : f}" stroke-width="6" stroke-linecap="round"/>`).join("") +
        `<circle cx="50" cy="72" r="6" fill="${f}"/>`,

      // Mistos: cultura feita com linguagem digital
      losangoCircuito: (f, b, a) => `<polygon points="50,10 90,50 50,90 10,50" fill="none" stroke="${f}" stroke-width="4"/>` +
        `<polygon points="50,28 72,50 50,72 28,50" fill="none" stroke="${f}" stroke-width="4"/>` +
        `<path d="M50 10 V28 M90 50 H72 M50 90 V72 M10 50 H28" stroke="${f}" stroke-width="4"/>` +
        [[50, 10], [90, 50], [50, 90], [10, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${a}"/>`).join("") +
        `<rect x="44" y="44" width="12" height="12" fill="${a}"/>`,
      capulanaPixel: (f, b, a) => {
        let s = "";
        for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
          const d = Math.abs(x - 3.5) + Math.abs(y - 3.5);
          if (Math.round(d) % 3 === 0) s += `<rect x="${6 + x * 11}" y="${6 + y * 11}" width="10" height="10" fill="${Math.round(d) === 0 ? a : f}"/>`;
        }
        return s;
      },
    };

    const GRUPOS = {
      cultura: ["losango", "zigzag", "roseta", "esteira", "triangulos", "ondas", "timbila", "circulos"],
      design: ["bezier", "aureo", "pixel", "capulanaPixel"],
      it: ["circuito", "codigo", "wifi", "losangoCircuito"],
    };

    const sorteiaMotivo = () => {
      const it = document.documentElement.dataset.modo === "it";
      const p = Math.random();
      const grupo = p < 0.58 ? "cultura" : p < 0.9 ? (it ? "it" : "design") : (it ? "design" : "it");
      return escolhe(GRUPOS[grupo]);
    };

    // Motivos de época (ex.: Natal) podem ser acrescentados por outro ficheiro:
    // window.MOSAICO_EXTRA = { prob: 0.15, motivos: { nome: (frente, fundo, destaque) => "<svg…>" } }
    const extra = () => {
      const ex = window.MOSAICO_EXTRA;
      return ex && ex.motivos && Object.keys(ex.motivos).length ? ex : null;
    };

    const azulejo = (forcarExtra = false) => {
      const viva = Math.random() < 0.3;
      const a = acento();
      let fundo, frente;
      if (viva) {
        fundo = escolhe([...VIVAS, a]);
        frente = fundo === "#E9E1D3" ? "#10141B" : "#10141B";
      } else {
        fundo = escolhe(FUNDOS);
        frente = escolhe([...VIVAS, a, a]);
      }
      const ex = extra();
      const desenho = ex && (forcarExtra || Math.random() < ex.prob) ? escolhe(Object.values(ex.motivos)) : M[sorteiaMotivo()];
      const destaque = viva ? (fundo === a ? "#E9E1D3" : a) : (frente === a ? "#F2B33D" : a);
      // Cada azulejo vira uma imagem (SVG dentro de um <img>): o navegador desenha-a uma vez e
      // guarda-a pronta, em vez de redesenhar dezenas de formas sempre que algo mexe (pesava no telemóvel).
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${fundo}"/>${desenho(frente, fundo, destaque)}</svg>`;
      return `<img src="data:image/svg+xml,${encodeURIComponent(svg)}" alt="" decoding="async" draggable="false">`;
    };

    // ---------- montar a grelha: carrossel contínuo ----------
    // Cada fila leva um conjunto de azulejos repetido duas vezes e desliza sem parar
    // (filas alternadas em sentidos opostos, cada uma ao seu ritmo). Quando o primeiro
    // conjunto sai, o segundo está exatamente no mesmo sítio, por isso o ciclo não tem costura.
    // Quem move é o CSS (transform), que corre liso também no telemóvel.
    let cols = 1;
    const linhas = () => (innerWidth < 600 ? 4 : 3);
    const medida = () => {
      const w = grelha.clientWidth, alvo = innerWidth < 600 ? 64 : 84;
      cols = Math.max(4, Math.floor((w + 3) / (alvo + 3)));
      const t = (w - (cols - 1) * 3) / cols;
      grelha.style.setProperty("--t", t + "px");
      return t;
    };
    const VEL = [22, 15, 28, 18]; // píxeis por segundo, um ritmo por fila
    const montar = () => {
      const t = medida(), k = cols + 2, passo = k * (t + 3);
      let html = "";
      for (let l = 0; l < linhas(); l++) {
        const conjunto = Array.from({ length: k }, (_, i) => `<div class="azulejo" data-i="${i}">${azulejo()}</div>`).join("");
        const dur = passo / VEL[l % VEL.length];
        html += `<div class="fila" style="--passo:${passo.toFixed(1)}px;--dur:${dur.toFixed(1)}s;animation-delay:-${(Math.random() * dur).toFixed(1)}s">${conjunto}${conjunto}</div>`;
      }
      grelha.innerHTML = html;
    };
    let ultimas = "";
    const ro = new ResizeObserver(() => {
      const assinatura = grelha.clientWidth + "x" + linhas();
      if (assinatura !== ultimas) { ultimas = assinatura; montar(); }
    });
    ro.observe(grelha);

    // Fora do ecrã o carrossel para, para não gastar bateria
    let visivel = false;
    new IntersectionObserver((en) => {
      visivel = en[0].isIntersecting;
      grelha.classList.toggle("parado", !visivel);
    }).observe(grelha);

    // Troca já uma parte dos azulejos por motivos de época (chamado por quem os acrescenta)
    window.mosaicoSemear = (fracao = 0.15) => {
      if (!extra()) return;
      grelha.querySelectorAll(".fila").forEach((fila) => {
        const k = fila.children.length / 2;
        for (let i = 0; i < k; i++) {
          if (Math.random() >= fracao) continue;
          const novo = azulejo(true);
          fila.querySelectorAll(`.azulejo[data-i="${i}"]`).forEach((g) => { g.innerHTML = novo; });
        }
      });
    };

    // ---------- trocar azulejos ----------
    // O azulejo e o seu gémeo na segunda metade da fila trocam juntos, para o ciclo continuar sem saltos.
    const trocar = (el, atraso = 0) => {
      const gemeos = el.parentElement.querySelectorAll(`.azulejo[data-i="${el.dataset.i}"]`);
      setTimeout(() => {
        const novo = azulejo();
        gemeos.forEach((g) => g.classList.add("vira"));
        setTimeout(() => gemeos.forEach((g) => { g.innerHTML = novo; g.classList.remove("vira"); }), 260);
      }, atraso);
    };

    // Ao mudar de modo, uma onda percorre o mosaico da esquerda para a direita
    new MutationObserver(() => {
      grelha.querySelectorAll(".fila").forEach((fila, l) => {
        const k = fila.children.length / 2;
        for (let i = 0; i < k; i++) {
          const el = fila.children[i];
          if (menosMovimento) {
            const novo = azulejo();
            fila.querySelectorAll(`.azulejo[data-i="${i}"]`).forEach((g) => { g.innerHTML = novo; });
          } else trocar(el, i * 35 + l * 60);
        }
      });
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-modo"] });

    // Ao passar o rato, o azulejo troca de padrão
    grelha.addEventListener("pointerover", (e) => {
      const el = e.target.closest(".azulejo");
      if (el && !el.classList.contains("vira") && !menosMovimento) trocar(el);
    });

    // Troca lenta e automática enquanto o mosaico está à vista
    if (!menosMovimento) {
      setInterval(() => {
        if (!visivel || document.hidden) return;
        const filas = grelha.querySelectorAll(".fila");
        if (!filas.length) return;
        const fila = filas[r(filas.length)];
        trocar(fila.children[r(fila.children.length / 2)]);
      }, matchMedia("(hover: none)").matches ? 2600 : 1300); // no telemóvel, metade das trocas
    }
  }
}
