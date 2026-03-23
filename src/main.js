/* ================================================
   CONECTA+ — JavaScript principal
   ================================================
   Este archivo controla:
   1. Menú hamburguesa (abrir/cerrar en móvil)
   2. Sombra del header al hacer scroll
   3. Link activo según la sección visible
   4. Animaciones al hacer scroll (aparecer secciones)
   5. Formulario de contacto (simulado, sin backend)
   ================================================ */

// =============================================
// 1. MENÚ HAMBURGUESA
// Cuando el usuario hace click en el ícono ☰,
// mostramos u ocultamos la navegación.
// =============================================
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  // Alternamos la clase que muestra/oculta el menú
  nav.classList.toggle('header__nav--open');

  // Cambiamos el ícono entre ☰ y ✕
  const icon = menuToggle.querySelector('i');
  if (nav.classList.contains('header__nav--open')) {
    icon.classList.remove('fa-bars');
    icon.classList.add('fa-times');
  } else {
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  }
});

// Cerramos el menú cuando se hace click en un link
const navLinks = document.querySelectorAll('.header__link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('header__nav--open');
    const icon = menuToggle.querySelector('i');
    icon.classList.remove('fa-times');
    icon.classList.add('fa-bars');
  });
});


// =============================================
// 2. SOMBRA DEL HEADER AL HACER SCROLL
// Agregamos una sombra al header cuando el
// usuario baja más de 50px.
// =============================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
});


// =============================================
// 3. LINK ACTIVO SEGÚN SECCIÓN VISIBLE
// Detectamos cuál sección está en pantalla y
// resaltamos su link correspondiente.
// =============================================
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollPosition = window.scrollY + 150;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      // Quitamos la clase activa de todos los links
      navLinks.forEach(link => link.classList.remove('header__link--active'));
      // Agregamos la clase activa al link correspondiente
      const activeLink = document.querySelector(`.header__link[href="#${sectionId}"]`);
      if (activeLink) {
        activeLink.classList.add('header__link--active');
      }
    }
  });
}

window.addEventListener('scroll', updateActiveLink);


// =============================================
// 4. ANIMACIONES AL HACER SCROLL
// Las secciones aparecen con fade cuando entran
// a la pantalla. Usamos IntersectionObserver,
// que es mucho más eficiente que escuchar scroll.
// =============================================

// Seleccionamos todos los elementos que queremos animar
const animatedElements = document.querySelectorAll(
  '.service-card, .access-card, .contact__form, .contact__image'
);

// Les agregamos la clase "escondido" inicialmente
animatedElements.forEach(el => el.classList.add('animate-hidden'));

// Creamos un observer que detecta cuando un elemento entra a la pantalla
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Cuando el elemento es visible, le ponemos la animación
      entry.target.classList.add('animate-in');
      entry.target.classList.remove('animate-hidden');
      // Dejamos de observar (solo se anima una vez)
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15, // Se activa cuando el 15% del elemento es visible
  rootMargin: '0px 0px -30px 0px'
});

// Observamos cada elemento
animatedElements.forEach(el => observer.observe(el));


// =============================================
// 5. FORMULARIO DE CONTACTO (Simulado)
// Como es solo frontend, mostramos una alerta
// de éxito cuando el usuario envía el formulario.
// =============================================
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Evitamos que la página se recargue

  // Obtenemos los valores de los campos
  const nombre = document.getElementById('nombre').value;
  const correo = document.getElementById('correo').value;
  const mensaje = document.getElementById('mensaje').value;

  // Validación básica (los campos ya tienen "required")
  if (!nombre || !correo || !mensaje) {
    alert('Por favor, completa todos los campos.');
    return;
  }

  // Simulamos el envío (aquí iría la petición al backend)
  console.log('Datos del formulario:');
  console.log('  Nombre:', nombre);
  console.log('  Correo:', correo);
  console.log('  Mensaje:', mensaje);

  // Mostramos mensaje de éxito
  alert('¡Mensaje enviado con éxito!\n\nGracias por contactarnos, ' + nombre + '.');

  // Limpiamos el formulario
  contactForm.reset();
});


// =============================================
// LISTO
// Eso es todo el JavaScript que necesita la página.
// No se necesita backend, todo funciona en el navegador.
// =============================================
