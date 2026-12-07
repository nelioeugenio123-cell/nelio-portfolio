// =====================================================================
//  PÊNDULO COM O "N" (fim da página Início)
//  O "N" balança preso a um fio. Cada vez que o fio atravessa a frase,
//  revela a frase seguinte. Dá para agarrar o "N" e atirá-lo.
// =====================================================================
(() => {
  const sec = document.getElementById("chamada");
  const n = document.getElementById("pend-n"), linha = document.getElementById("pend-linha"), fio = document.getElementById("pend-fio");
  const caixa = document.getElementById("pend-frase");
  if (!sec || !n || !caixa) return;
  const atual = caixa.querySelector(".atual"), nova = caixa.querySelector(".nova");
  const FRASES = ["Precisas de uma marca?", "Artes para o Instagram?", "Um catálogo online?", "Um site para o teu negócio?", "Fala comigo."];
  const ULTIMA = FRASES.length - 1;
  const pinta = (el, i) => { el.textContent = FRASES[i]; el.classList.toggle("destaque", i === ULTIMA); };
  let fi = 0; pinta(atual, 0);

  const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // geometria (coordenadas da secção). O ponto de suspensão fica acima da secção.
  let W = 0, P = 0, L = 0, cx = 0, bx = 0, by = 0, bw = 0, bh = 0, amp = 0.6, k = 3;
  const medir = () => {
    // mede só o texto (a caixa pode ser mais larga do que a frase)
    const intervalo = document.createRange(); intervalo.selectNodeContents(atual);
    const rs = sec.getBoundingClientRect(), rc = intervalo.getBoundingClientRect();
    W = rs.width; cx = W / 2;
    bx = rc.left - rs.left; by = rc.top - rs.top; bw = rc.width; bh = rc.height;
    P = W < 760 ? 320 : 520;
    const yc = P + by + bh / 2;
    amp = Math.min(1.15, Math.atan((bw / 2 + 60) / yc) + 0.08);
    // fio comprido o suficiente para o "N" passar sempre por baixo da frase
    L = (P + by + bh + 22) / Math.cos(amp);
    k = 9.8 / (L / 260); // período de cerca de 3 segundos
    const fundo = caixa.getBoundingClientRect().bottom - rs.top - parseFloat(caixa.style.marginBottom || 0) * 0;
    const espaco = Math.ceil(-P + L - Math.max(by + bh, fundo - 0) + 64 + 28);
    if (Math.abs(parseFloat(caixa.style.marginBottom || 0) - espaco) > 2) caixa.style.marginBottom = espaco + "px";
    fio.setAttribute("viewBox", `0 0 ${W} ${rs.height}`);
  };

  let th = -amp, v = 0, agarrado = false;
  const xLinha = (y) => cx + (y + P) * Math.tan(th);

  // troca da frase: a antiga sai quando o fio entra na frase,
  // a nova entra quando o fio acaba de a atravessar (nunca as duas ao mesmo tempo)
  let estado = "esq", entrada = "esq";
  nova.hidden = true;
  const lado = () => {
    const xT = xLinha(by) - bx, xB = xLinha(by + bh) - bx;
    if (xT < -8 && xB < -8) return "esq";
    if (xT > bw + 8 && xB > bw + 8) return "dir";
    return "dentro";
  };
  // quando o fio passa o meio da frase, a frase troca: a antiga desaparece
  // depressa e só depois entra a nova (nunca as duas sobrepostas)
  let trocou = false;
  const trocar = () => {
    atual.classList.add("saindo");
    setTimeout(() => { fi = (fi + 1) % FRASES.length; pinta(atual, fi); medir(); atual.classList.remove("saindo"); }, 160);
  };
  const atualizarFrase = () => {
    const l = lado();
    if (estado !== "dentro" && l === "dentro") { entrada = estado; trocou = false; }
    if (l === "dentro" && !trocou) {
      const xc = xLinha(by + bh / 2) - bx;
      if (entrada === "esq" ? xc > bw * 0.5 : xc < bw * 0.5) { trocou = true; trocar(); }
    }
    estado = l;
  };

  const desenhar = () => {
    const x = cx + L * Math.sin(th), y = -P + L * Math.cos(th);
    const x0 = xLinha(0);
    linha.setAttribute("x1", x0.toFixed(1)); linha.setAttribute("y1", "0");
    linha.setAttribute("x2", x.toFixed(1)); linha.setAttribute("y2", y.toFixed(1));
    n.style.transform = `translate(${(x - 32).toFixed(1)}px, ${(y - 4).toFixed(1)}px) rotate(${(-th * 180 / Math.PI).toFixed(2)}deg)`;
  };

  medir();
  new ResizeObserver(() => { medir(); desenhar(); }).observe(sec);

  if (menosMovimento) {
    th = amp; pinta(atual, ULTIMA); atual.textContent = "Tens um projeto? Fala comigo."; desenhar();
    return;
  }

  // agarrar e atirar
  let ultTh = 0, ultT = 0;
  const angDoPonteiro = (e) => {
    const r = sec.getBoundingClientRect();
    return Math.max(-1.3, Math.min(1.3, Math.atan2(e.clientX - r.left - cx, e.clientY - r.top + P)));
  };
  n.addEventListener("pointerdown", (e) => {
    agarrado = true; n.setPointerCapture(e.pointerId); n.classList.add("agarrado");
    ultTh = th; ultT = performance.now();
  });
  n.addEventListener("pointermove", (e) => {
    if (!agarrado) return;
    const agora = performance.now(), novoTh = angDoPonteiro(e);
    v = (novoTh - ultTh) / Math.max(0.016, (agora - ultT) / 1000);
    th = novoTh; ultTh = th; ultT = agora;
  });
  const largar = () => { agarrado = false; n.classList.remove("agarrado"); v = Math.max(-6, Math.min(6, v)); };
  n.addEventListener("pointerup", largar);
  n.addEventListener("pointercancel", largar);
  // teclado: Enter/espaço dá um empurrão
  n.addEventListener("click", (e) => { if (e.detail === 0) v += (th <= 0 ? 1 : -1) * 2.2; });

  let visivel = false, antes = performance.now();
  new IntersectionObserver((en) => { visivel = en[0].isIntersecting; }).observe(sec);
  const quadro = (t) => {
    requestAnimationFrame(quadro);
    const dt = Math.min(0.033, (t - antes) / 1000); antes = t;
    if (!visivel || document.hidden) return;
    if (!agarrado) {
      // física do pêndulo, com um "motor" suave que mantém a amplitude
      const E = 0.5 * v * v + k * (1 - Math.cos(th)), Ealvo = k * (1 - Math.cos(amp));
      const acel = -k * Math.sin(th) + 0.9 * (Ealvo - E) * v / Math.max(0.2, Ealvo);
      v += acel * dt; th += v * dt;
    }
    desenhar();
    atualizarFrase();
  };
  requestAnimationFrame(quadro);
})();
