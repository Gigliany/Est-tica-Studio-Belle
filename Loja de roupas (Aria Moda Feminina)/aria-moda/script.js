/* =========================================================
   ARIA MODA FEMININA — script.js
   Interações leves, sem dependências externas.
   ========================================================= */

// Número da loja: DDI + DDD + número.
// >>> TROQUE pelo WhatsApp real da loja. <<<
const WHATSAPP = "5541999999999";

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupHeaderOnScroll();
  setupScrollReveal();
  setupBuyButtons();
});

/* ---------- 1. Menu mobile ---------- */
function setupMobileMenu() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const close = () => {
    nav.classList.remove("open");
    toggle.classList.remove("active");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("active", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", close)
  );
}

/* ---------- 2. Cabeçalho ao rolar ---------- */
function setupHeaderOnScroll() {
  const header = document.getElementById("header");
  if (!header) return;

  const onScroll = () =>
    header.classList.toggle("scrolled", window.scrollY > 40);

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- 3. Revelação no scroll ---------- */
function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add("visible"), i * 70);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- 4. Botões "Comprar" → WhatsApp com a peça ---------- */
function setupBuyButtons() {
  document.querySelectorAll(".btn-comprar").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product");
      const nome = card?.dataset.nome ?? "uma peça do catálogo";
      const preco = card?.dataset.preco ?? "";

      const msg = `Olá! Tenho interesse na peça *${nome}*${
        preco ? ` (R$ ${preco})` : ""
      }. Ainda está disponível? Quais tamanhos vocês têm?`;

      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener");
    });
  });
}
