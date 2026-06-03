/* =========================================================
   BURGUER NOIR — script.js
   Interações leves e sem dependências externas.
   ========================================================= */

// Número da casa no formato internacional (DDI + DDD + número).
// >>> TROQUE pelo WhatsApp real da hamburgueria. <<<
const WHATSAPP = "5541999999999";

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupHeaderOnScroll();
  setupScrollReveal();
  setupOrderButtons();
});

/* ---------- 1. Menu mobile (abre/fecha) ---------- */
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

  // Fecha ao clicar em qualquer link do menu
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", close)
  );
}

/* ---------- 2. Cabeçalho ganha fundo ao rolar ---------- */
function setupHeaderOnScroll() {
  const header = document.getElementById("header");
  if (!header) return;

  const onScroll = () =>
    header.classList.toggle("scrolled", window.scrollY > 40);

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- 3. Revelação dos elementos no scroll ---------- */
function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  // Sem suporte a IntersectionObserver? Mostra tudo.
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // pequeno escalonamento para um efeito mais elegante
          setTimeout(() => entry.target.classList.add("visible"), i * 70);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------- 4. Botões "Pedir" → abre WhatsApp já com o item ---------- */
function setupOrderButtons() {
  document.querySelectorAll(".btn-pedir").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".dish");
      const nome = card?.dataset.nome ?? "um item do cardápio";
      const preco = card?.dataset.preco ?? "";

      const msg = `Olá! Quero pedir: *${nome}*${
        preco ? ` (R$ ${preco})` : ""
      }. Pode confirmar a disponibilidade?`;

      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener");
    });
  });
}
