// ==========================================================================
// Mercearia do Oscar — Interatividade, Menu Mobile, Horário ao Vivo e Scroll
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initScrollReveal();
  initLightbox();
  updateLiveStatus();
  setCurrentYear();
});

/**
 * Menu hambúrguer para telas de celular
 */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Fecha o menu ao clicar em qualquer link
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Efeitos suaves ao rolar a tela para baixo (IntersectionObserver)
 */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px",
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Lightbox para ampliar fotos da galeria organizada
 */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  const cards = document.querySelectorAll(".gallery-card");

  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn) return;

  const openLightbox = (src, alt, caption) => {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const src = card.dataset.src || (img ? img.src : "");
      const caption = card.dataset.caption || "";
      const alt = img ? img.alt : "";
      if (src) openLightbox(src, alt, caption);
    });
  });

  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

/**
 * Atualiza automaticamente o selo de Aberto / Fechado conforme o horário oficial
 * Seg a Sáb: 08:00 - 19:00 | Domingo: 08:00 - 12:00
 */
function updateLiveStatus() {
  const pill = document.getElementById("liveStatus");
  const text = document.getElementById("liveStatusText");
  if (!pill || !text) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Domingo, 1..6 = Seg..Sáb
  const minutesNow = now.getHours() * 60 + now.getMinutes();

  const openMinutes = 8 * 60; // 08:00
  const closeMinutes = day === 0 ? 12 * 60 : 19 * 60; // Dom 12:00, Seg-Sáb 19:00
  const closeLabel = day === 0 ? "12:00" : "19:00";

  if (minutesNow >= openMinutes && minutesNow < closeMinutes) {
    pill.classList.remove("is-closed");
    text.textContent = `Aberto agora • Fecha às ${closeLabel}`;
  } else {
    pill.classList.add("is-closed");
    text.textContent = "Fechado agora • Abre às 08:00";
  }
}

function setCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
