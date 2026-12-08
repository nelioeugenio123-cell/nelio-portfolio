// =====================================================================
//  PARTÍCULAS QUE MUDAM DE FORMA (página Serviços)
//  Uma nuvem de pontos transforma-se no ícone de cada serviço à medida
//  que a pessoa desce a página. O rato inclina e espalha um pouco os pontos.
// =====================================================================
import * as THREE from "three";
import { amostrar, FORMAS } from "./formas.js";

const palco = document.getElementById("morph-palco");
const passos = [...document.querySelectorAll(".morph-passo")];
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (palco && passos.length) iniciar();

function iniciar() {
  const movel = innerWidth < 760 || matchMedia("(hover: none)").matches;
  const N = movel ? 2200 : 5000;
  const css = getComputedStyle(palco) /* cores da faixa (fica escura nos dois temas) */;
  const acento = () => new THREE.Color(css.getPropertyValue("--acento").trim() || "#6E8BFF");

  // moldes: 0 = nuvem esférica, 1..5 = desenhos dos serviços
  const moldes = [];
  const nuvem = new Float32Array(N * 3);
  for (let k = 0; k < N; k++) {
    const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, r = 1.05 * Math.cbrt(Math.random()) ** 0.4;
    const s = Math.sqrt(1 - u * u);
    nuvem.set([Math.cos(t) * s * r, u * r, Math.sin(t) * s * r], k * 3);
  }
  moldes.push(nuvem);
  for (let i = 1; i < FORMAS.length; i++) {
    const p2 = amostrar(i, N), p3 = new Float32Array(N * 3);
    for (let k = 0; k < N; k++) p3.set([p2[k * 2], p2[k * 2 + 1], (Math.random() - 0.5) * 0.18], k * 3);
    moldes.push(p3);
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(movel ? 1 : Math.min(devicePixelRatio || 1, 2));
  palco.appendChild(renderer.domElement);
  const cena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camara.position.z = 4.4;

  const pos = new Float32Array(moldes[0]), cor = new Float32Array(N * 3);
  const brilho = new Float32Array(N).map(() => Math.random());
  const pintar = () => {
    const a = acento(), b = new THREE.Color("#E9ECF1");
    for (let k = 0; k < N; k++) { const m = a.clone().lerp(b, brilho[k] * 0.55); cor.set([m.r, m.g, m.b], k * 3); }
    geo.attributes.color.needsUpdate = true;
  };
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(cor, 3));
  const pontos = new THREE.Points(geo, new THREE.PointsMaterial({ size: movel ? 0.036 : 0.022, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false }));
  const grupo = new THREE.Group();
  grupo.add(pontos);
  cena.add(grupo);
  pintar();
  new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ["data-modo", "data-tema"] });

  // pequeno atraso por partícula, para a transformação parecer uma onda
  const atraso = new Float32Array(N).map(() => Math.random() * 0.35);
  const ruido = new Float32Array(N * 3).map(() => Math.random() * Math.PI * 2);

  // progresso do scroll: -1 antes do 1.º passo; 0..n-1 entre passos
  const progresso = () => {
    const meio = innerHeight * 0.5;
    const tops = passos.map((p) => { const r = p.getBoundingClientRect(); return r.top + r.height * 0.5; });
    if (meio <= tops[0]) return Math.max(-1, -1 + (meio - (tops[0] - innerHeight * 0.6)) / (innerHeight * 0.6));
    for (let i = 0; i < tops.length - 1; i++) {
      if (meio < tops[i + 1]) return i + (meio - tops[i]) / (tops[i + 1] - tops[i]);
    }
    return tops.length - 1;
  };
  const marcar = (p) => {
    const ativo = Math.round(Math.max(0, p));
    passos.forEach((el, i) => el.classList.toggle("ativo", p > -0.5 && i === ativo));
  };

  let rx = 0, ry = 0, alvoX = 0, alvoY = 0;
  addEventListener("pointermove", (e) => { alvoY = (e.clientX / innerWidth - 0.5) * 0.6; alvoX = (e.clientY / innerHeight - 0.5) * 0.35; }, { passive: true });

  const ajustar = () => {
    const w = palco.clientWidth, h = palco.clientHeight;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    camara.position.z = w / h < 1 ? 4.4 / (w / h) * 0.9 : 4.4;
    camara.updateProjectionMatrix();
  };
  new ResizeObserver(ajustar).observe(palco);
  ajustar();

  const suave = (x) => x * x * (3 - 2 * x);
  let visivel = true;
  new IntersectionObserver((en) => { visivel = en[0].isIntersecting; }).observe(palco);
  const relogio = new THREE.Clock();
  let giro = 0, antes = 0, ultimoQ = -99;
  let ultimoQuadro = 0;
  const quadro = (agora = 0) => {
    requestAnimationFrame(quadro);
    if (!visivel || document.hidden) return;
    if (movel && agora - ultimoQuadro < 32) return; // telemóvel: 30 imagens por segundo
    ultimoQuadro = agora;
    const t = relogio.getElapsedTime(), dt = Math.min(0.05, t - antes); antes = t;
    const p = progresso();
    marcar(p);
    const q = p + 1; // 0 = nuvem
    const a = Math.max(0, Math.min(moldes.length - 1, Math.floor(q)));
    const b = Math.min(moldes.length - 1, a + 1), f = q - a;
    const A = moldes[a], B = moldes[b];
    // no telemóvel os pontos não tremem: só se recalculam quando o scroll muda a forma
    const tremer = menosMovimento || movel ? 0 : 0.012;
    const mudou = Math.abs(q - ultimoQ) > 0.0005 || tremer > 0;
    ultimoQ = q;
    if (mudou) for (let k = 0; k < N; k++) {
      const fk = suave(Math.max(0, Math.min(1, (f - atraso[k]) / 0.65)));
      // a meio da transformação os pontos espalham-se um pouco
      const sopro = Math.sin(fk * Math.PI) * 0.35;
      for (let d = 0; d < 3; d++) {
        const j = k * 3 + d;
        const v = A[j] + (B[j] - A[j]) * fk;
        pos[j] = v + Math.sin(ruido[j] + t * 1.3) * (tremer + sopro * 0.25);
      }
    }
    if (mudou) geo.attributes.position.needsUpdate = true;
    if (!menosMovimento) {
      rx += (alvoX - rx) * 0.05; ry += (alvoY - ry) * 0.05;
      // a nuvem gira; quando vira ícone, volta a ficar de frente
      const fecho = Math.max(0, Math.min(1, q));
      giro += 0.3 * (1 - fecho) * dt;
      giro += (Math.round(giro / (Math.PI * 2)) * Math.PI * 2 - giro) * fecho * 0.08;
      grupo.rotation.set(rx, ry + giro + Math.sin(t * 0.4) * 0.12 * fecho, 0);
    }
    renderer.render(cena, camara);
  };
  quadro();
  palco.classList.add("tem-3d");
}
