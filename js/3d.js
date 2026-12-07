// =====================================================================
//  CARREGADOR DO 3D
//  O Three.js só é descarregado se o aparelho aguentar: com "poupança
//  de dados" ligada, pouca memória, processador fraco ou "reduzir
//  movimento", ficam os desenhos parados e a página fica mais leve.
// =====================================================================
const nav = navigator;
const poupar = !!(nav.connection && (nav.connection.saveData || /(^|-)2g$/.test(nav.connection.effectiveType || "")));
const fraco = (nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2);
const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
const webgl = (() => {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); }
  catch (e) { return false; }
})();

const pode3d = webgl && !poupar && !fraco;

// Cena do topo: com movimento e aparelho capaz
if (pode3d && !parado && document.getElementById("cena3d")) import("./cena3d.js").catch((e) => console.error(e));

// Globo: carrega só quando a secção se aproxima do ecrã
const globo = document.getElementById("globo");
if (globo) {
  if (!pode3d) {
    globo.innerHTML = `<svg class="sem3d" viewBox="0 0 400 400"><defs><radialGradient id="gl" cx="40%" cy="35%"><stop offset="0" stop-color="#6E8BFF" stop-opacity=".45"/><stop offset="1" stop-color="#6E8BFF" stop-opacity=".04"/></radialGradient></defs>
      <circle cx="200" cy="200" r="150" fill="url(#gl)"/><circle cx="200" cy="200" r="150" fill="none" stroke="#6E8BFF" stroke-opacity=".45"/>
      <ellipse cx="200" cy="200" rx="196" ry="70" fill="none" stroke="#E9ECF1" stroke-opacity=".3" transform="rotate(-24 200 200)"/>
      <circle cx="236" cy="262" r="7" fill="#F2B33D"/></svg>`;
  } else {
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { io.disconnect(); import("./globo.js").catch((e) => console.error(e)); }
    }, { rootMargin: "300px" });
    io.observe(globo);
  }
}

// Partículas da página Serviços
const morph = document.getElementById("morph-palco");
if (morph) {
  if (pode3d) {
    const io = new IntersectionObserver((en) => {
      if (en[0].isIntersecting) { io.disconnect(); import("./particulas.js").catch((e) => console.error(e)); }
    }, { rootMargin: "400px" });
    io.observe(morph);
  } else {
    // Sem 3D: o ícone do serviço ativo, desenhado em 2D
    import("./formas.js").then(({ desenhar }) => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 512;
      cv.className = "morph-2d";
      morph.appendChild(cv);
      const passos = [...document.querySelectorAll(".morph-passo")];
      let atual = -1;
      const ver = () => {
        const meio = innerHeight / 2;
        let i = 0;
        passos.forEach((p, k) => { if (p.getBoundingClientRect().top < meio) i = k; });
        passos.forEach((p, k) => p.classList.toggle("ativo", k === i));
        if (i !== atual) { atual = i; desenhar(cv, i + 1, getComputedStyle(document.documentElement).getPropertyValue("--acento").trim()); }
      };
      addEventListener("scroll", ver, { passive: true });
      ver();
    });
  }
}
