// =====================================================================
//  FORMAS DOS SERVIÇOS
//  Cada forma é desenhada num canvas 2D. As partículas (particulas.js)
//  usam estes desenhos como molde; sem 3D, o desenho aparece tal como é.
//  Ordem: nuvem, identidade, UX/UI, redes sociais, impressos, redes/Wi-Fi, sites
// =====================================================================

const traco = (c, w) => { c.lineWidth = w; c.lineCap = "round"; c.lineJoin = "round"; };
const retRedondo = (c, x, y, w, h, r) => {
  c.beginPath();
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
};

// Todos os desenhos ocupam um quadrado de 256 × 256
export const FORMAS = [
  // 0. nuvem (desenhada à parte nas partículas; aqui um círculo pontilhado)
  (c) => { traco(c, 10); c.setLineDash([2, 18]); c.beginPath(); c.arc(128, 128, 96, 0, Math.PI * 2); c.stroke(); c.setLineDash([]); },

  // 1. Identidade visual: curva de Bézier com os pontos de controlo e a caneta
  (c) => {
    traco(c, 12);
    c.beginPath(); c.moveTo(36, 190); c.bezierCurveTo(70, 60, 186, 60, 220, 190); c.stroke();
    traco(c, 5);
    c.beginPath(); c.moveTo(36, 190); c.lineTo(70, 70); c.moveTo(220, 190); c.lineTo(186, 70); c.stroke();
    [[36, 190], [220, 190]].forEach(([x, y]) => { c.fillRect(x - 13, y - 13, 26, 26); });
    [[70, 70], [186, 70]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 12, 0, Math.PI * 2); c.fill(); });
    // aparo da caneta no topo da curva
    c.beginPath(); c.moveTo(128, 64); c.lineTo(108, 108); c.lineTo(128, 140); c.lineTo(148, 108); c.closePath(); c.fill();
  },

  // 2. Design UX/UI: três ecrãs ligados por setas (um fluxo) e o cursor
  (c) => {
    traco(c, 8);
    [[18, 70], [98, 70], [178, 70]].forEach(([x, y], i) => {
      retRedondo(c, x, y, 60, 104, 10); c.stroke();
      c.fillRect(x + 10, y + 14, 40, 8);
      if (i === 1) c.fillRect(x + 10, y + 30, 40, 30); else { c.fillRect(x + 10, y + 32, 28, 6); c.fillRect(x + 10, y + 44, 36, 6); }
      retRedondo(c, x + 12, y + 78, 36, 14, 7); c.fill();
    });
    traco(c, 6);
    [[80, 122], [160, 122]].forEach(([x, y]) => {
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16, y); c.stroke();
      c.beginPath(); c.moveTo(x + 18, y); c.lineTo(x + 10, y - 7); c.lineTo(x + 10, y + 7); c.closePath(); c.fill();
    });
    // cursor
    c.beginPath(); c.moveTo(150, 168); c.lineTo(150, 222); c.lineTo(163, 209); c.lineTo(174, 232); c.lineTo(184, 227); c.lineTo(173, 205); c.lineTo(190, 204); c.closePath(); c.fill();
  },

  // 2. Redes sociais: telemóvel com uma publicação e um coração
  (c) => {
    traco(c, 11); retRedondo(c, 74, 22, 108, 212, 22); c.stroke();
    c.fillRect(92, 58, 72, 72);
    c.beginPath(); // coração
    c.moveTo(128, 196); c.bezierCurveTo(92, 172, 98, 146, 116, 148); c.bezierCurveTo(124, 149, 128, 156, 128, 160);
    c.bezierCurveTo(128, 156, 132, 149, 140, 148); c.bezierCurveTo(158, 146, 164, 172, 128, 196); c.fill();
    traco(c, 7); c.beginPath(); c.moveTo(112, 34); c.lineTo(144, 34); c.stroke();
  },

  // 3. Material impresso: dois cartões de visita sobrepostos
  (c) => {
    c.save(); c.translate(128, 128); c.rotate(-0.22);
    traco(c, 10); retRedondo(c, -98, -78, 170, 104, 12); c.stroke();
    c.restore();
    c.save(); c.translate(140, 150); c.rotate(0.12);
    retRedondo(c, -92, -58, 176, 108, 12); c.fill();
    c.globalCompositeOperation = "destination-out";
    c.fillRect(-70, -34, 40, 40); c.fillRect(-18, -30, 84, 12); c.fillRect(-18, -8, 60, 10); c.fillRect(-70, 22, 120, 10);
    c.restore();
  },

  // 4. Redes e suporte: Wi-Fi por cima de um router
  (c) => {
    traco(c, 13);
    [92, 62, 32].forEach((r) => { c.beginPath(); c.arc(128, 150, r, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); });
    c.beginPath(); c.arc(128, 150, 11, 0, Math.PI * 2); c.fill();
    retRedondo(c, 52, 182, 152, 46, 12); c.fill();
    c.globalCompositeOperation = "destination-out";
    [80, 104, 128].forEach((x) => { c.beginPath(); c.arc(x, 205, 7, 0, Math.PI * 2); c.fill(); });
    c.globalCompositeOperation = "source-over";
    traco(c, 8); c.beginPath(); c.moveTo(178, 182); c.lineTo(192, 160); c.stroke();
  },

  // 5. Sites: </> dentro de uma janela de navegador
  (c) => {
    traco(c, 10); retRedondo(c, 22, 44, 212, 168, 16); c.stroke();
    c.beginPath(); c.moveTo(22, 80); c.lineTo(234, 80); c.stroke();
    [44, 64, 84].forEach((x) => { c.beginPath(); c.arc(x, 62, 6, 0, Math.PI * 2); c.fill(); });
    traco(c, 13);
    c.beginPath(); c.moveTo(96, 112); c.lineTo(64, 146); c.lineTo(96, 180); c.stroke();
    c.beginPath(); c.moveTo(160, 112); c.lineTo(192, 146); c.lineTo(160, 180); c.stroke();
    c.beginPath(); c.moveTo(140, 104); c.lineTo(116, 188); c.stroke();
  }
];

// Desenha uma forma num canvas já existente (versão sem 3D)
export function desenhar(canvas, i, cor) {
  const c = canvas.getContext("2d"), s = canvas.width / 256;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, canvas.width, canvas.height);
  c.setTransform(s, 0, 0, s, 0, 0);
  c.fillStyle = c.strokeStyle = cor;
  c.globalCompositeOperation = "source-over";
  FORMAS[i](c);
}

// Devolve N pontos (x, y entre -1 e 1) espalhados por dentro do desenho
export function amostrar(i, N) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 256;
  const c = cv.getContext("2d");
  c.fillStyle = c.strokeStyle = "#fff";
  FORMAS[i](c);
  const d = c.getImageData(0, 0, 256, 256).data, cheios = [];
  for (let y = 0; y < 256; y += 2) for (let x = 0; x < 256; x += 2) if (d[(y * 256 + x) * 4 + 3] > 128) cheios.push(x, y);
  const out = new Float32Array(N * 2), n = cheios.length / 2;
  for (let k = 0; k < N; k++) {
    const j = (Math.random() * n) | 0;
    out[k * 2] = (cheios[j * 2] + Math.random() * 2 - 128) / 128;
    out[k * 2 + 1] = -(cheios[j * 2 + 1] + Math.random() * 2 - 128) / 128;
  }
  return out;
}
