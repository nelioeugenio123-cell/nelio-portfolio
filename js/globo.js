// =====================================================================
//  GLOBO DE PARTÍCULAS (Three.js)
//  Uma esfera de pontos, Moçambique marcado em destaque e linhas
//  que saem de Maputo para outras cidades, com um pulso a viajar.
//  Arrasta para rodar. Só arranca quando a secção aparece no ecrã.
// =====================================================================
import * as THREE from "three";

const caixa = document.getElementById("globo");
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

const temWebGL = () => {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch (e) { return false; }
};

function desenhoParado() {
  caixa.innerHTML = `<svg class="sem3d" viewBox="0 0 400 400"><defs><radialGradient id="gl" cx="40%" cy="35%"><stop offset="0" stop-color="#3CC8B4" stop-opacity=".5"/><stop offset="1" stop-color="#3CC8B4" stop-opacity=".05"/></radialGradient></defs>
  <circle cx="200" cy="200" r="150" fill="url(#gl)"/><circle cx="200" cy="200" r="150" fill="none" stroke="#3CC8B4" stroke-opacity=".4"/>
  <circle cx="236" cy="262" r="7" fill="#F2B33D"/></svg>`;
}

// latitude/longitude → ponto na esfera
const ponto = (lat, lon, r) => {
  const f = (90 - lat) * Math.PI / 180, t = (lon + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(f) * Math.cos(t), r * Math.cos(f), r * Math.sin(f) * Math.sin(t));
};

