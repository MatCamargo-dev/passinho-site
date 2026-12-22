// Passinho: os pontinhos do topo mostram em que parte da página você está, como nas páginas das histórias.
(() => {
  const passos = document.querySelectorAll(".passos a");
  const secoes = [...passos].map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (secoes.length && "IntersectionObserver" in window) {
    const marcar = (atual) => {
      passos.forEach((a, i) => {
        a.parentElement.classList.toggle("feito", i < atual);
        a.parentElement.classList.toggle("agora", i === atual);
        if (i === atual) a.setAttribute("aria-current", "step"); else a.removeAttribute("aria-current");
      });
    };
    const visiveis = new Set();
    const obs = new IntersectionObserver((entradas) => {
      for (const e of entradas) e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target);
      const idx = secoes.findIndex((s) => visiveis.has(s));
      if (idx >= 0) marcar(idx);
    }, { rootMargin: "-45% 0px -50% 0px" });
    secoes.forEach((s) => obs.observe(s));
    marcar(0);
  }

  // Lista de espera: ao abrir, o cursor já vai para o e-mail.
  document.querySelectorAll("details.espera").forEach((d) => {
    d.addEventListener("toggle", () => { if (d.open) d.querySelector("input[type=email]")?.focus({ preventScroll: true }); });
  });

  // Pedido: mostra só os personagens do gênero escolhido.
  const form = document.querySelector(".form-pedido");
  if (form) {
    const filtrar = () => {
      const g = form.querySelector("input[name=GENERO]:checked")?.value;
      form.querySelectorAll(".opcao-aparencia").forEach((el) => {
        const esconder = Boolean(g && el.dataset.genero && el.dataset.genero !== g);
        el.hidden = esconder;
        const r = el.querySelector("input");
        if (esconder && r.checked) r.checked = false;
      });
    };
    form.addEventListener("change", (e) => { if (e.target.name === "GENERO") filtrar(); });
    filtrar();
  }
})();
