document.addEventListener('DOMContentLoaded', function() {

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navbarNav = document.getElementById('navbarNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const heroBtn = document.getElementById('heroBtn');

  // Alternar menú hamburguesa (abrir/cerrar al hacer click)
  function toggleMenu() {
    if (window.innerWidth < 768) {
      navbarNav.classList.toggle('active');
    }
  }

  // Cerrar menú después de hacer click en un enlace
  function closeMenu() {
    if (window.innerWidth < 768 && navbarNav.classList.contains('active')) {
      navbarNav.classList.remove('active');
    }
  }

  // Evento click en botón hamburguesa
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      toggleMenu();
    });
  }

  // Smooth scroll y cierre de menú al hacer click en enlaces
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#' && targetId.startsWith('#')) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
          closeMenu();
        }
      }
    });
  });

  // Cerrar menú al hacer click fuera de él (móvil)
  document.addEventListener('click', function(event) {
    if (window.innerWidth < 768 && navbarNav && navbarNav.classList.contains('active')) {
      const isClickInsideNav = navbarNav.contains(event.target);
      const isClickOnHamburger = hamburgerBtn && hamburgerBtn.contains(event.target);
      if (!isClickInsideNav && !isClickOnHamburger) {
        navbarNav.classList.remove('active');
      }
    }
  });

  // Alerta del botón CTA
  if (heroBtn) {
    heroBtn.addEventListener('click', function() {
      alert('🎸 ¡Entradas a la venta próximamente!');
    });
  }

  console.log('✅ Script cargado - Menú hamburguesa funcional');
});