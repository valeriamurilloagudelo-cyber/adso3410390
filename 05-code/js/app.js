/* ==========================================
   APP.JS - SNOOPY WEBSITE
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inicializar los iconos de Lucide
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // Menú hamburguesa para pantallas donde no cabe la navegación completa
  const menuToggle = document.querySelector(".menu-toggle");
  const navbar = document.querySelector(".navbar");
  const nav = document.querySelector(".nav-links");
  if (menuToggle && navbar && nav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
      navbar.classList.remove("menu-open");
    };
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
      navbar.classList.toggle("menu-open", !isOpen);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("click", event => {
      if (!navbar.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
  }

  // Controles del carrusel horizontal de personajes
  const charactersTrack = document.querySelector("#characters-track");
  const previousCharacter = document.querySelector(".carousel-prev");
  const nextCharacter = document.querySelector(".carousel-next");
  if (charactersTrack && previousCharacter && nextCharacter) {
    const scrollCharacters = direction => {
      const card = charactersTrack.querySelector(".character-card");
      charactersTrack.scrollBy({ left: direction * ((card?.getBoundingClientRect().width || 260) + 18), behavior: "smooth" });
    };
    previousCharacter.addEventListener("click", () => scrollCharacters(-1));
    nextCharacter.addEventListener("click", () => scrollCharacters(1));
  }
  // 2. Manejar el formulario del Newsletter
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      
      if (emailInput && emailInput.value.trim() !== "") {
        alert(`¡Gracias por suscribirte, ${emailInput.value}! Pronto recibirás novedades de Snoopy.`);
        emailInput.value = ""; // Limpiar el campo
      }
    });
  }

  // 3. Efecto activo en los enlaces del menú superior
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(link => {
    link.addEventListener("click", function() {
      navLinks.forEach(item => item.classList.remove("active"));
      this.classList.add("active");
    });
  });
});