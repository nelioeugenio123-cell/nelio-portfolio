// =====================================================================
//  CENA 3D DO TOPO (Three.js)
//  Modo Design: cartões, telemóvel, leque de cores e curva de caneta.
//  Modo IT: router ligado a aparelhos, com dados a circular.
//  Se o WebGL falhar, ou se o visitante preferir menos movimento,
//  fica o desenho 2D original (SVG).
// =====================================================================
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const hero = document.querySelector(".hero");
const caixa = document.getElementById("cena3d");
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

function temWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) { return false; }
}

if (hero && caixa && !menosMovimento && temWebGL()) {
  try { iniciar(); } catch (e) { console.error(e); hero.classList.remove("tem-3d"); caixa.innerHTML = ""; }
}

function iniciar() {
  const AZUL = 0x6e8bff, VERDE = 0x3cc8b4, CLARO = 0xe9ecf1, GRAF = 0x1b2029, ESCURO = 0x0a0d12;

  // ---------- base ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, innerWidth < 760 ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  caixa.appendChild(renderer.domElement);

  const cena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(32, 2, 0.1, 100);
  cena.add(new THREE.HemisphereLight(0xdfe6ff, 0x0b0e14, 1.1));
  const luzChave = new THREE.DirectionalLight(0xffffff, 2.2);
  luzChave.position.set(6, 8, 10);
  cena.add(luzChave);
  const luzCor = new THREE.PointLight(AZUL, 60, 40);
  luzCor.position.set(-6, -1, 3);
  cena.add(luzCor);

  const raiz = new THREE.Group();
  cena.add(raiz);

  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.1, ...o });
  const bloco = (w, h, d, r, m) => new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m);
  const textura = (w, h, desenhar) => {
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    desenhar(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  const rr = (g, x, y, w, h, r, cor) => { g.fillStyle = cor; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const circ = (g, x, y, r, cor) => { g.fillStyle = cor; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); };

  const flutuantes = []; // objetos que sobem e descem devagar
  const flutuar = (obj, amp = 0.12, vel = 0.8) =>
    flutuantes.push({ obj, y: obj.position.y, rz: obj.rotation.z, amp, vel, fase: Math.random() * 6 });

  // =================================================================
  //  MODO DESIGN
  // =================================================================
  const design = new THREE.Group();
  raiz.add(design);

  // Curva de caneta (bezier) com pontos de ancoragem
  const pontosCurva = [
    new THREE.Vector3(-6.5, 1.4, -2.5), new THREE.Vector3(-3, 2.9, -2.5),
    new THREE.Vector3(0.5, 1.3, -2.5), new THREE.Vector3(4, 2.8, -2.5), new THREE.Vector3(6.8, 1.2, -2.5)
  ];
  const curva = new THREE.CatmullRomCurve3(pontosCurva);
  design.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 160, 0.018, 8),
    new THREE.MeshBasicMaterial({ color: CLARO, transparent: true, opacity: 0.45 })));
  [0, 2, 4].forEach((i) => {
    const a = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), new THREE.MeshBasicMaterial({ color: CLARO }));
    a.position.copy(pontosCurva[i]);
    design.add(a);
  });

  // Cartões de visita
  const cartaoTras = bloco(3.6, 2.1, 0.06, 0.12, mat(AZUL, { roughness: 0.35 }));
  cartaoTras.position.set(-3.7, -0.15, -0.7);
  cartaoTras.rotation.set(-0.2, 0.35, 0.2);
  design.add(cartaoTras);
  flutuar(cartaoTras, 0.1, 0.7);

  const texCartao = textura(720, 420, (g, w, h) => {
    rr(g, 0, 0, w, h, 26, "#E9ECF1");
    circ(g, 110, 110, 46, "#6E8BFF");
    rr(g, 184, 84, 260, 24, 12, "#1B2029");
    rr(g, 184, 124, 170, 16, 8, "#9AA2AE");
    rr(g, 64, 296, 320, 14, 7, "#C4C9D2");
    rr(g, 64, 328, 230, 14, 7, "#C4C9D2");
  });
  const cartao = bloco(3.6, 2.1, 0.06, 0.12, mat(CLARO));
  const faceCartao = new THREE.Mesh(new THREE.PlaneGeometry(3.52, 2.04),
    new THREE.MeshStandardMaterial({ map: texCartao, roughness: 0.5, transparent: true }));
  faceCartao.position.z = 0.032;
  cartao.add(faceCartao);
  cartao.position.set(-3.4, -0.75, 0.6);
  cartao.rotation.set(-0.15, 0.42, -0.1);
  design.add(cartao);
  flutuar(cartao, 0.14, 0.9);

  // Telemóvel com um post no ecrã
  const texTel = textura(380, 760, (g, w, h) => {
    rr(g, 0, 0, w, h, 30, "#E9ECF1");
    circ(g, 44, 44, 18, "#6E8BFF");
    rr(g, 74, 34, 140, 18, 9, "#1B2029");
    rr(g, 0, 84, w, 340, 0, "#6E8BFF");
    circ(g, w / 2, 254, 100, "#E9ECF1");
    circ(g, w / 2, 254, 46, "#1B2029");
    rr(g, 30, 456, 290, 20, 10, "#1B2029");
    rr(g, 30, 490, 210, 20, 10, "#C4C9D2");
    rr(g, 30, 550, 130, 52, 26, "#6E8BFF");
  });
  const telemovel = bloco(1.9, 3.8, 0.22, 0.28, mat(ESCURO, { roughness: 0.3, metalness: 0.5 }));
  const ecra = new THREE.Mesh(new THREE.PlaneGeometry(1.72, 3.44), new THREE.MeshBasicMaterial({ map: texTel, transparent: true }));
  ecra.position.z = 0.115;
  telemovel.add(ecra);
  telemovel.position.set(0.1, 0, 0.3);
  telemovel.rotation.set(-0.06, -0.28, 0.05);
  design.add(telemovel);
  flutuar(telemovel, 0.12, 0.6);

  // Leque de cores
  const leque = new THREE.Group();
  [0x2a303a, 0x9aa2ae, CLARO, AZUL].forEach((cor, i) => {
    const amostra = bloco(0.62, 3.2, 0.05, 0.08, mat(cor, { roughness: 0.4 }));
    amostra.position.y = 1.6;
    const eixo = new THREE.Group();
    eixo.rotation.z = 0.55 - i * 0.36;
    eixo.position.z = i * 0.07;
    eixo.add(amostra);
    leque.add(eixo);
  });
  const pino = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.45, 24), mat(CLARO, { metalness: 0.6, roughness: 0.25 }));
  pino.rotation.x = Math.PI / 2;
  pino.position.z = 0.15;
  leque.add(pino);
  leque.position.set(3.9, -1.9, 0);
  leque.rotation.set(-0.1, -0.35, 0);
  design.add(leque);
  flutuar(leque, 0.1, 0.75);

  // Formas soltas para dar profundidade
  const toro = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.14, 24, 64), mat(AZUL, { metalness: 0.35, roughness: 0.25 }));
  toro.position.set(2.2, 2.0, -0.8);
  const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), new THREE.MeshBasicMaterial({ color: CLARO, wireframe: true, transparent: true, opacity: 0.6 }));
  ico.position.set(-1.7, 2.3, -1.4);
  const esfera = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 16), mat(CLARO, { roughness: 0.15, metalness: 0.2 }));
  esfera.position.set(1.6, -2.3, 1.1);
  design.add(toro, ico, esfera);
  flutuar(toro, 0.2, 1.1);
  flutuar(ico, 0.18, 0.9);
  flutuar(esfera, 0.16, 1.3);

  // =================================================================
  //  MODO IT
  // =================================================================
  const it = new THREE.Group();
  raiz.add(it);

  const grelha = new THREE.GridHelper(34, 34, VERDE, VERDE);
  grelha.material.transparent = true;
  grelha.material.opacity = 0.1;
  grelha.position.y = -2.7;
  it.add(grelha);

  // Router
  const router = new THREE.Group();
  router.add(bloco(2.6, 0.6, 1.4, 0.18, mat(VERDE, { roughness: 0.35 })));
  [-0.9, 0.9].forEach((x) => {
    const antena = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 12), mat(0x2a303a));
    antena.position.set(x, 0.85, -0.4);
    antena.rotation.z = x * -0.12;
    router.add(antena);
  });
  [-0.8, -0.5, -0.2].forEach((x) => {
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: ESCURO }));
    led.position.set(x, 0, 0.71);
    router.add(led);
  });
  router.position.set(0, -1.3, 0);
  it.add(router);

  // Ondas de Wi-Fi
  const ondas = [0.55, 0.95, 1.35].map((r, i) => {
    const arco = Math.PI * 0.55;
    const o = new THREE.Mesh(new THREE.TorusGeometry(r, 0.05, 8, 48, arco),
      new THREE.MeshBasicMaterial({ color: CLARO, transparent: true, opacity: 0.9 }));
    o.rotation.z = (Math.PI - arco) / 2;
    o.position.set(0, -0.6, 0);
    it.add(o);
    return { o, i };
  });

  // Aparelhos
  const texEcra = (cor) => textura(256, 160, (g, w, h) => {
    rr(g, 0, 0, w, h, 10, "#161B22");
    rr(g, 20, 26, 120, 14, 7, cor);
    rr(g, 20, 52, 180, 12, 6, "#5C6675");
    rr(g, 20, 74, 150, 12, 6, "#5C6675");
    rr(g, 20, 110, 70, 26, 13, cor);
  });
  const materialAparelho = mat(GRAF, { roughness: 0.5, metalness: 0.2 });

  const monitor = new THREE.Group();
  const corpoMonitor = bloco(2.3, 1.45, 0.12, 0.08, materialAparelho);
  const ecraMonitor = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.28), new THREE.MeshBasicMaterial({ map: texEcra("#3CC8B4") }));
  ecraMonitor.position.z = 0.062;
  corpoMonitor.add(ecraMonitor);
  const pe = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.1), materialAparelho);
  pe.position.y = -0.95;
  const base = bloco(0.9, 0.08, 0.5, 0.03, materialAparelho);
  base.position.y = -1.2;
  monitor.add(corpoMonitor, pe, base);
  monitor.position.set(-4.3, 1.0, -0.6);
  monitor.rotation.y = 0.35;

  const portatil = new THREE.Group();
  const teclado = bloco(2.0, 0.08, 1.3, 0.04, materialAparelho);
  const tampa = new THREE.Group();
  const corpoTampa = bloco(2.0, 1.3, 0.06, 0.05, materialAparelho);
  corpoTampa.position.y = 0.65;
  const ecraPortatil = new THREE.Mesh(new THREE.PlaneGeometry(1.84, 1.14), new THREE.MeshBasicMaterial({ map: texEcra("#6E8BFF") }));
  ecraPortatil.position.set(0, 0.65, 0.032);
  tampa.add(corpoTampa, ecraPortatil);
  tampa.position.z = -0.62;
  tampa.rotation.x = -0.25;
  portatil.add(teclado, tampa);
  portatil.position.set(-3.5, -2.0, 1.2);
  portatil.rotation.y = 0.45;

  const impressora = new THREE.Group();
  impressora.add(bloco(1.8, 0.8, 1.2, 0.12, materialAparelho));
  const papel = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.5, 0.02), mat(CLARO));
  papel.position.set(0, 0.6, -0.3);
  papel.rotation.x = -0.25;
  const bandeja = bloco(1.3, 0.06, 0.5, 0.02, mat(0x5c6675));
  bandeja.position.set(0, -0.15, 0.75);
  impressora.add(papel, bandeja);
  impressora.position.set(4.3, 1.0, -0.6);
  impressora.rotation.y = -0.4;

  const telIT = new THREE.Group();
  const corpoTelIT = bloco(0.95, 1.75, 0.1, 0.14, materialAparelho);
  const ecraTelIT = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 1.55), new THREE.MeshBasicMaterial({ map: texEcra("#3CC8B4") }));
  ecraTelIT.position.z = 0.052;
  corpoTelIT.add(ecraTelIT);
  telIT.add(corpoTelIT);
  telIT.position.set(3.8, -1.7, 1.1);
  telIT.rotation.set(-0.1, -0.45, 0.05);

  const aparelhos = [monitor, portatil, impressora, telIT];
  aparelhos.forEach((a) => { it.add(a); flutuar(a, 0.08, 0.7); });

  // Visto (✓) por cima de cada aparelho
  const texVisto = textura(128, 128, (g) => {
    circ(g, 64, 64, 60, "#3CC8B4");
    g.strokeStyle = "#0B0E14"; g.lineWidth = 14; g.lineCap = "round"; g.lineJoin = "round";
    g.beginPath(); g.moveTo(36, 66); g.lineTo(56, 86); g.lineTo(94, 44); g.stroke();
  });
  const vistos = aparelhos.map((a, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texVisto, transparent: true }));
    s.scale.setScalar(0.5);
    s.position.copy(a.position).add(new THREE.Vector3(i % 2 ? -0.9 : 0.9, 1.0, 0.3));
    it.add(s);
    return { s, y: s.position.y, fase: i };
  });

  // Ligações e dados a circular
  const origem = new THREE.Vector3(0, -1.0, 0.2);
  const pulsos = [];
  aparelhos.forEach((a, i) => {
    const destino = a.position.clone();
    const meio = origem.clone().lerp(destino, 0.5).add(new THREE.Vector3(0, 1.2, 0.6));
    const cabo = new THREE.QuadraticBezierCurve3(origem, meio, destino);
    it.add(new THREE.Mesh(new THREE.TubeGeometry(cabo, 64, 0.022, 6),
      new THREE.MeshBasicMaterial({ color: VERDE, transparent: true, opacity: 0.35 })));
    for (let k = 0; k < 2; k++) {
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 8), new THREE.MeshBasicMaterial({ color: VERDE }));
      it.add(p);
      pulsos.push({ p, cabo, desvio: i * 0.23 + k * 0.5, ida: (i + k) % 2 === 0 });
    }
  });

  // Terminal
  const texTerminal = textura(640, 330, (g, w, h) => {
    rr(g, 0, 0, w, h, 22, "#07090C");
    g.strokeStyle = "#272D38"; g.lineWidth = 4; g.beginPath(); g.roundRect(2, 2, w - 4, h - 4, 20); g.stroke();
    ["#3A4252", "#3A4252", "#3A4252"].forEach((c, i) => circ(g, 40 + i * 34, 40, 11, c));
    g.font = "500 38px ui-monospace, Menlo, Consolas, monospace";
    g.fillStyle = "#3CC8B4"; g.fillText("$ verificar rede", 40, 130);
    g.fillStyle = "#E9ECF1"; g.fillText("✓ wi-fi estável", 40, 200); g.fillText("✓ cópias feitas", 40, 268);
  });
  const terminal = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.55), new THREE.MeshBasicMaterial({ map: texTerminal, transparent: true }));
  terminal.position.set(-0.4, 2.15, -1.6);
  it.add(terminal);
  flutuar(terminal, 0.08, 0.5);

  // =================================================================
  //  TROCA DE MODO, RATO, TAMANHO E ANIMAÇÃO
  // =================================================================
  const grupos = { design, it };
  const modoAtual = () => (document.documentElement.dataset.modo === "it" ? "it" : "design");
  let alvo = modoAtual();
  const estado = { design: alvo === "design" ? 1 : 0, it: alvo === "it" ? 1 : 0 };
  new MutationObserver(() => { alvo = modoAtual(); acordar(); })
    .observe(document.documentElement, { attributes: true, attributeFilter: ["data-modo"] });

  const rato = { x: 0, y: 0 }, suave = { x: 0, y: 0 };
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    rato.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    rato.y = ((e.clientY - r.top) / r.height) * 2 - 1;
  });
  hero.addEventListener("pointerleave", () => { rato.x = 0; rato.y = 0; });

  const ajustar = () => {
    const w = caixa.clientWidth, h = caixa.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    // Afasta a câmara em ecrãs estreitos para tudo caber
    const meiaAltura = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
    camara.position.set(0, 0.2, Math.max(3.0 / meiaAltura, 6.1 / (meiaAltura * camara.aspect)));
    camara.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(ajustar);
  ro.observe(caixa);
  ajustar();

  const azul = new THREE.Color(AZUL), verde = new THREE.Color(VERDE);
  const suavizar = (t) => t * t * (3 - 2 * t);
  const relogio = new THREE.Clock();
  let visivel = true, aCorrer = false;

  const passo = () => {
    if (!visivel || document.hidden) { aCorrer = false; return; }
    aCorrer = true;
    const dt = Math.min(relogio.getDelta(), 0.05);
    const t = relogio.elapsedTime;

    // troca de modo: o grupo ativo cresce e roda para a frente
    for (const k of ["design", "it"]) {
      estado[k] += ((k === alvo ? 1 : 0) - estado[k]) * Math.min(1, dt * 4.5);
      const e = suavizar(Math.max(0, Math.min(1, estado[k])));
      const g = grupos[k];
      g.visible = e > 0.01;
      g.scale.setScalar(0.55 + 0.45 * e);
      g.rotation.y = (1 - e) * (k === "design" ? -1.1 : 1.1);
      g.position.y = (1 - e) * -1.2;
    }
    luzCor.color.lerpColors(azul, verde, suavizar(estado.it));

    // rato: a cena inclina-se um pouco
    suave.x += (rato.x - suave.x) * Math.min(1, dt * 3);
    suave.y += (rato.y - suave.y) * Math.min(1, dt * 3);
    raiz.rotation.y = suave.x * 0.22 + Math.sin(t * 0.25) * 0.04;
    raiz.rotation.x = suave.y * 0.1;

    for (const f of flutuantes) {
      f.obj.position.y = f.y + Math.sin(t * f.vel + f.fase) * f.amp;
      f.obj.rotation.z = f.rz + Math.sin(t * f.vel * 0.7 + f.fase) * 0.03;
    }
    toro.rotation.x += dt * 0.6; toro.rotation.y += dt * 0.4;
    ico.rotation.x += dt * 0.25; ico.rotation.y += dt * 0.35;

    ondas.forEach(({ o, i }) => { o.material.opacity = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * 3 - i * 0.9)); });
    vistos.forEach((v) => { v.s.position.y = v.y + Math.sin(t * 1.4 + v.fase) * 0.06; });
    pulsos.forEach((p) => {
      let u = (t * 0.32 + p.desvio) % 1;
      if (!p.ida) u = 1 - u;
      p.p.position.copy(p.cabo.getPointAt(u));
    });

    renderer.render(cena, camara);
    requestAnimationFrame(passo);
  };
  const acordar = () => { if (!aCorrer && visivel && !document.hidden) { relogio.getDelta(); requestAnimationFrame(passo); } };

  new IntersectionObserver((entradas) => { visivel = entradas[0].isIntersecting; acordar(); }).observe(hero);
  document.addEventListener("visibilitychange", acordar);

  hero.classList.add("tem-3d");
  acordar();
}
