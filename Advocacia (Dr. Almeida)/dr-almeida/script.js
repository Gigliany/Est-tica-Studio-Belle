/* =========================================================
   DR. ALMEIDA ADVOCACIA — script.js
   Interações leves, sem dependências externas.
   ========================================================= */

// Número do escritório: DDI + DDD + número.
// >>> TROQUE pelo WhatsApp real do escritório. <<<
const WHATSAPP = "5541999999999";

document.addEventListener("DOMContentLoaded", () => {
  setupMobileMenu();
  setupHeaderOnScroll();
  setupScrollReveal();
  setupContactForm();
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

/* ---------- 4. Formulário de contato ---------- */
/* Valida no navegador e, se tudo certo, monta uma mensagem
   e abre o WhatsApp do escritório. Site estático não envia
   e-mail sozinho — para receber por e-mail, use um serviço
   como Formspree/Resend ou um backend simples.            */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const feedback = document.getElementById("formFeedback");

  const mostrarErro = (campo, msg) => {
    const input = form.querySelector(`#${campo}`);
    const erro = form.querySelector(`.error[data-for="${campo}"]`);
    if (input) input.classList.add("invalid");
    if (erro) erro.textContent = msg;
  };

  const limparErro = (campo) => {
    const input = form.querySelector(`#${campo}`);
    const erro = form.querySelector(`.error[data-for="${campo}"]`);
    if (input) input.classList.remove("invalid");
    if (erro) erro.textContent = "";
  };

  // limpa o erro assim que o usuário corrige
  ["nome", "email", "mensagem"].forEach((campo) => {
    const input = form.querySelector(`#${campo}`);
    input?.addEventListener("input", () => limparErro(campo));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    feedback.textContent = "";
    feedback.classList.remove("ok");

    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const telefone = form.telefone.value.trim();
    const area = form.area.value;
    const mensagem = form.mensagem.value.trim();

    let valido = true;

    if (nome.length < 2) {
      mostrarErro("nome", "Informe o seu nome.");
      valido = false;
    }
    // regex simples só para checar o formato do e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mostrarErro("email", "Informe um e-mail válido.");
      valido = false;
    }
    if (mensagem.length < 10) {
      mostrarErro("mensagem", "Conte um pouco mais sobre o seu caso.");
      valido = false;
    }

    if (!valido) {
      feedback.textContent = "Revise os campos destacados, por favor.";
      return;
    }

    // Monta a mensagem para o WhatsApp do escritório
    const texto =
      `*Novo contato pelo site*%0A%0A` +
      `*Nome:* ${nome}%0A` +
      `*E-mail:* ${email}%0A` +
      (telefone ? `*Telefone:* ${telefone}%0A` : ``) +
      (area ? `*Área:* ${area}%0A` : ``) +
      `*Mensagem:* ${mensagem}`;

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      decodeURIComponent(texto)
    )}`;

    window.open(url, "_blank", "noopener");

    feedback.textContent = "Tudo certo! Abrimos o WhatsApp para você concluir o envio.";
    feedback.classList.add("ok");
    form.reset();
  });
}
