// Scroll de la NavBar

window.addEventListener("scroll", () => {
  document
    .querySelector("nav")
    .classList.toggle("window-scroll", window.scrollY > 0);
});

// Acordeón FAQS (preguntas y respuestas)

const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {
  faq.addEventListener("click", () => {
    faq.classList.toggle("open");

    //Cambiar icono '+' por un '-' al ampliar respuesta
    const icon = faq.querySelector(".faq__icon i");
    if (icon.className === "bi bi-plus") {
      icon.className = "bi bi-dash";
    } else {
      icon.className = "bi bi-plus";
    }
  });
});


//Wrapper de la página de inicio con las reseñas de clientes

(function () {
  const wrapper = document.querySelector(".testimonials__wrapper");
  const slides = document.querySelectorAll(".testimonial");
  const pagination = document.querySelector(".testimonials__pagination");

  let currentIndex = 0;
  const totalSlides = slides.length;

  // Creo los puntos de paginación
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("pagination-dot");
    if (index === 0) dot.classList.add("active");
    dot.setAttribute("aria-label", `Ver testimonio ${index + 1}`);
    dot.addEventListener("click", () => goToSlide(index));
    pagination.appendChild(dot);
  });

  function goToSlide(index) {
    wrapper.style.transform = `translateX(-${index * 100}%)`;
    currentIndex = index;
    updateDots();
  }

  function updateDots() {
    const dots = document.querySelectorAll(".pagination-dot");
    dots.forEach((dot) => dot.classList.remove("active"));
    dots[currentIndex].classList.add("active");
  }

  function autoSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    goToSlide(currentIndex);
  }

  // La reseña cambia cada 6 segundos
  setInterval(autoSlide, 6000);
})();
// Fin del Wrapper


//Mostrar/No mostrar el Menú de navegación.

const menu = document.querySelector(".nav__menu");
const menuButton = document.querySelector("#open-menu-button");
const closeButton = document.querySelector("#close-menu-button");

menuButton.addEventListener("click", () => {
  menu.style.display = "flex";
  closeButton.style.display = "inline-block";
  menuButton.style.display = "none";
});

// Cerrar Menú Navegación

const closeNav = () => {
  menu.style.display = "none";
  closeButton.style.display = "none";
  menuButton.style.display = "inline-block";
};

closeButton.addEventListener("click", closeNav);