function iniciar() {
  const movel = innerWidth < 760 || matchMedia("(hover: none)").matches;
  const css = getComputedStyle(caixa) /* cores da faixa (fica escura nos dois temas) */;
  const corAcento = () => new THREE.Color(css.getPropertyValue("--acento").trim() || "#6E8BFF");
  // Maputo e as linhas que saem dele brilham a vermelho neon ("é daqui que eu trabalho")
  const NEON = new THREE.Color("#FF2E4D");

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(movel ? 1 : Math.min(devicePixelRatio || 1, 2));
  caixa.appendChild(renderer.domElement);
  const cena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camara.position.set(0, 0, 7.2);

  const globo = new THREE.Group();
  globo.rotation.x = 0.35;
  cena.add(globo);
  const R = 1.9;

  // ---------- esfera de partículas (espiral de Fibonacci, com "pelo" à volta) ----------
  const N = movel ? 3500 : 6500, pos = new Float32Array(N * 3), cor = new Float32Array(N * 3), vermelho = new Uint8Array(N);
  const base = corAcento(), branco = new THREE.Color("#E9ECF1");
  const moz = ponto(-18.7, 35.5, 1); // centro de Moçambique
  for (let i = 0; i < N; i++) {
    // ponto ao acaso na esfera (sem padrão de grelha), alguns soltos para fora
    const y = Math.random() * 2 - 1, raio = Math.sqrt(1 - y * y), th = Math.random() * Math.PI * 2;
    const v = new THREE.Vector3(Math.cos(th) * raio, y, Math.sin(th) * raio);
    const fofo = i % 5 === 0 ? 1 + Math.random() ** 2 * 0.12 : 1 + (Math.random() - 0.5) * 0.02;
    v.multiplyScalar(R * fofo);
    pos.set([v.x, v.y, v.z], i * 3);
    // pontos perto de Moçambique ficam a vermelho
    const perto = v.clone().normalize().angleTo(moz);
    vermelho[i] = perto < 0.16 ? 1 : 0;
    const c = vermelho[i] ? NEON : base.clone().lerp(branco, Math.random() * 0.35);
    cor.set([c.r, c.g, c.b], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(cor, 3));
  const pontos = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.05, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false }));
  globo.add(pontos);

  // núcleo escuro para esconder os pontos de trás
  globo.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 48, 48), new THREE.MeshBasicMaterial({ color: 0x080b10, transparent: true, opacity: 0.82 })));
  // brilho à volta
  const halo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 48, 48), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.BackSide, uniforms: { c: { value: base } },
    vertexShader: "varying vec3 n; void main(){ n = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "uniform vec3 c; varying vec3 n; void main(){ float i = pow(0.62 - dot(n, vec3(0,0,1.)), 3.); gl_FragColor = vec4(c, i*0.9); }"
  }));
  cena.add(halo);

  // ---------- Maputo e as linhas para outras cidades ----------
  const maputo = ponto(-25.97, 32.57, R);
  const marca = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), new THREE.MeshBasicMaterial({ color: NEON }));
  marca.position.copy(maputo);
  globo.add(marca);
  // brilho neon à volta do ponto
  const brilho = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16),
    new THREE.MeshBasicMaterial({ color: NEON, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false }));
  brilho.position.copy(maputo);
  globo.add(brilho);
  const onda = new THREE.Mesh(new THREE.RingGeometry(0.07, 0.09, 40), new THREE.MeshBasicMaterial({ color: NEON, transparent: true, side: THREE.DoubleSide }));
  onda.position.copy(maputo.clone().multiplyScalar(1.002));
  onda.lookAt(maputo.clone().multiplyScalar(2));
  globo.add(onda);

  const destinos = [[38.72, -9.14], [-23.55, -46.63], [51.5, -0.12], [25.2, 55.27], [-26.2, 28.04], [-1.29, 36.82], [6.52, 3.38], [-33.92, 18.42]];
  const matFio = new THREE.MeshBasicMaterial({ color: NEON, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  const matBrilho = new THREE.MeshBasicMaterial({ color: NEON, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
  const linhas = destinos.map(([la, lo], k) => {
    const fim = ponto(la, lo, R);
    const meio = maputo.clone().add(fim).multiplyScalar(0.5);
    meio.setLength(R + maputo.distanceTo(fim) * 0.42);
    const curva = new THREE.QuadraticBezierCurve3(maputo, meio, fim);
    // tubo fino (o fio) e tubo largo e transparente (o brilho neon)
    globo.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 48, 0.007, 5), matFio));
    globo.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 48, 0.024, 6), matBrilho));
    const pulso = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffd6dc }));
    globo.add(pulso);
    const alvo = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), new THREE.MeshBasicMaterial({ color: base }));
    alvo.position.copy(fim);
    globo.add(alvo);
    return { curva, pulso, alvo, atraso: k * 0.37 };
  });

  // ---------- satélite em órbita ----------
  const orbita = new THREE.Group();
  orbita.rotation.set(1.1, 0, 0.5);
  cena.add(orbita);
  const anel = new THREE.Mesh(new THREE.TorusGeometry(R * 1.32, 0.004, 6, 160), new THREE.MeshBasicMaterial({ color: 0xe9ecf1, transparent: true, opacity: 0.35 }));
  orbita.add(anel);
  const sat = new THREE.Mesh(new THREE.SphereGeometry(0.075, 20, 20), new THREE.MeshBasicMaterial({ color: 0xe9ecf1 }));
  orbita.add(sat);

  // ---------- cor muda com o modo Design / IT ----------
  const pintar = () => {
    const c = corAcento();
    for (let i = 0; i < N; i++) {
      if (vermelho[i]) continue;
      const m = c.clone().lerp(branco, Math.random() * 0.35);
      cor.set([m.r, m.g, m.b], i * 3);
    }
    geo.attributes.color.needsUpdate = true;
    halo.material.uniforms.c.value = c;
    linhas.forEach((l) => { l.alvo.material.color = c; });
  };
  new MutationObserver(() => requestAnimationFrame(pintar)).observe(document.documentElement, { attributes: true, attributeFilter: ["data-modo", "data-tema"] });

  // ---------- arrastar para rodar ----------
  let arrastar = false, ux = 0, uy = 0, velY = 0, velX = 0;
  const el = renderer.domElement;
  el.style.touchAction = "pan-y";
  el.addEventListener("pointerdown", (e) => { arrastar = true; ux = e.clientX; uy = e.clientY; caixa.style.cursor = "grabbing"; });
  addEventListener("pointerup", () => { arrastar = false; caixa.style.cursor = ""; });
  addEventListener("pointermove", (e) => {
    if (!arrastar) return;
    velY = (e.clientX - ux) * 0.005; velX = (e.clientY - uy) * 0.003;
    globo.rotation.y += velY; globo.rotation.x = Math.max(-0.6, Math.min(1, globo.rotation.x + velX));
    ux = e.clientX; uy = e.clientY;
  });

  // Começa com Moçambique virado para quem vê
  globo.rotation.y = -Math.atan2(maputo.x, maputo.z) + 0.5;

  const ajustar = () => {
    const w = caixa.clientWidth, h = caixa.clientHeight || w;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
  };
  new ResizeObserver(ajustar).observe(caixa);
  ajustar();

  let visivel = true;
  new IntersectionObserver((en) => { visivel = en[0].isIntersecting; }).observe(caixa);
  const relogio = new THREE.Clock();
  let ultimoQuadro = 0;
  const quadro = (agora = 0) => {
    requestAnimationFrame(quadro);
    if (!visivel || document.hidden) return;
    if (movel && agora - ultimoQuadro < 32) return; // telemóvel: 30 imagens por segundo
    ultimoQuadro = agora;
    const dt = Math.min(relogio.getDelta(), 0.05), t = relogio.elapsedTime;
    if (!menosMovimento) {
      if (!arrastar) { globo.rotation.y += 0.09 * dt + velY * 0.92; velY *= 0.92; }
      orbita.rotation.y += 0.35 * dt;
      sat.position.set(Math.cos(t * 0.6) * R * 1.32, Math.sin(t * 0.6) * R * 1.32, 0);
      linhas.forEach((l) => {
        const p = ((t * 0.32 + l.atraso) % 1.4) / 1.4 * 1.4;
        l.pulso.visible = p <= 1;
        if (p <= 1) l.pulso.position.copy(l.curva.getPoint(p));
      });
      const s = 1 + ((t * 0.8) % 1) * 2.4;
      onda.scale.setScalar(s);
      onda.material.opacity = 1 - (s - 1) / 2.4;
    } else {
      linhas.forEach((l) => { l.pulso.visible = false; });
      onda.visible = false;
    }
    renderer.render(cena, camara);
  };
  quadro();
}

// Arranca depois de tudo estar definido
if (caixa) {
  if (!temWebGL()) desenhoParado();
  else { try { iniciar(); } catch (e) { console.error(e); desenhoParado(); } }
}

