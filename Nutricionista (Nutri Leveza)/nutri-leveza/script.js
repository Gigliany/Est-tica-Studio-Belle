/* =========================================================
   NUTRI LEVEZA — script.js
   Interações leves, sem dependências externas.
   ========================================================= */

// Número da nutri: DDI + DDD + número.
// >>> TROQUE pelo WhatsApp real. <<<
const WHATSAPP = "5541999999999";

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupHeaderOnScroll();
  setupScrollReveal();
  setupTestimonials();
  setupServiceButtons();
  setupLeadForm();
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

/* ---------- 4. Carrossel de depoimentos ---------- */
function setupTestimonials() {
  const carousel = document.getElementById("testiCarousel");
  const track = document.getElementById("testiTrack");
  const dotsWrap = document.getElementById("testiDots");
  if (!carousel || !track) return;

  const slides = Array.from(track.children);
  let index = 0;
  let timer = null;

  // cria um indicador (bolinha) para cada slide
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "testi-dot" + (i === 0 ? " active" : "");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir ao depoimento ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(i) {
    index = (i + slides.length) % slides.length; // garante o "loop"
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle("active", di === index));
  }

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  document.getElementById("testiNext")?.addEventListener("click", () => { next(); restart(); });
  document.getElementById("testiPrev")?.addEventListener("click", () => { prev(); restart(); });

  // avanço automático, com pausa quando o mouse está em cima
  function start() { timer = setInterval(next, 6000); }
  function stop() { clearInterval(timer); }
  function restart() { stop(); start(); }

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);

  start();
}

/* ---------- 5. Botões de serviço → WhatsApp ---------- */
function setupServiceButtons() {
  document.querySelectorAll(".service-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".service");
      const servico = card?.dataset.servico ?? "um dos serviços";
      const msg = `Olá! Tenho interesse no serviço *${servico}* da Nutri Leveza. Pode me explicar como funciona?`;
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener");
    });
  });
}

/* ---------- 6. Formulário de captação de leads ---------- */
/* Valida no navegador e abre o WhatsApp com os dados.
   Site estático não armazena leads sozinho — para salvar
   numa planilha/CRM, use um serviço de formulário ou um
   backend simples.                                        */
function setupLeadForm() {
  const form = document.getElementById("leadForm");
  if (!form) return;

  const feedback = document.getElementById("formFeedback");

  const erro = (campo, msg) => {
    const input = form.querySelector(`#${campo}`);
    const el = form.querySelector(`.error[data-for="${campo}"]`);
    if (input) input.classList.add("invalid");
    if (el) el.textContent = msg;
  };
  const limpar = (campo) => {
    const input = form.querySelector(`#${campo}`);
    const el = form.querySelector(`.error[data-for="${campo}"]`);
    if (input) input.classList.remove("invalid");
    if (el) el.textContent = "";
  };

  ["nome", "whatsapp"].forEach((c) =>
    form.querySelector(`#${c}`)?.addEventListener("input", () => limpar(c))
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.textContent = "";
    feedback.classList.remove("ok");

    const nome = form.nome.value.trim();
    const whatsapp = form.whatsapp.value.trim();
    const objetivo = form.objetivo.value;
    let valido = true;

    if (nome.length < 2) {
      erro("nome", "Como posso te chamar?");
      valido = false;
    }
    // conta só os dígitos do telefone
    const digitos = whatsapp.replace(/\D/g, "");
    if (digitos.length < 10) {
      erro("whatsapp", "Informe um WhatsApp válido com DDD.");
      valido = false;
    }

    if (!valido) {
      feedback.textContent = "Confira os campos destacados, por favor.";
      return;
    }

    const texto =
      `*Novo lead pelo site*%0A%0A` +
      `*Nome:* ${nome}%0A` +
      `*WhatsApp:* ${whatsapp}%0A` +
      (objetivo ? `*Objetivo:* ${objetivo}` : ``);

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      decodeURIComponent(texto)
    )}`;
    window.open(url, "_blank", "noopener");

    feedback.textContent = "Recebido! Abrimos o WhatsApp para confirmar o seu contato.";
    feedback.classList.add("ok");
    form.reset();
  });
}
