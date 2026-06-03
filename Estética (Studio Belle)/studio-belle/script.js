/* =========================================================
   STUDIO BELLE — script.js
   Interações leves, sem dependências externas.
   ========================================================= */

// Número da clínica: DDI + DDD + número.
// >>> TROQUE pelo WhatsApp real do Studio. <<<
const WHATSAPP = "5541999999999";

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupHeaderOnScroll();
  setupScrollReveal();
  setupBeforeAfter();
  setupBookingButtons();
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

/* ---------- 4. Comparador antes/depois (arrastar) ---------- */
function setupBeforeAfter() {
  const slider = document.getElementById("baSlider");
  if (!slider) return;

  let dragging = false;

  // Move a divisória conforme a posição X do ponteiro
  const setPosition = (clientX) => {
    const rect = slider.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(0, Math.min(100, pct)); // trava entre 0 e 100
    slider.style.setProperty("--pos", pct + "%");
    slider.setAttribute("aria-valuenow", Math.round(pct));
  };

  slider.addEventListener("pointerdown", (e) => {
    dragging = true;
    setPosition(e.clientX);
  });
  window.addEventListener("pointermove", (e) => {
    if (dragging) setPosition(e.clientX);
  });
  window.addEventListener("pointerup", () => (dragging = false));

  // Acessibilidade: setas do teclado também movem a barra
  slider.addEventListener("keydown", (e) => {
    const atual = parseInt(slider.getAttribute("aria-valuenow") || "50", 10);
    if (e.key === "ArrowLeft") {
      slider.style.setProperty("--pos", Math.max(0, atual - 5) + "%");
      slider.setAttribute("aria-valuenow", Math.max(0, atual - 5));
    } else if (e.key === "ArrowRight") {
      slider.style.setProperty("--pos", Math.min(100, atual + 5) + "%");
      slider.setAttribute("aria-valuenow", Math.min(100, atual + 5));
    }
  });
}

/* ---------- 5. Botões de agendamento → WhatsApp com o serviço ---------- */
function setupBookingButtons() {
  document.querySelectorAll(".service-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".service");
      const servico = card?.dataset.servico ?? "um dos tratamentos";

      const msg = `Olá! Gostaria de agendar uma avaliação para *${servico}* no Studio Belle. Quais horários vocês têm?`;

      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener");
    });
  });
}
