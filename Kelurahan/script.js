// ============================================
//   KELURAHAN WIRASANA — Main Script
// ============================================

// === HERO SLIDER ===
const slides = document.querySelector('.hero__slides');
const dots   = document.querySelectorAll('.hero__dot');
const prev   = document.getElementById('heroPrev');
const next   = document.getElementById('heroNext');

// Hanya jalankan slider kalau elemen ada (halaman beranda)
if (slides && prev && next && dots.length > 0) {
  let current = 0;
  let autoplay;

  function goTo(index) {
    const total = dots.length;
    current = (index + total) % total;
    slides.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach(d => d.classList.remove('active'));
    dots[current].classList.add('active');
  }

  function startAutoplay() {
    autoplay = setInterval(() => goTo(current + 1), 4000);
  }

  function resetAutoplay() {
    clearInterval(autoplay);
    startAutoplay();
  }

  prev.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  next.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => { goTo(Number(dot.dataset.index)); resetAutoplay(); });
  });

  startAutoplay();
}

// === NAVBAR TOGGLE (Mobile) ===
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Tutup menu saat klik link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });
}

// === ACTIVE NAV LINK ===
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(link => {
  link.classList.remove('active');
  if (link.getAttribute('href') === currentPage) link.classList.add('active');
});