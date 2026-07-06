// JavaScript Principal - Greentech Solutions

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header');
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileOverlay = document.getElementById('mobileOverlay');

  // 1. Efecto Scroll en Cabecera
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Control del Menú Móvil (Abrir/Cerrar)
  if (menuToggle && mobileNav && mobileOverlay) {
    const toggleMenu = () => {
      mobileNav.classList.toggle('active');
      mobileOverlay.classList.toggle('active');
      
      // Cambiar icono de menú (hamburguesa a cerrar)
      const icon = menuToggle.querySelector('.material-icons');
      if (mobileNav.classList.contains('active')) {
        icon.textContent = 'close';
      } else {
        icon.textContent = 'menu';
      }
    };

    menuToggle.addEventListener('click', toggleMenu);
    mobileOverlay.addEventListener('click', toggleMenu);

    // Cerrar menú al hacer clic en enlaces móviles
    const mobileLinks = mobileNav.querySelectorAll('.mobile-menu-item');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileNav.classList.contains('active')) {
          toggleMenu();
        }
      });
    });
  }
});
