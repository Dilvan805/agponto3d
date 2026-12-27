/* ==========================================================================
   AGponto3D — Interações leves em JavaScript puro (sem dependências)
   ========================================================================== */
(function () {
  "use strict";

  const WA_NUMBER = "5577991553091";
  const WA_MESSAGE = "Olá, quero um orçamento de impressão 3D";
  const WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Garantir que todo link marcado com [data-wa] use a mensagem padrão exata */
  document.querySelectorAll("[data-wa]").forEach((el) => {
    el.setAttribute("href", WA_URL);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  /* 2. Cabeçalho fixo com fundo glass ao rolar */
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  updateHeader();

  /* 3. Parallax suave no banner principal */
  const heroMedia = document.getElementById("hero-media");
  const heroSection = document.getElementById("inicio");
  let ticking = false;

  const updateParallax = () => {
    ticking = false;
    updateHeader();
    if (!heroMedia || !heroSection || prefersReduced) return;
    const rect = heroSection.getBoundingClientRect();
    if (rect.bottom < 0) return;
    const offset = Math.min(Math.max(window.scrollY, 0), rect.height);
    heroMedia.style.transform = `translate3d(0, ${(offset * 0.24).toFixed(1)}px, 0)`;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    },
    { passive: true }
  );

  /* 4. Menu mobile */
  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");

  const closeDrawer = () => {
    if (!drawer || !menuBtn) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Abrir menu");
  };

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      drawer.setAttribute("aria-hidden", String(!open));
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 920) closeDrawer();
    });
  }

  /* 5. Scroll reveal com IntersectionObserver */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* 6. Filtro do catálogo */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      productCards.forEach((card) => {
        const show = cat === "todos" || card.dataset.category === cat;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* 7. Simulador rápido de atacado (mesmos valores exatos da tabela) */
  const qtyRange = document.getElementById("calc-range");
  const qtyOut = document.getElementById("calc-qty");
  const tierOut = document.getElementById("calc-tier");
  const unitOut = document.getElementById("calc-unit");
  const totalOut = document.getElementById("calc-total");
  const savingOut = document.getElementById("calc-saving");
  const presetBtns = document.querySelectorAll(".preset-btn");

  const formatBRL = (value) =>
    value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const getTier = (qty) => {
    if (qty >= 50) return { label: "Atacado 50+", unit: 4.5 };
    if (qty >= 30) return { label: "Atacado 30 a 49", unit: 5.0 };
    if (qty >= 10) return { label: "Atacado 10 a 29", unit: 6.0 };
    return { label: "Varejo", unit: 10.0 };
  };

  const updateCalc = (rawQty) => {
    if (!qtyRange) return;
    const qty = Math.max(1, Math.min(100, Number(rawQty) || 1));
    const tier = getTier(qty);
    const total = qty * tier.unit;
    const retailTotal = qty * 10;
    const saving = retailTotal - total;

    qtyRange.value = String(qty);
    if (qtyOut) qtyOut.textContent = qty === 1 ? "1 unidade" : `${qty} unidades`;
    if (tierOut) tierOut.textContent = tier.label;
    if (unitOut) unitOut.textContent = formatBRL(tier.unit);
    if (totalOut) totalOut.textContent = formatBRL(total);
    if (savingOut) {
      savingOut.textContent =
        saving > 0
          ? `Economia estimada de ${formatBRL(saving)} em relação ao varejo`
          : "A partir de 10 unidades o valor cai para R$ 6,00 cada";
    }

    presetBtns.forEach((b) => {
      b.classList.toggle("is-active", Number(b.dataset.qty) === qty);
    });
  };

  if (qtyRange) {
    updateCalc(qtyRange.value);
    qtyRange.addEventListener("input", (e) => updateCalc(e.target.value));
    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => updateCalc(btn.dataset.qty));
    });
  }

  /* 8. Ocultar botão flutuante quando o rodapé estiver visível (evita sobrepor links legais) */
  const floatBtn = document.getElementById("float-wa-btn");
  const footer = document.querySelector(".site-footer");
  if (floatBtn && footer && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          floatBtn.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.12 }
    );
    footerObserver.observe(footer);
  }

  /* 9. Ano atual no rodapé */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
