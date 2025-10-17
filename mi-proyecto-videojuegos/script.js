// SCROLL SUAVE
document.querySelectorAll('nav a').forEach(enlace => {
  enlace.addEventListener('click', function(e) {
    e.preventDefault();
    const seccion = document.querySelector(this.getAttribute('href'));
    seccion.scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelector('.logo img').addEventListener('click', () => {
  document.querySelector('#inicio').scrollIntoView({ behavior: 'smooth' });
});

// ANIMACIÓN SCROLL DE SECCIONES
const sections = document.querySelectorAll('.section');
window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      sec.classList.add('visible');
    }
  });
});

// BOTÓN VOLVER ARRIBA
const scrollBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  if(window.scrollY > 300) scrollBtn.style.display = 'block';
  else scrollBtn.style.display = 'none';
});
scrollBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// MENU RESPONSIVO
const menuToggle = document.querySelector('.menu-toggle');
const navUl = document.querySelector('nav ul');
menuToggle.addEventListener('click', () => {
  navUl.classList.toggle('active');
});

