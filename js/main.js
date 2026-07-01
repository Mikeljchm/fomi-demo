/* ============================================
   1. CONFIGURACIÓN GENERAL — EDITAR AQUÍ
   ============================================ */
const WHATSAPP_NUMBER = '573000000000'; // Reemplazar con el número real (código país + número, sin + ni espacios)
const WHATSAPP_MENSAJE_BASE = 'Hola, vi tu catálogo en la página y quiero más información';

/* ============================================
   2. MENÚ MÓVIL
   ============================================ */
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('is-active');
  nav.classList.toggle('is-open');
});

nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('is-active');
    nav.classList.remove('is-open');
  });
});

/* ============================================
   3. HEADER CON SOMBRA AL HACER SCROLL
   ============================================ */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('is-scrolled', window.scrollY > 20);
});

/* ============================================
   4. ANIMACIONES DE ENTRADA CON STAGGER
   ============================================ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      const staggerIndex = Array.from(siblings).indexOf(entry.target);
      const delay = staggerIndex >= 0 ? staggerIndex * 110 : 0;

      setTimeout(() => {
        entry.target.classList.add('is-visible');
      }, delay);

      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================
   5. GENERADOR DE LINKS DE WHATSAPP
   ============================================ */
function abrirWhatsapp(mensaje) {
  const texto = encodeURIComponent(mensaje);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${texto}`;
  window.open(url, '_blank');
}

document.getElementById('heroWhatsapp').addEventListener('click', (e) => {
  e.preventDefault();
  abrirWhatsapp(WHATSAPP_MENSAJE_BASE);
});

document.getElementById('whatsappFloat').addEventListener('click', (e) => {
  e.preventDefault();
  abrirWhatsapp(WHATSAPP_MENSAJE_BASE);
});

document.querySelectorAll('.card__cta').forEach(btn => {
  btn.addEventListener('click', () => {
    const nombrePieza = btn.closest('.card').querySelector('.card__title').textContent;
    abrirWhatsapp(`Hola, quiero pedir esta pieza: ${nombrePieza}`);
  });
});

document.querySelectorAll('.taller__cta').forEach(btn => {
  btn.addEventListener('click', () => {
    const nombreTaller = btn.closest('.taller').querySelector('.taller__title').textContent;
    abrirWhatsapp(`Hola, quiero inscribirme en este taller: ${nombreTaller}`);
  });
});

/* ============================================
   6. AÑO DINÁMICO EN EL FOOTER
   ============================================ */
document.getElementById('year').textContent = new Date().getFullYear();
