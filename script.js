/* =========================================================
   CONFIGURACIÓN — edita estos valores para tu negocio
   ========================================================= */
const BUSINESS_NAME = "Studio Takacs"; // <-- pon aquí el nombre del negocio cuando lo tengas
const WHATSAPP_NUMBER = "51999999999"; // <-- reemplaza por el número real, con código de país, sin "+"

/* =========================================================
   Utilidades WhatsApp
   ========================================================= */
function buildWhatsAppLink(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function setWhatsAppLinks() {
  const defaultMsg = `Hola ${BUSINESS_NAME}, quisiera más información sobre sus servicios.`;
  const links = {
    whatsCta: defaultMsg,
    whatsCtaHero: defaultMsg,
    whatsFloat: defaultMsg,
    whatsCtaUnas: `Hola ${BUSINESS_NAME}, quisiera reservar una cita de uñas.`,
    whatsCtaPestanas: `Hola ${BUSINESS_NAME}, quisiera reservar una cita de pestañas.`,
    whatsCtaEstilismo: `Hola ${BUSINESS_NAME}, quisiera reservar una cita de estilismo.`,
  };
  Object.entries(links).forEach(([id, msg]) => {
    const el = document.getElementById(id);
    if (el) el.href = buildWhatsAppLink(msg);
  });
}

/* =========================================================
   Nombre del negocio (un solo punto de cambio)
   ========================================================= */
function applyBrandName() {
  document.title = `${BUSINESS_NAME} · Uñas, pestañas y estilismo`;
  document.querySelectorAll("[data-brand]").forEach((el) => {
    el.textContent = BUSINESS_NAME;
  });
  const yearEl = document.getElementById("footerYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* =========================================================
   Header: fondo sólido al hacer scroll
   ========================================================= */
function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const toggleSolid = () => {
    header.classList.toggle("solid", window.scrollY > 40);
  };
  toggleSolid();
  window.addEventListener("scroll", toggleSolid, { passive: true });
}

/* =========================================================
   Menú móvil
   ========================================================= */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* =========================================================
   Swatch wall: navegación por categoría
   ========================================================= */
function initSwatches() {
  const swatches = document.querySelectorAll(".swatch");
  swatches.forEach((swatch) => {
    swatch.addEventListener("click", () => {
      const targetId = swatch.getAttribute("data-target");
      const target = document.getElementById(targetId);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* =========================================================
   Animaciones al hacer scroll (IntersectionObserver)
   ========================================================= */
function initScrollReveal() {
  const items = document.querySelectorAll(".service-block, .gallery-card");
  if (!("IntersectionObserver" in window) || items.length === 0) {
    items.forEach((item) => item.classList.add("in-view"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  items.forEach((item) => observer.observe(item));
}

/* =========================================================
   Carrusel de testimonios
   ========================================================= */
function initTestimonials() {
  const slider = document.getElementById("testiSlider");
  const dotsWrap = document.getElementById("testiDots");
  if (!slider || !dotsWrap) return;

  const slides = Array.from(slider.querySelectorAll(".testimonial"));
  if (slides.length === 0) return;

  let current = 0;
  let timer = null;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Ver testimonio ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = index;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function startAuto() {
    timer = setInterval(next, 5500);
  }
  function stopAuto() {
    if (timer) clearInterval(timer);
  }

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);
  startAuto();
}

/* =========================================================
   Formulario de reserva -> WhatsApp
   ========================================================= */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("fNombre").value.trim();
    const servicio = document.getElementById("fServicio").value;
    const fecha = document.getElementById("fFecha").value;
    const mensaje = document.getElementById("fMensaje").value.trim();

    if (!nombre || !servicio) {
      form.reportValidity();
      return;
    }

    let texto = `Hola ${BUSINESS_NAME}, mi nombre es ${nombre}. Quisiera reservar una cita de ${servicio}.`;
    if (fecha) texto += ` Fecha tentativa: ${fecha}.`;
    if (mensaje) texto += ` ${mensaje}`;

    window.open(buildWhatsAppLink(texto), "_blank", "noopener");
  });
}

/* =========================================================
   Init
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  applyBrandName();
  setWhatsAppLinks();
  initHeaderScroll();
  initMobileNav();
  initSwatches();
  initScrollReveal();
  initTestimonials();
  initBookingForm();
});
