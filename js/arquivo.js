// =====================================================================
//  ARQUIVO VISUAL (página Trabalhos)
//  A palavra "Arquivo" fica parada no ecrã enquanto desces; as artes dos
//  projetos saem do centro e espalham-se à volta dela, rodadas, e no fim
//  afastam-se devagar. Só mexe enquanto a secção está à vista.
//  Com "reduzir movimento", as artes ficam logo no sítio e nada se mexe.
// =====================================================================
{
  const sec = document.getElementById("arquivo");
  const C = window.CONTEUDO;
  if (sec && C) {
    const palco = sec.querySelector(".arquivo-palco");
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const movel = innerWidth <= 760;

    // Uma arte de cada projeto, à vez, até chegar ao número que cabe no ecrã
    const listas = C.projetos.map((p) => (p.imagens || []).slice());
    const artes = [];
    for (let volta = 0; artes.length < (movel ? 8 : 10) && volta < 6; volta++)
      listas.forEach((l) => { if (l[volta] && artes.length < (movel ? 8 : 10)) artes.push(l[volta]); });

    // Onde cada arte acaba (em % do palco, a partir do centro) e quanto roda
    const SITIOS = [[-36, -30, -7], [-11, -37, 5], [15, -33, -4], [37, -25, 8], [-41, 3, 6],
                    [41, 6, -6], [-40, 31, -5], [-21, 38, 4], [21, 37, 7], [42, 30, -3]];
    const SITIOS_MOVEL = [[-30, -31, -6], [4, -36, 5], [30, -27, -4], [-36, -9, 6], [36, -8, -5], [-26, 30, 4], [2, 36, -6], [30, 29, 5]];
    const sitios = movel ? SITIOS_MOVEL : SITIOS;

    const leve = (src) => { const m = /^img\/([^/]+)\.(jpe?g|png)$/i.exec(src); return m ? `img/mini/${m[1]}.webp` : src; };
    const imgs = artes.map((src, i) => {
      const im = document.createElement("img");
      im.className = "arquivo-arte";
      im.src = leve(src); im.dataset.orig = src;
      im.alt = ""; im.loading = "lazy"; im.decoding = "async";
      im.style.zIndex = i % 3 === 0 ? 3 : 1;
      palco.appendChild(im);
      return im;
    });

    const pos = (p) => {
      const W = palco.clientWidth, H = palco.clientHeight;
      const t = Math.min(1, Math.max(0, (p - 0.04) / 0.5)), e = 1 - (1 - t) ** 3;       // espalhar
      const fim = Math.max(0, (p - 0.62) / 0.38);                                       // afastar no fim
      imgs.forEach((im, i) => {
        const [x, y, r] = sitios[i % sitios.length];
        const longe = 1 + fim * 0.22, sobe = fim * (40 + (i % 3) * 30);
        const tx = (x / 100) * W * e * longe, ty = (y / 100) * H * e * longe - sobe;
        im.style.transform = `translate(-50%,-50%) translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) rotate(${(r * e).toFixed(2)}deg) scale(${(0.3 + 0.7 * e).toFixed(3)})`;
        im.style.opacity = Math.min(1, e * 1.6).toFixed(3);
      });
      palco.style.setProperty("--p", e.toFixed(3));
    };

    if (parado) { sec.classList.add("parado"); pos(0.6); }
    else {
      let pedido = 0, visivel = false;
      const medir = () => {
        pedido = 0;
        const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
        pos(Math.min(1, Math.max(0, -r.top / (total || 1))));
      };
      const pedir = () => { if (visivel && !pedido) pedido = requestAnimationFrame(medir); };
      new IntersectionObserver((es) => { visivel = es[0].isIntersecting; pedir(); }).observe(sec);
      addEventListener("scroll", pedir, { passive: true });
      addEventListener("resize", pedir);
      pos(0);
    }
  }
}
